# Pen test for the Alzara opening: a fountain pen writing "Alzara" in glowing ink on polished
# black obsidian, under a deep-space nebula sky. Builds the whole scene from code, then renders stills.
# Run: powershell -File ../run-blender.ps1 -Script pen_test.py -Rest preview|final [shots e.g. A,B]
import bpy, bmesh, math, os, sys, time
from mathutils import Vector, Matrix

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(HERE, '..', 'renders'))
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
QUALITY = argv[0] if argv else 'preview'
SHOTS = argv[1].split(',') if len(argv) > 1 else ['A', 'B', 'C', 'D']
LOG = open(os.path.join(OUT, f'pen_test_{QUALITY}.log'), 'w')
def log(*a): print(*a, file=LOG, flush=True)

S = 0.01  # the scene is written in centimetres; Blender works in metres

def smooth(x):
    x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
def lerp(a, b, k): return a + (b - a) * k

# ---------------------------------------------------------------- reset
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

# ---------------------------------------------------------------- materials
def principled(name, **kw):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    for k, v in kw.items(): b.inputs[k].default_value = v
    return m, b

def lacquer():
    # Midnight-blue urushi-style lacquer with fine metallic flake under a deep clear coat.
    m, b = principled('Lacquer', **{'Metallic': 0.35, 'Roughness': 0.3, 'Coat Weight': 1.0,
                                    'Coat Roughness': 0.015, 'Coat IOR': 1.55})
    nt = m.node_tree
    vor = nt.nodes.new('ShaderNodeTexVoronoi'); vor.inputs['Scale'].default_value = 2600
    ramp = nt.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].color = (0.002, 0.008, 0.05, 1)
    ramp.color_ramp.elements[1].color = (0.015, 0.07, 0.38, 1)
    ramp.color_ramp.elements[0].position = 0.35
    noise = nt.nodes.new('ShaderNodeTexNoise'); noise.inputs['Scale'].default_value = 180
    mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.inputs[0].default_value = 0.35
    nt.links.new(vor.outputs['Color'], mix.inputs[6]); nt.links.new(noise.outputs['Fac'], mix.inputs[7])
    nt.links.new(mix.outputs[2], ramp.inputs['Fac'])
    nt.links.new(ramp.outputs['Color'], b.inputs['Base Color'])
    bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.08
    nt.links.new(vor.outputs['Distance'], bump.inputs['Height']); nt.links.new(bump.outputs['Normal'], b.inputs['Normal'])
    return m

GOLD, _ = principled('Gold', **{'Base Color': (1.0, 0.71, 0.32, 1), 'Metallic': 1.0, 'Roughness': 0.13,
                                'Anisotropic': 0.35})
RHODIUM, _ = principled('Rhodium', **{'Base Color': (0.86, 0.87, 0.9, 1), 'Metallic': 1.0, 'Roughness': 0.09})
RESIN, _ = principled('Resin', **{'Base Color': (0.006, 0.006, 0.008, 1), 'Roughness': 0.2, 'Coat Weight': 1.0,
                                  'Coat Roughness': 0.03})
FEED, _ = principled('Feed', **{'Base Color': (0.01, 0.01, 0.012, 1), 'Roughness': 0.55})
LACQUER = lacquer()

def nib_material():
    # Two-tone nib: rhodium-plated tip, gold body; plus faint engraving lines.
    m = bpy.data.materials.new('Nib'); m.use_nodes = True; nt = m.node_tree
    out = nt.nodes['Material Output']; nt.nodes.remove(nt.nodes['Principled BSDF'])
    g = nt.nodes.new('ShaderNodeBsdfPrincipled'); r = nt.nodes.new('ShaderNodeBsdfPrincipled')
    for n, col, ro in ((g, (1.0, 0.71, 0.32, 1), 0.11), (r, (0.86, 0.87, 0.9, 1), 0.08)):
        n.inputs['Base Color'].default_value = col; n.inputs['Metallic'].default_value = 1; n.inputs['Roughness'].default_value = ro
    tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    nt.links.new(tc.outputs['Object'], sep.inputs[0])
    # rhodium where z < 0.55 cm, with a soft scalloped edge driven by x
    wave = nt.nodes.new('ShaderNodeMath'); wave.operation = 'COSINE'
    sx = nt.nodes.new('ShaderNodeMath'); sx.operation = 'MULTIPLY'; sx.inputs[1].default_value = 1 / (0.18 * S)
    nt.links.new(sep.outputs['X'], sx.inputs[0]); nt.links.new(sx.outputs[0], wave.inputs[0])
    off = nt.nodes.new('ShaderNodeMath'); off.operation = 'MULTIPLY_ADD'
    off.inputs[1].default_value = 0.12 * S; off.inputs[2].default_value = 0.52 * S
    nt.links.new(wave.outputs[0], off.inputs[0])
    lt = nt.nodes.new('ShaderNodeMath'); lt.operation = 'LESS_THAN'
    nt.links.new(sep.outputs['Z'], lt.inputs[0]); nt.links.new(off.outputs[0], lt.inputs[1])
    mix = nt.nodes.new('ShaderNodeMixShader')
    nt.links.new(lt.outputs[0], mix.inputs[0]); nt.links.new(g.outputs[0], mix.inputs[1]); nt.links.new(r.outputs[0], mix.inputs[2])
    # engraving: thin wave lines as a bump on the gold
    wv = nt.nodes.new('ShaderNodeTexWave'); wv.inputs['Scale'].default_value = 3.0
    wv.inputs['Distortion'].default_value = 6; wv.wave_profile = 'SIN'
    nt.links.new(tc.outputs['Object'], wv.inputs['Vector'])
    ramp = nt.nodes.new('ShaderNodeValToRGB'); ramp.color_ramp.elements[0].position = 0.9
    nt.links.new(wv.outputs['Fac'], ramp.inputs[0])
    bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.25; bump.invert = True
    nt.links.new(ramp.outputs['Color'], bump.inputs['Height'])
    nt.links.new(bump.outputs['Normal'], g.inputs['Normal'])
    nt.links.new(mix.outputs[0], out.inputs['Surface'])
    return m
NIB = nib_material()

def obsidian():
    m, b = principled('Obsidian', **{'Base Color': (0.004, 0.004, 0.006, 1), 'Roughness': 0.06,
                                     'Specular IOR Level': 0.7})
    nt = m.node_tree
    n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 900; n.inputs['Detail'].default_value = 6
    ramp = nt.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].position = 0.45; ramp.color_ramp.elements[0].color = (0.035, 0.035, 0.035, 1)
    ramp.color_ramp.elements[1].position = 0.75; ramp.color_ramp.elements[1].color = (0.16, 0.16, 0.16, 1)
    nt.links.new(n.outputs['Fac'], ramp.inputs[0]); nt.links.new(ramp.outputs['Color'], b.inputs['Roughness'])
    # micro scratches
    sc = nt.nodes.new('ShaderNodeTexNoise'); sc.inputs['Scale'].default_value = 40; sc.inputs['Detail'].default_value = 2
    mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 160, 1)
    tc = nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(tc.outputs['Object'], mp.inputs[0]); nt.links.new(mp.outputs[0], sc.inputs[0])
    bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.03
    nt.links.new(sc.outputs['Fac'], bump.inputs['Height']); nt.links.new(bump.outputs['Normal'], b.inputs['Normal'])
    return m

# ---------------------------------------------------------------- geometry helpers
def new_obj(name, verts, faces, mat, smooth_shade=True):
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.update()
    if smooth_shade:
        for p in me.polygons: p.use_smooth = True
    ob = bpy.data.objects.new(name, me); scene.collection.objects.link(ob)
    if mat: me.materials.append(mat)
    return ob

def lathe(name, prof, mat, segs=160):
    """Revolve a profile of (z, r) points in cm around the Z axis."""
    verts, faces = [], []
    for z, r in prof:
        for i in range(segs):
            a = 2 * math.pi * i / segs
            verts.append((r * math.cos(a) * S, r * math.sin(a) * S, z * S))
    for j in range(len(prof) - 1):
        for i in range(segs):
            a, b = j * segs + i, j * segs + (i + 1) % segs
            faces.append((a, b, b + segs, a + segs))
    for j, k in ((0, 1), (len(prof) - 1, -1)):  # caps
        z, r = prof[j]
        if r > 1e-4:
            verts.append((0, 0, z * S)); c = len(verts) - 1
            for i in range(segs):
                a, b = j * segs + i, j * segs + (i + 1) % segs
                faces.append((a, b, c) if k == -1 else (b, a, c))
    return new_obj(name, verts, faces, mat)

def ring(z0, z1, r, bevel=0.03, steps=4):
    """Profile for a band with rounded edges."""
    p = []
    for i in range(steps + 1):
        t = i / steps * math.pi / 2
        p.append((z0 + bevel * (1 - math.sin(t)), r - bevel * (1 - math.cos(t)) - bevel * 0.0))
    for i in range(steps + 1):
        t = i / steps * math.pi / 2
        p.append((z1 - bevel * (1 - math.cos(t)), r - bevel * (1 - math.sin(t))))
    return [(p[0][0], r - 0.06)] + p + [(p[-1][0], r - 0.06)]

# ---------------------------------------------------------------- the pen (tip at origin, axis +Z)
def build_pen():
    parts = []
    # grip section: glossy black resin, flares toward the nib
    parts.append(lathe('Section', [(0.95, 0.0), (0.95, 0.30), (1.0, 0.345), (1.12, 0.40), (1.3, 0.385),
                                   (2.0, 0.39), (2.55, 0.43), (2.62, 0.44), (2.62, 0.30)], RESIN))
    parts.append(lathe('RingLow', ring(2.62, 2.88, 0.47), GOLD))
    parts.append(lathe('Barrel', [(2.88, 0.3), (2.88, 0.495), (2.95, 0.505), (5.0, 0.535), (9.5, 0.53),
                                  (11.6, 0.49), (12.2, 0.43), (12.42, 0.40), (12.42, 0.25)], LACQUER))
    parts.append(lathe('BandMid', ring(7.6, 8.15, 0.545, 0.025), GOLD))
    parts.append(lathe('BandThin', ring(8.3, 8.38, 0.539, 0.01), GOLD))
    fin = [(12.42, 0.0)] + [(12.42 + 0.06 * math.sin(t / 8 * math.pi / 2), 0.405 - 0.0 * t) for t in range(1)]
    fin = [(12.40, 0.25), (12.40, 0.41), (12.48, 0.42), (12.56, 0.40)]
    for i in range(1, 13):
        t = i / 12 * math.pi / 2
        fin.append((12.56 + 0.42 * math.sin(t), 0.40 * math.cos(t) + 0.0001))
    parts.append(lathe('Finial', fin, GOLD))

    # feed: black comb under the nib
    feed = lathe('Feed', [(0.28, 0.0), (0.28, 0.045), (0.6, 0.12), (1.0, 0.26), (1.2, 0.29), (1.2, 0.0)], FEED, 64)
    feed.location = (0, -0.075 * S, 0); parts.append(feed)
    # fins on the feed
    for i in range(7):
        z = 0.62 + i * 0.07
        f = lathe(f'Fin{i}', ring(z, z + 0.035, 0.12 + (z - 0.6) * 0.42, 0.01, 2), FEED, 48)
        f.location = (0, -0.075 * S, 0); parts.append(f)

    # nib: a curved sheet, slit from the tip to the breather hole
    L, nv, N, gap = 1.45, 90, 18, 0.006
    def w(v):
        if v < 0.75: return 0.016 + 0.215 * (v / 0.75) ** 0.85
        return 0.231 + 0.15 * smooth((v - 0.75) / 0.42)
    def pos(u, v):
        R = lerp(0.62, 0.40, smooth(v / 1.3))
        y0 = 0.30 * smooth(v / 1.4)
        a = u / R
        return (R * math.sin(a) * S, (y0 - R * (1 - math.cos(a))) * S, v * S)
    verts, faces, rows = [], [], []
    slit_end = 0.86
    for j in range(nv + 1):
        v = L * (j / nv) ** 1.15
        ww = w(v); g = gap if v < slit_end else 0.0
        us = [-ww + (ww - g) * i / N for i in range(N + 1)] + [g + (ww - g) * i / N for i in range(N + 1)]
        base = len(verts); rows.append((base, v))
        verts += [pos(u, v) for u in us]
    for j in range(nv):
        a, va = rows[j]; b, vb = rows[j + 1]
        for half in (0, 1):
            for i in range(N):
                k = half * (N + 1) + i
                faces.append((a + k, a + k + 1, b + k + 1, b + k))
        if va >= slit_end:  # bridge the slit above the breather hole
            faces.append((a + N, a + N + 1, b + N + 1, b + N))
    nib = new_obj('Nib', verts, faces, NIB)
    so = nib.modifiers.new('thick', 'SOLIDIFY'); so.thickness = 0.028 * S; so.offset = -1
    hole = lathe('BreatherCut', [(-1, 0.0), (-1, 0.05), (1, 0.05), (1, 0.0)], None, 32)
    y0 = 0.30 * smooth(slit_end / 1.4)
    hole.rotation_euler = (math.pi / 2, 0, 0); hole.location = (0, y0 * S, slit_end * S)
    bo = nib.modifiers.new('hole', 'BOOLEAN'); bo.object = hole; bo.operation = 'DIFFERENCE'
    hole.hide_render = True; hole.hide_viewport = True
    bv = nib.modifiers.new('bevel', 'BEVEL'); bv.width = 0.006 * S; bv.segments = 2
    parts.append(nib)
    # iridium tipping ball
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.032 * S, location=(0, -0.012 * S, 0.02 * S), segments=32, ring_count=16)
    tip = bpy.context.active_object; tip.name = 'Tipping'; tip.data.materials.append(RHODIUM)
    for p in tip.data.polygons: p.use_smooth = True
    parts.append(tip)

    root = bpy.data.objects.new('Pen', None); scene.collection.objects.link(root)
    for p in parts: p.parent = root
    return root

# ---------------------------------------------------------------- the ink word
def build_word(reveal_frac):
    font = bpy.data.fonts.load('C:/Windows/Fonts/Gabriola.ttf')
    cu = bpy.data.curves.new('Word', 'FONT'); cu.body = 'Alzara'; cu.font = font
    cu.size = 3.4 * S; cu.extrude = 0.012 * S; cu.bevel_depth = 0.01 * S; cu.bevel_resolution = 3
    cu.resolution_u = 24
    ob = bpy.data.objects.new('Word', cu); scene.collection.objects.link(ob)
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    me = ob.evaluated_get(dg).to_mesh()
    xs = [v.co.x for v in me.vertices]; x0, x1 = min(xs), max(xs)
    reveal = x0 + (x1 - x0) * reveal_frac
    # the nib sits on the right-most inked point just behind the reveal line
    cand = [v.co for v in me.vertices if reveal - 0.12 * S < v.co.x <= reveal]
    tip_local = max(cand, key=lambda c: (c.z, c.x)) if cand else Vector((reveal, 0, 0))
    top_z = max(v.co.z for v in me.vertices)
    ob.to_mesh_clear()
    ob.location = (-(x0 + x1) / 2, 0, top_z * 0 + cu.extrude + cu.bevel_depth)
    bpy.context.view_layer.update()
    tip_world = ob.matrix_world @ Vector((tip_local.x, tip_local.y, top_z))

    # ink: hot white-cyan where fresh at the nib, cooling to deep electric blue; not yet written = invisible
    m = bpy.data.materials.new('Ink'); m.use_nodes = True; nt = m.node_tree
    b = nt.nodes['Principled BSDF']; out = nt.nodes['Material Output']
    b.inputs['Base Color'].default_value = (0.02, 0.05, 0.12, 1); b.inputs['Roughness'].default_value = 0.04
    b.inputs['Coat Weight'].default_value = 1.0
    tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    nt.links.new(tc.outputs['Object'], sep.inputs[0])
    age = nt.nodes.new('ShaderNodeMapRange')  # 0 at the nib, 1 far behind it
    age.inputs['From Min'].default_value = reveal; age.inputs['From Max'].default_value = reveal - 2.2 * S
    nt.links.new(sep.outputs['X'], age.inputs['Value'])
    ramp = nt.nodes.new('ShaderNodeValToRGB'); cr = ramp.color_ramp
    cr.elements[0].color = (1.0, 0.97, 0.9, 1); cr.elements[1].position = 1.0; cr.elements[1].color = (0.06, 0.26, 1.0, 1)
    e = cr.elements.new(0.12); e.color = (0.55, 0.88, 1.0, 1)
    e = cr.elements.new(0.45); e.color = (0.13, 0.5, 1.0, 1)
    nt.links.new(age.outputs[0], ramp.inputs[0]); nt.links.new(ramp.outputs[0], b.inputs['Emission Color'])
    st = nt.nodes.new('ShaderNodeMapRange'); st.inputs['To Min'].default_value = 8; st.inputs['To Max'].default_value = 1.6
    st.interpolation_type = 'SMOOTHERSTEP'
    nt.links.new(age.outputs[0], st.inputs['Value']); nt.links.new(st.outputs[0], b.inputs['Emission Strength'])
    # cut-off: written only where x <= reveal
    lt = nt.nodes.new('ShaderNodeMath'); lt.operation = 'LESS_THAN'; lt.inputs[1].default_value = reveal
    nt.links.new(sep.outputs['X'], lt.inputs[0])
    tr = nt.nodes.new('ShaderNodeBsdfTransparent'); mix = nt.nodes.new('ShaderNodeMixShader')
    nt.links.new(lt.outputs[0], mix.inputs[0]); nt.links.new(tr.outputs[0], mix.inputs[1]); nt.links.new(b.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs['Surface'])
    cu.materials.append(m)
    return ob, tip_world

# ---------------------------------------------------------------- world: deep-space nebula
def build_world():
    w = bpy.data.worlds.new('Space'); scene.world = w; w.use_nodes = True; nt = w.node_tree
    bg = nt.nodes['Background']; out = nt.nodes['World Output']
    tc = nt.nodes.new('ShaderNodeTexCoord')
    # nebula clouds
    n1 = nt.nodes.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value = 1.6; n1.inputs['Detail'].default_value = 14
    n1.inputs['Roughness'].default_value = 0.62; n1.inputs['Distortion'].default_value = 0.4
    n2 = nt.nodes.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = 0.9; n2.inputs['Detail'].default_value = 6
    for n in (n1, n2): nt.links.new(tc.outputs['Generated'], n.inputs['Vector'])
    r1 = nt.nodes.new('ShaderNodeValToRGB'); c = r1.color_ramp
    c.elements[0].position = 0.43; c.elements[0].color = (0.0005, 0.0008, 0.004, 1)
    c.elements[1].position = 0.8; c.elements[1].color = (0.7, 0.28, 0.9, 1)
    e = c.elements.new(0.57); e.color = (0.015, 0.045, 0.2, 1)
    e = c.elements.new(0.69); e.color = (0.06, 0.32, 0.85, 1)
    nt.links.new(n1.outputs['Fac'], r1.inputs[0])
    mask = nt.nodes.new('ShaderNodeValToRGB'); mask.color_ramp.elements[0].position = 0.44; mask.color_ramp.elements[1].position = 0.7
    nt.links.new(n2.outputs['Fac'], mask.inputs[0])
    mul = nt.nodes.new('ShaderNodeMix'); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs[0].default_value = 1
    nt.links.new(r1.outputs[0], mul.inputs[6]); nt.links.new(mask.outputs[0], mul.inputs[7])
    # stars: tiny voronoi points, two layers
    def stars(scale, gain):
        v = nt.nodes.new('ShaderNodeTexVoronoi'); v.feature = 'DISTANCE_TO_EDGE' if False else 'F1'
        v.inputs['Scale'].default_value = scale; v.inputs['Randomness'].default_value = 1
        nt.links.new(tc.outputs['Generated'], v.inputs['Vector'])
        r = nt.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position = 0.0
        r.color_ramp.elements[0].color = (gain, gain, gain, 1); r.color_ramp.elements[1].position = 0.06
        r.color_ramp.elements[1].color = (0, 0, 0, 1)
        nt.links.new(v.outputs['Distance'], r.inputs[0])
        # only some cells shine
        sel = nt.nodes.new('ShaderNodeMath'); sel.operation = 'GREATER_THAN'; sel.inputs[1].default_value = 0.82
        sep = nt.nodes.new('ShaderNodeSeparateColor'); nt.links.new(v.outputs['Color'], sep.inputs[0]); nt.links.new(sep.outputs[0], sel.inputs[0])
        m = nt.nodes.new('ShaderNodeMix'); m.data_type = 'RGBA'; m.blend_type = 'MULTIPLY'; m.inputs[0].default_value = 1
        nt.links.new(r.outputs[0], m.inputs[6]); nt.links.new(sel.outputs[0], m.inputs[7])
        return m.outputs[2]
    a1 = nt.nodes.new('ShaderNodeMix'); a1.data_type = 'RGBA'; a1.blend_type = 'ADD'; a1.inputs[0].default_value = 1
    nt.links.new(mul.outputs[2], a1.inputs[6]); nt.links.new(stars(260, 6.0), a1.inputs[7])
    a2 = nt.nodes.new('ShaderNodeMix'); a2.data_type = 'RGBA'; a2.blend_type = 'ADD'; a2.inputs[0].default_value = 1
    nt.links.new(a1.outputs[2], a2.inputs[6]); nt.links.new(stars(90, 14.0), a2.inputs[7])
    nt.links.new(a2.outputs[2], bg.inputs['Color'])
    # the sky is bright where it's seen (camera and reflections) but lights the scene only faintly
    lp = nt.nodes.new('ShaderNodeLightPath')
    mx = nt.nodes.new('ShaderNodeMath'); mx.operation = 'MAXIMUM'
    nt.links.new(lp.outputs['Is Camera Ray'], mx.inputs[0]); nt.links.new(lp.outputs['Is Glossy Ray'], mx.inputs[1])
    st = nt.nodes.new('ShaderNodeMapRange'); st.inputs['To Min'].default_value = 0.35; st.inputs['To Max'].default_value = 2.2
    nt.links.new(mx.outputs[0], st.inputs['Value']); nt.links.new(st.outputs[0], bg.inputs['Strength'])
    # point the most colourful part of the noise toward the camera's horizon
    mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value = (0.3, 0.2, 1.1)
    nt.links.new(tc.outputs['Generated'], mp.inputs[0])
    for n in (n1, n2): nt.links.new(mp.outputs[0], n.inputs['Vector'])

# ---------------------------------------------------------------- lights
def area(name, loc, target, size, power, color, size_y=None, visible=False):
    ld = bpy.data.lights.new(name, 'AREA'); ld.energy = power; ld.color = color
    if size_y: ld.shape = 'RECTANGLE'; ld.size = size; ld.size_y = size_y
    else: ld.size = size
    ob = bpy.data.objects.new(name, ld); scene.collection.objects.link(ob)
    ob.location = loc
    ob.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    ob.visible_camera = visible
    return ob

# ---------------------------------------------------------------- assemble
build_world()
bpy.ops.mesh.primitive_plane_add(size=4.0)
floor = bpy.context.active_object; floor.name = 'Obsidian'; floor.data.materials.append(obsidian())

word, tip = build_word(0.62)
pen = build_pen()
# right-handed writing angle: leaning back toward the writer and to the right, nib face up
d = Vector((0.68, -0.30, 0.67)).normalized()
y = (Vector((0, 0, 1)) - d * d.z).normalized(); x = y.cross(d)
rot = Matrix((x, y, d)).transposed().to_4x4()
pen.matrix_world = Matrix.Translation(tip + Vector((0, 0, 0.026 * S))) @ rot
log('tip', tuple(round(c / S, 3) for c in tip))

P = tip

# glowing ink motes lifting off the fresh strokes, thickest at the nib (they become the dust later)
def build_motes(n=170, seed=7):
    import random
    rnd = random.Random(seed)
    c = P / S  # nib position in cm
    bm = bmesh.new()
    for i in range(n):
        if rnd.random() < 0.45:   # a plume just behind and above the nib
            x = c.x - abs(rnd.gauss(0, 0.5)); y = c.y + rnd.gauss(0, 0.35); z = abs(rnd.gauss(0, 0.7))
        else:                     # spread over the written part of the word
            x = c.x - rnd.uniform(0, 4.6); y = c.y + rnd.uniform(-1.6, 1.2); z = rnd.expovariate(1 / 0.9)
        rad = 0.003 + rnd.random() ** 4 * 0.016
        m = Matrix.Translation(Vector((x, y, z + 0.03)) * S)
        bmesh.ops.create_icosphere(bm, subdivisions=2, radius=rad * S, matrix=m)
    me = bpy.data.meshes.new('Motes'); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new('Motes', me); scene.collection.objects.link(ob)
    mat = bpy.data.materials.new('MoteGlow'); mat.use_nodes = True; nt = mat.node_tree
    nt.nodes.remove(nt.nodes['Principled BSDF'])
    em = nt.nodes.new('ShaderNodeEmission'); em.inputs['Color'].default_value = (0.45, 0.8, 1.0, 1)
    em.inputs['Strength'].default_value = 18
    nt.links.new(em.outputs[0], nt.nodes['Material Output'].inputs['Surface'])
    me.materials.append(mat)
    ob.visible_shadow = False
    return ob
build_motes()
lights = [
    area('Key', P + Vector((-14, -9, 22)) * S, P, 14 * S, 2.5, (1.0, 0.93, 0.85)),
    area('Rim', P + Vector((8, 20, 10)) * S, P + Vector((3, -1, 4)) * S, 10 * S, 8, (0.45, 0.65, 1.0)),
    area('Kicker', P + Vector((20, -12, 5)) * S, P + Vector((2, -1, 2)) * S, 6 * S, 1.5, (1.0, 0.75, 0.45)),
    # long softbox above to paint a clean highlight stripe down the barrel
    area('Strip', P + Vector((4, -2, 28)) * S, P + Vector((4, -2, 0)) * S, 40 * S, 1.2, (0.9, 0.95, 1.0), size_y=4 * S),
    # big warm card behind the word: this is what the polished gold nib reflects toward the camera
    area('GoldCard', P + Vector((2, 24, 5)) * S, P + Vector((0, 0, 0.5)) * S, 24 * S, 4.0, (1.0, 0.86, 0.68), size_y=10 * S),
    area('FrontCard', P + Vector((-10, -16, 9)) * S, P + Vector((0.5, 0, 0.5)) * S, 16 * S, 0.5, (0.85, 0.9, 1.0)),
]
# light linking: the studio lights don't reach the obsidian, so its mirror shows only the sky, ink and pen
try:
    rc = bpy.data.collections.new('NoStudioLight'); rc.objects.link(floor)
    for L in lights:
        L.light_linking.receiver_collection = rc
    rc.collection_objects[0].light_linking.link_state = 'EXCLUDE'
    log('light linking ok')
except Exception as ex:
    log('light linking failed:', ex)

# ---------------------------------------------------------------- render settings
r = scene.render
try:
    r.engine = 'CYCLES'
    cy = scene.cycles; cy.device = 'CPU'
    final = QUALITY == 'final'
    cy.samples = 160 if final else 24; cy.use_adaptive_sampling = True; cy.adaptive_threshold = 0.02 if final else 0.08
    cy.use_denoising = True
    try: cy.denoiser = 'OPENIMAGEDENOISE'
    except Exception: pass
    cy.max_bounces = 10; cy.glossy_bounces = 6; cy.transmission_bounces = 6; cy.transparent_max_bounces = 16
    cy.caustics_reflective = False; cy.caustics_refractive = False
    cy.blur_glossy = 0.5
    log('engine CYCLES')
except Exception as ex:
    log('cycles unavailable, using eevee:', ex); r.engine = 'BLENDER_EEVEE'
r.resolution_x, r.resolution_y = (1600, 900) if QUALITY == 'final' else (800, 450)
r.resolution_percentage = 100
r.film_transparent = False
vs = scene.view_settings
for vt in ('AgX', 'Filmic'):
    try: vs.view_transform = vt; break
    except Exception: pass
for look in ('AgX - Punchy', 'Punchy', 'AgX - High Contrast'):
    try: vs.look = look; log('look', look); break
    except Exception: pass
vs.exposure = 0.0

# bloom + slight lens finish through the compositor
try:
    tree = bpy.data.node_groups.new('Finish', 'CompositorNodeTree')
    tree.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
    rl = tree.nodes.new('CompositorNodeRLayers'); go = tree.nodes.new('NodeGroupOutput')
    gl = tree.nodes.new('CompositorNodeGlare')
    for k, v in (('Type', 'Bloom'), ('Quality', 'High'), ('Threshold', 1.0), ('Strength', 0.35), ('Size', 0.6), ('Saturation', 1.0)):
        try: gl.inputs[k].default_value = v
        except Exception as ex: log('glare', k, ex)
    tree.links.new(rl.outputs['Image'], gl.inputs['Image'])
    ld = tree.nodes.new('CompositorNodeLensdist')
    try:
        ld.inputs['Distortion'].default_value = -0.008; ld.inputs['Dispersion'].default_value = 0.012
    except Exception as ex: log('lens', ex)
    tree.links.new(gl.outputs['Image'], ld.inputs['Image']); tree.links.new(ld.outputs['Image'], go.inputs[0])
    scene.compositing_node_group = tree
    log('compositor ok')
except Exception as ex:
    log('compositor skipped:', ex)

# ---------------------------------------------------------------- cameras
cam_d = bpy.data.cameras.new('Cam'); cam = bpy.data.objects.new('Cam', cam_d); scene.collection.objects.link(cam)
scene.camera = cam
cam_d.dof.use_dof = True; cam_d.sensor_width = 36
cam_d.clip_start = 0.001; cam_d.clip_end = 100
SHOT = {
    # name: (camera offset from the nib in cm, look-at offset in cm, lens mm, f-stop)
    'A': ((-8.0, -14.0, 3.6), (-0.6, 0.6, 1.5), 40, 4.0),    # hero: low, word + pen + horizon
    'B': ((-3.0, -6.0, 2.2), (0.5, 0.0, 0.3), 65, 8.0),  # macro on the nib laying ink
    'C': ((-3.0, -10.0, 12.0), (-1.2, 0.3, 0.0), 45, 5.6),  # high three-quarter, whole word
    'D': ((-1.8, -3.0, 14.0), (-1.8, 0.2, 0.0), 50, 5.6),   # top-down graphic shot, whole word
}
for name in SHOTS:
    off, look, lens, fstop = SHOT[name]
    cam.location = P + Vector(off) * S
    tgt = P + Vector(look) * S
    cam.rotation_euler = (tgt - cam.location).to_track_quat('-Z', 'Y').to_euler()
    cam_d.lens = lens; cam_d.dof.aperture_fstop = fstop
    cam_d.dof.focus_distance = (P - cam.location).length
    r.filepath = os.path.join(OUT, f'pen_{name}_{QUALITY}.png')
    t0 = time.time()
    bpy.ops.render.render(write_still=True)
    log(f'shot {name} rendered in {time.time() - t0:.0f}s -> {r.filepath}')

bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, '..', 'pen_test.blend'))
log('saved blend; done')
LOG.close()

import bpy, sys, os
log = open(os.path.join(os.path.dirname(__file__), '..', 'renders', 'probe.txt'), 'w')
p = lambda *a: print(*a, file=log, flush=True)
p('version', bpy.app.version_string)
p('engines', [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items])
p('cpu threads', os.cpu_count())
p('scene has node_tree', hasattr(bpy.context.scene, 'node_tree'), 'compositing_node_group', hasattr(bpy.context.scene, 'compositing_node_group'))
pr = bpy.context.preferences.addons['cycles'].preferences
for t in ('ONEAPI', 'CUDA', 'OPTIX', 'HIP'):
    try:
        pr.compute_device_type = t; pr.get_devices(); p(t, [(d.name, d.type) for d in pr.devices])
    except Exception as e: p(t, 'err', e)
fd = 'C:/Windows/Fonts'
p('fonts', [f for f in os.listdir(fd) if any(k in f.lower() for k in ('script','scr','hand','gabriola','vivaldi','kunst','edwar','pristina','brush','great','pinyon','allura','parisienne','satisfy','tangerine'))])
# principled inputs
m = bpy.data.materials.new('t'); m.use_nodes = True
p('principled', [i.name for i in m.node_tree.nodes['Principled BSDF'].inputs])
try:
    g = bpy.data.node_groups.new('c', 'CompositorNodeTree'); n = g.nodes.new('CompositorNodeGlare'); p('glare inputs', [i.name for i in n.inputs], [pp.identifier for pp in n.bl_rna.properties][-12:])
except Exception as e: p('glare err', e)
log.close()

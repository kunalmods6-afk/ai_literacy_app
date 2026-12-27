# Hero film for the Alzara home page: a slow, real camera move around the same scene as pen_test.py.
# The camera starts a little wide and low, drifts in and up, and settles exactly on shot A (the still
# used on the home page), while the focus pulls from the word onto the nib and the ink motes rise.
# It reuses pen_test.py's scene code unchanged and only adds the camera, so both always match.
# Run: powershell -File ../run-blender.ps1 -Script pen_film.py -Rest "test"   (frames 1 and last only)
#      powershell -File ../run-blender.ps1 -Script pen_film.py -Rest "full"   (every frame, resumable)
#      powershell -File ../run-blender.ps1 -Script pen_film.py -Rest "encode" (frames -> mp4)
import bpy, math, os, sys, time
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
MODE = (sys.argv[sys.argv.index('--') + 1:] + ['test'])[0] if '--' in sys.argv else 'test'
FRAMES_DIR = os.path.normpath(os.path.join(HERE, '..', 'renders', 'film'))
os.makedirs(FRAMES_DIR, exist_ok=True)
FPS, SECONDS = 24, 4
LAST = FPS * SECONDS
LOGF = open(os.path.join(FRAMES_DIR, f'film_{MODE}.log'), 'a')
def flog(*a): print(*a, file=LOGF, flush=True)

if MODE == 'encode':
    import traceback as _tb
    try:
        # Turn the PNG frames into an H.264 video with Blender's built-in ffmpeg.
        bpy.ops.wm.read_factory_settings(use_empty=True)
        sc = bpy.context.scene
        files = sorted(f for f in os.listdir(FRAMES_DIR) if f.endswith('.png'))
        se = sc.sequence_editor_create()
        strips = se.strips if hasattr(se, 'strips') else se.sequences
        st = strips.new_image('frames', os.path.join(FRAMES_DIR, files[0]), 1, 1)
        for f in files[1:]:
            st.elements.append(f)
        sc.frame_start, sc.frame_end = 1, len(files)
        r = sc.render
        r.resolution_x, r.resolution_y, r.resolution_percentage = 1280, 720, 100
        r.fps = FPS
        if hasattr(r.image_settings, 'media_type'):
            r.image_settings.media_type = 'VIDEO'
        r.image_settings.file_format = 'FFMPEG'
        ff = r.ffmpeg
        ff.format = 'MPEG4'; ff.codec = 'H264'
        ff.constant_rate_factor = 'HIGH'; ff.ffmpeg_preset = 'BEST'; ff.gopsize = FPS
        ff.audio_codec = 'NONE'
        r.filepath = os.path.join(FRAMES_DIR, '..', 'pen_film.mp4')
        bpy.ops.render.render(animation=True)
        flog('encoded', len(files), 'frames ->', r.filepath)

    except Exception:
        flog(_tb.format_exc())
    LOGF.close()
    raise SystemExit

# ---- build the scene with the team's script, stopping before its camera/render section
src_path = os.path.join(HERE, 'pen_test.py')
src = open(src_path, encoding='utf-8').read()
cut = src.index('# ---------------------------------------------------------------- cameras')
sys.argv = [sys.argv[0], '--', 'film', 'A']
g = {'__file__': src_path, '__name__': 'pen_scene'}
exec(compile(src[:cut], src_path, 'exec'), g)
scene, P, S = g['scene'], g['P'], g['S']

import traceback
try:
    # ---- render settings for a moving shot: fewer samples, denoised, same look as the stills
    r = scene.render
    r.resolution_x, r.resolution_y, r.resolution_percentage = 1280, 720, 100
    r.fps = FPS
    r.use_persistent_data = True  # keep the scene in memory between frames
    cy = scene.cycles
    cy.samples = 24; cy.adaptive_threshold = 0.06; cy.max_bounces = 6; cy.glossy_bounces = 4; cy.use_denoising = True
    try: cy.denoising_prefilter = 'ACCURATE'
    except Exception: pass
    r.use_motion_blur = False  # the move is slow enough that blur would not show, and it doubles render time
    r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGB'
    r.use_overwrite = False; r.use_placeholder = True  # resumable, and safe to run twice
    scene.frame_start, scene.frame_end = 1, LAST

    # ---- camera: track a target empty so the move stays smooth
    cam_d = bpy.data.cameras.new('FilmCam'); cam = bpy.data.objects.new('FilmCam', cam_d)
    scene.collection.objects.link(cam); scene.camera = cam
    cam_d.sensor_width = 36; cam_d.clip_start = 0.001; cam_d.clip_end = 100
    cam_d.dof.use_dof = True; cam_d.dof.aperture_fstop = 4.0
    tgt = bpy.data.objects.new('FilmTarget', None); scene.collection.objects.link(tgt)
    tc = cam.constraints.new('TRACK_TO'); tc.target = tgt; tc.track_axis = 'TRACK_NEGATIVE_Z'; tc.up_axis = 'UP_Y'

    def ease_out(t):  # a dolly that decelerates and settles, like a real crane coming to rest
        return 1 - (1 - t) ** 3
    def ease_in_out(t):
        return t * t * (3 - 2 * t)
    def lerpv(a, b, k): return Vector(a).lerp(Vector(b), k)

    START_OFF, END_OFF = (-11.0, -17.5, 2.4), (-8.0, -14.0, 3.6)   # end = shot A in pen_test.py
    START_LOOK, END_LOOK = (-1.4, 0.7, 1.1), (-0.6, 0.6, 1.5)
    motes = bpy.data.objects.get('Motes')
    for f in range(1, LAST + 1):
        t = (f - 1) / (LAST - 1)
        k = ease_out(t)
        off = lerpv(START_OFF, END_OFF, k)
        off.x += math.sin(t * math.pi) * 0.6  # a slight arc instead of a straight line
        cam.location = P + off * S; cam.keyframe_insert('location', frame=f)
        tgt.location = P + lerpv(START_LOOK, END_LOOK, k) * S; tgt.keyframe_insert('location', frame=f)
        cam_d.lens = 36 + 4 * k; cam_d.keyframe_insert('lens', frame=f)
        # rack focus: starts on the written word behind the nib, pulls onto the nib in the first ~1.8 s
        word_pt = P + Vector((-2.6, 0.4, 0.2)) * S
        fk = ease_in_out(min(1.0, max(0.0, (t - 0.06) / 0.4)))
        d_word = (word_pt - cam.location).length; d_nib = (P - cam.location).length
        cam_d.dof.focus_distance = d_word + (d_nib - d_word) * fk
        cam_d.dof.keyframe_insert('focus_distance', frame=f)
        if motes:  # ink motes drift up off the fresh strokes, slowly, like warm air
            motes.location = Vector((0.15 * t, 0.05 * t, 0.55 * t)) * S
            motes.keyframe_insert('location', frame=f)

    r.filepath = os.path.join(FRAMES_DIR, 'f_####')
    frames = [1, LAST] if MODE == 'test' else list(range(1, LAST + 1))
    for f in frames:
        out = os.path.join(FRAMES_DIR, f'f_{f:04d}.png')
        if MODE == 'test':
            out = os.path.join(FRAMES_DIR, '..', f'film_test_{f:04d}.png')
        elif os.path.exists(out) and os.path.getsize(out) > 0:
            continue
        scene.frame_set(f)
        r.filepath = out
        t0 = time.time()
        bpy.ops.render.render(write_still=True)
        flog(f'frame {f} in {time.time() - t0:.0f}s')
    flog('done')
    LOGF.close()

except Exception:
    flog(traceback.format_exc())
    LOGF.close()

# Blender yardımcıları: malzeme, biçim, ışık, çekim. Tüm görseller buradan, koddan üretilir.
import bpy, math, random, os, sys, time, json
from mathutils import Vector, noise, Matrix, Euler
CIK = os.environ.get('CIK', '/tmp/dn')
os.makedirs(CIK, exist_ok=True)
S = None
def sahne(isik='su', orn=36):
    global S
    bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene
    S.render.engine = 'CYCLES'; S.cycles.samples = orn; S.cycles.use_denoising = True; S.cycles.max_bounces = 6
    S.render.film_transparent = True; S.view_settings.view_transform = 'Standard'; S.render.image_settings.color_mode = 'RGBA'
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; bg = w.node_tree.nodes.get('Background')
    if isik == 'su':
        bg.inputs[0].default_value = (.35, .45, .55, 1); bg.inputs[1].default_value = .55
        lamba((-2.5, -4, 6), 420, 3, (1, .97, .9)); lamba((4, -2, 3), 90, 3, (.6, .8, 1)); lamba((2, 4, 4), 260, 2, (.8, .95, 1))
    elif isik == 'gun':
        bg.inputs[0].default_value = (.55, .65, .8, 1); bg.inputs[1].default_value = .75
        g = bpy.data.lights.new('g', 'SUN'); g.energy = 3.6; g.angle = .03; g.color = (1, .87, .7); o = bpy.data.objects.new('g', g); o.rotation_euler = (math.radians(52), math.radians(-14), math.radians(-38)); S.collection.objects.link(o)
    elif isik == 'ic':
        bg.inputs[0].default_value = (.2, .26, .36, 1); bg.inputs[1].default_value = .25
def bak(o, hedef): o.rotation_euler = (Vector(hedef) - o.location).to_track_quat('-Z', 'Y').to_euler()
def lamba(yer, guc, boy=1, renk=(1, 1, 1), hedef=(0, 0, 0), tur='AREA'):
    l = bpy.data.lights.new('l', tur); l.energy = guc; l.color = renk
    if tur == 'AREA': l.size = boy
    else: l.shadow_soft_size = boy
    o = bpy.data.objects.new('l', l); o.location = yer; S.collection.objects.link(o); bak(o, hedef); return o
MAT = {}
def mat(c, c2=None, s=4, rough=.5, metal=0, bump=.15, bs=14, coat=0, emit=0, trans=0, sss=0, tip='noise', oran=.5, sert=.25, ior=1.45, alpha=1, ec=None, up=None):
    m = bpy.data.materials.new('m'); m.use_nodes = True; n = m.node_tree.nodes; L = m.node_tree.links; b = n.get('Principled BSDF')
    def al(k, v):
        if k in b.inputs: b.inputs[k].default_value = v
    al('Base Color', (*c, 1)); al('Roughness', rough); al('Metallic', metal); al('Coat Weight', coat); al('Coat Roughness', .12); al('Transmission Weight', trans); al('IOR', ior); al('Alpha', alpha)
    if sss: al('Subsurface Weight', sss); al('Subsurface Radius', (.3, .15, .1)); al('Subsurface Scale', .1)
    tc = n.new('ShaderNodeTexCoord'); renk = None
    if c2:
        if tip == 'voro': t = n.new('ShaderNodeTexVoronoi'); f = t.outputs['Distance']
        elif tip == 'dalga': t = n.new('ShaderNodeTexWave'); t.inputs['Distortion'].default_value = 4; t.inputs['Detail'].default_value = 3; f = t.outputs[1] if len(t.outputs) > 1 else t.outputs[0]
        else: t = n.new('ShaderNodeTexNoise'); t.inputs['Detail'].default_value = 8; f = t.outputs[0]
        t.inputs['Scale'].default_value = s; L.new(tc.outputs['Object'], t.inputs['Vector'])
        r = n.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position = max(0, oran - sert); r.color_ramp.elements[1].position = min(1, oran + sert); r.color_ramp.elements[0].color = (*c, 1); r.color_ramp.elements[1].color = (*c2, 1)
        L.new(f, r.inputs[0]); renk = r.outputs[0]; L.new(renk, b.inputs['Base Color'])
    if up:                                     # yukarı bakan yüzeylere tortu / yosun
        g = n.new('ShaderNodeNewGeometry'); sx = n.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Normal'], sx.inputs[0]); r2 = n.new('ShaderNodeValToRGB'); r2.color_ramp.elements[0].position = .35; r2.color_ramp.elements[1].position = .8; L.new(sx.outputs[2], r2.inputs[0])
        mx = n.new('ShaderNodeMixRGB'); L.new(r2.outputs[0], mx.inputs[0]); mx.inputs[2].default_value = (*up, 1)
        if renk: L.new(renk, mx.inputs[1])
        else: mx.inputs[1].default_value = (*c, 1)
        L.new(mx.outputs[0], b.inputs['Base Color'])
    if bump:
        t2 = n.new('ShaderNodeTexNoise'); t2.inputs['Scale'].default_value = bs; t2.inputs['Detail'].default_value = 8; L.new(tc.outputs['Object'], t2.inputs['Vector'])
        bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = min(1, bump * 2.2); bp.inputs['Distance'].default_value = .04; L.new(t2.outputs[0], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal'])
    if emit: al('Emission Color', (*(ec or c), 1)); al('Emission Strength', emit)
    return m
def koy(me, m=None, ad='o', yumusak=True):
    o = bpy.data.objects.new(ad, me); S.collection.objects.link(o)
    if m: me.materials.append(m)
    if yumusak:
        for p in me.polygons: p.use_smooth = True
    return o
def _op(fn, m, yumusak=True, **k):
    fn(**k); o = bpy.context.object
    if m: o.data.materials.append(m)
    if yumusak:
        for p in o.data.polygons: p.use_smooth = True
    return o
def kure(yer, r, m=None, sc=(1, 1, 1), rot=(0, 0, 0), n=4): return _op(bpy.ops.mesh.primitive_ico_sphere_add, m, subdivisions=n, radius=r, location=yer, scale=sc, rotation=rot)
def kutu(yer, boy, m=None, rot=(0, 0, 0), pah=.02):
    o = _op(bpy.ops.mesh.primitive_cube_add, m, False, size=1, location=yer, rotation=rot, scale=boy)
    if pah:
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); b = o.modifiers.new('b', 'BEVEL'); b.width = pah; b.segments = 2; b.limit_method = 'NONE'
    return o
def sil(yer, r, h, m=None, rot=(0, 0, 0), r2=None, n=40, pah=.01):
    if r2 is None: o = _op(bpy.ops.mesh.primitive_cylinder_add, m, False, vertices=n, radius=r, depth=h, location=yer, rotation=rot)
    else: o = _op(bpy.ops.mesh.primitive_cone_add, m, False, vertices=n, radius1=r, radius2=r2, depth=h, location=yer, rotation=rot)
    if pah: b = o.modifiers.new('b', 'BEVEL'); b.width = pah; b.segments = 3; b.angle_limit = .7
    if n > 8:
        for p in o.data.polygons: p.use_smooth = len(p.vertices) == 4
    return o
def halka(yer, R, r, m=None, rot=(0, 0, 0), sc=(1, 1, 1)): return _op(bpy.ops.mesh.primitive_torus_add, m, major_radius=R, minor_radius=r, location=yer, rotation=rot, major_segments=48, minor_segments=14)
def boru(nok, r, m=None, uc=None, cyc=False, res=6):
    cu = bpy.data.curves.new('c', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 1; cu.bevel_resolution = res; cu.use_fill_caps = True
    sp = cu.splines.new('POLY' if len(nok) > 12 else 'NURBS'); sp.points.add(len(nok) - 1); sp.use_cyclic_u = cyc
    if sp.type == 'NURBS': sp.use_endpoint_u = True; sp.order_u = min(4, len(nok)); sp.resolution_u = 8
    for i, p in enumerate(nok):
        sp.points[i].co = (*p, 1); sp.points[i].radius = r[i] if isinstance(r, (list, tuple)) else (r if uc is None else r + (uc - r) * i / (len(nok) - 1))
    o = bpy.data.objects.new('c', cu); S.collection.objects.link(o)
    if m: cu.materials.append(m)
    return o
def torna(pr, m=None, n=48, yer=(0, 0, 0), rot=(0, 0, 0), sc=(1, 1, 1)):      # profil [(r,z)...] döndür
    v = []; f = []
    for r, z in pr:
        for k in range(n): a = k / n * math.tau; v.append((r * math.cos(a), r * math.sin(a), z))
    for i in range(len(pr) - 1):
        for k in range(n): k2 = (k + 1) % n; f.append((i * n + k, i * n + k2, (i + 1) * n + k2, (i + 1) * n + k))
    me = bpy.data.meshes.new('t'); me.from_pydata(v, [], f); o = koy(me, m); o.location = yer; o.rotation_euler = rot; o.scale = sc; return o
def levha(nok, m=None, y=0, kal=.015, dalga=0):    # xz düzleminde ince levha (yüzgeç, yaprak)
    v = [(x, y + dalga * math.sin(x * 9 + z * 5), z) for x, z in nok]; me = bpy.data.meshes.new('l'); me.from_pydata(v, [], [tuple(range(len(v)))]); o = koy(me, m, yumusak=False)
    md = o.modifiers.new('s', 'SOLIDIFY'); md.thickness = kal; md.offset = 0; return o
def boz(o, g, s=2, ofs=0, yon=None):               # yüzeyi gürültüyle boz
    me = o.data
    for v in me.vertices:
        d = noise.fractal(v.co * s + Vector((ofs, ofs * 1.7, 3.1)), .8, 2.1, 5); v.co += (v.normal if yon is None else Vector(yon)) * d * g
    me.update(); return o
def organik(l, m, vox=.02, yum=6):                 # parçaları tek yumuşak gövdede birleştir
    bpy.ops.object.select_all(action='DESELECT')
    for o in l: o.select_set(True)
    bpy.context.view_layer.objects.active = l[0]
    for o in list(l):
        if o.type == 'CURVE': bpy.context.view_layer.objects.active = o; bpy.ops.object.convert(target='MESH', keep_original=False) if False else None
    bpy.context.view_layer.objects.active = l[0]; bpy.ops.object.convert(target='MESH'); bpy.context.view_layer.objects.active = l[0]; bpy.ops.object.join(); o = bpy.context.object
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    r = o.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = vox; r.use_smooth_shade = True; sm = o.modifiers.new('s', 'SMOOTH'); sm.iterations = yum; sm.factor = .6
    o.data.materials.clear(); o.data.materials.append(m); return o
def kapsul(a, b, r, r2=None, m=None): return boru([a, tuple((Vector(a) + Vector(b)) / 2), b], [r, (r + (r2 or r)) / 2, r2 or r], m)
def govde(pr, m, n=28, w=.6):                       # [(x, z merkez, yükseklik, genişlik)] boyunca gövde
    v = []; f = []
    for x, z, h, g in pr:
        for k in range(n): a = k / n * math.tau; v.append((x, math.cos(a) * g, z + math.sin(a) * h))
    for i in range(len(pr) - 1):
        for k in range(n): k2 = (k + 1) % n; f.append((i * n + k, i * n + k2, (i + 1) * n + k2, (i + 1) * n + k))
    f.append(tuple(range(n))); f.append(tuple((len(pr) - 1) * n + k for k in range(n)))
    me = bpy.data.meshes.new('g'); me.from_pydata(v, [], f); o = koy(me, m); s = o.modifiers.new('s', 'SUBSURF'); s.levels = s.render_levels = 1; return o
def cek(ad, x0, x1, z0, z1, ppm, ax=0, az=0, egim=0, orn=None):
    """Ön görünüş çekimi. Çıktı: ad.png + yan bilgi (ppm, tutma noktası)."""
    c = bpy.data.cameras.new('k'); c.type = 'ORTHO'; W, H = x1 - x0, z1 - z0; c.ortho_scale = max(W, H); c.clip_end = 200; o = bpy.data.objects.new('k', c); S.collection.objects.link(o)
    e = math.radians(egim); o.location = ((x0 + x1) / 2, -30 * math.cos(e), (z0 + z1) / 2 + 30 * math.sin(e)); o.rotation_euler = (math.pi / 2 - e, 0, 0); S.camera = o
    S.render.resolution_x = max(4, round(W * ppm)); S.render.resolution_y = max(4, round(H * ppm)); S.render.resolution_percentage = 100
    if orn: S.cycles.samples = orn
    S.render.filepath = f'{CIK}/{ad}.png'; bpy.ops.render.render(write_still=True)
    json.dump({'ppm': ppm, 'ax': (ax - x0) * ppm, 'ay': (z1 - az) * ppm}, open(f'{CIK}/{ad}.json', 'w'))
def cek3(ad, yer, hedef, lens, w, h, orn=48):
    c = bpy.data.cameras.new('k'); c.lens = lens; o = bpy.data.objects.new('k', c); o.location = yer; S.collection.objects.link(o); bak(o, hedef); S.camera = o
    S.render.film_transparent = False; S.render.resolution_x = w; S.render.resolution_y = h; S.cycles.samples = orn; S.render.filepath = f'{CIK}/{ad}.png'; bpy.ops.render.render(write_still=True)
def hx(s): return tuple(((int(s[i:i + 2], 16) / 255) ** 2.2) for i in (0, 2, 4))
GOREV = []
def gorev(f): GOREV.append(f); return f
def calistir():
    sec = [a for a in sys.argv[1:] if a not in ('--',)]; t = time.time()
    k, n = int(os.environ.get('K', 0)), int(os.environ.get('N', 1))
    l = [f for f in GOREV if not sec or f.__name__ in sec]
    for i, f in enumerate(l):
        if i % n != k: continue
        t0 = time.time(); random.seed(f.__name__)
        try: f(); print('OK', f.__name__, round(time.time() - t0, 1), file=sys.stderr)
        except Exception as e:
            import traceback; traceback.print_exc(); print('HATA', f.__name__, e, file=sys.stderr)
    print('BITTI', round(time.time() - t), file=sys.stderr)

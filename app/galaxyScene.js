import * as THREE from 'three'

// Scroll stops: 0 hero, 1 about, 2 every skill in orbit, 3 skills sorted into groups.
const STOPS = 4
const LAST = STOPS - 1
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (v) => v * v * (3 - 2 * v)
const lerp = (a, b, k) => a + (b - a) * k
const track = (keys, at) => {
  const i = Math.min(keys.length - 2, Math.floor(at))
  return lerp(keys[i], keys[i + 1], ease(clamp(at - i)))
}
const TAU = Math.PI * 2
const rnd = Math.random
const gauss = () => (rnd() + rnd() + rnd() - 1.5) / 1.5

// Each shape returns one random point on itself, in a box about 5 units wide.
const onLine = (ax, ay, bx, by, z = 0, fat = 0.035) => {
  const k = rnd()
  return [lerp(ax, bx, k) + gauss() * fat, lerp(ay, by, k) + gauss() * fat, z + gauss() * fat]
}
const onRect = (x, y, w, h, z) => {
  const p = rnd() * (w + h) * 2
  if (p < w) return onLine(x, y, x + w, y, z)
  if (p < 2 * w) return onLine(x, y + h, x + w, y + h, z)
  return p < 2 * w + h ? onLine(x, y, x, y + h, z) : onLine(x + w, y, x + w, y + h, z)
}
const inRect = (x, y, w, h, z) => [x + rnd() * w, y + rnd() * h, z + gauss() * 0.03]
const onRing = (r, fat = 0.03) => {
  const a = rnd() * TAU
  return [Math.cos(a) * r + gauss() * fat, gauss() * fat, Math.sin(a) * r + gauss() * fat]
}

function galaxy() {
  const r = 2.35 + Math.pow(rnd(), 0.8) * 3.9 // hollow centre leaves the portrait clear
  const arm = Math.floor(rnd() * 3) * (TAU / 3)
  const a = arm + r * 0.72 + gauss() * (0.62 / (0.5 + r * 0.32))
  return [Math.cos(a) * r, gauss() * 0.26 * (1 + 1.6 / (1 + r)), Math.sin(a) * r]
}
function orbits() {
  const k = Math.floor(rnd() * 4)
  return onRing(2.75 + k * 0.48, 0.05 + k * 0.03)
}
function browser() {
  const k = rnd()
  if (k < 0.34) return onRect(-2.4, -1.65, 4.8, 3.3, 0)
  if (k < 0.42) return onLine(-2.4, 1.15, 2.4, 1.15)
  if (k < 0.47) return inRect(-2.2 + Math.floor(rnd() * 3) * 0.26, 1.33, 0.14, 0.14, 0)
  if (k < 0.6) return inRect(-2.15, 0.75 - Math.floor(rnd() * 5) * 0.48, 0.95, 0.13, 0.15)
  if (k < 0.84) {
    const i = Math.floor(rnd() * 6)
    return inRect(-0.85 + i * 0.5, -1.35, 0.3, 0.55 + [0.2, 0.55, 0.4, 0.95, 0.8, 1.45][i], 0.3)
  }
  return onRect(-0.95, -1.42, 3.1, 2.35, 0.1)
}
const NODES = [[-2.1, 1.2, 0.3], [-2.3, -0.7, -0.4], [-0.6, -1.7, 0.5], [1.5, -1.45, -0.3], [2.3, 0.3, 0.4], [1.2, 1.65, -0.4], [-0.6, 1.8, -0.2]]
function network() {
  const k = rnd()
  const n = NODES[Math.floor(rnd() * NODES.length)]
  if (k < 0.3) {
    const a = rnd() * TAU, b = Math.acos(2 * rnd() - 1)
    return [0.72 * Math.sin(b) * Math.cos(a), 0.72 * Math.cos(b), 0.72 * Math.sin(b) * Math.sin(a)]
  }
  if (k < 0.62) {
    const a = rnd() * TAU, b = Math.acos(2 * rnd() - 1)
    return [n[0] + 0.3 * Math.sin(b) * Math.cos(a), n[1] + 0.3 * Math.cos(b), n[2] + 0.3 * Math.sin(b) * Math.sin(a)]
  }
  const t = 0.24 + rnd() * 0.66
  return [n[0] * t + gauss() * 0.03, n[1] * t + gauss() * 0.03, n[2] * t + gauss() * 0.03]
}
function database() {
  const tier = Math.floor(rnd() * 3)
  const y0 = -1.75 + tier * 1.25
  const a = rnd() * TAU
  if (rnd() < 0.5) return [Math.cos(a) * 1.65, y0 + (rnd() < 0.5 ? 0 : 0.95) + gauss() * 0.03, Math.sin(a) * 1.65]
  if (rnd() < 0.6) return [Math.cos(a) * 1.65, y0 + rnd() * 0.95, Math.sin(a) * 1.65]
  const r = Math.sqrt(rnd()) * 1.6
  return [Math.cos(a) * r, y0 + 0.95, Math.sin(a) * r]
}
function links() {
  const k = Math.floor(rnd() * 3)
  const a = rnd() * TAU, b = rnd() * TAU
  const R = 0.98, t = 0.2
  const x = (R + t * Math.cos(b)) * Math.cos(a) * 1.18, y = (R + t * Math.cos(b)) * Math.sin(a) * 0.86, z = t * Math.sin(b)
  return k === 1 ? [x, z, y] : [x + (k - 1) * 1.62, y, z]
}
const PUFFS = [[-1.25, -0.35, 0.85], [-0.1, 0.45, 1.2], [1.3, -0.2, 0.98]]
function cloud() {
  const z = (rnd() - 0.5) * 0.5
  if (rnd() < 0.24) return onLine(-1.35, -1.18, 1.45, -1.18, z)
  for (;;) {
    const c = PUFFS[Math.floor(rnd() * 3)]
    const a = rnd() * TAU
    const x = c[0] + Math.cos(a) * c[2], y = c[1] + Math.sin(a) * c[2]
    if (y > -1.19 && PUFFS.every((q) => q === c || Math.hypot(x - q[0], y - q[1]) > q[2])) return [x + gauss() * 0.03, y + gauss() * 0.03, z]
  }
}
function tick() {
  const z = (rnd() - 0.5) * 0.4
  if (rnd() < 0.6) {
    const a = rnd() * TAU
    return [Math.cos(a) * 1.9 + gauss() * 0.04, Math.sin(a) * 1.9 + gauss() * 0.04, z]
  }
  return rnd() < 0.34 ? onLine(-0.9, 0, -0.25, -0.7, z, 0.07) : onLine(-0.25, -0.7, 0.95, 0.75, z, 0.07)
}
// One glyph per skill group, in the order of skillGroups.
const GLYPHS = [browser, network, database, links, cloud, tick]
const SHAPES = [galaxy, orbits, galaxy, (n) => GLYPHS[n % GLYPHS.length]()]

const vertexShader = /* glsl */ `
  attribute vec3 s1; attribute vec3 s2; attribute vec3 s3; attribute float slot;
  attribute vec4 seed;
  uniform float uAt, uTime, uSize, uIntro, uDark, uStill, uTextEdge;
  uniform vec3 uCentre[4]; uniform vec3 uTurn[4]; uniform float uScale[4]; uniform vec3 uSlot[6];
  uniform vec3 uMouse; uniform float uMouseOn; uniform vec4 uFace;
  varying float vMix; varying float vAlpha; varying float vAngle; varying float vStretch;

  vec3 turn(vec3 p, vec3 r) {
    float c = cos(r.y), s = sin(r.y); p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
    c = cos(r.x); s = sin(r.x); p = vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
    c = cos(r.z); s = sin(r.z); return vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z);
  }
  vec3 raw(int i) {
    if (i == 0) return position; if (i == 1) return s1; if (i == 2) return s2; return s3;
  }
  vec3 place(int i, float t) {
    vec3 p = raw(i), r = uTurn[i];
    if (i == 3) {
      vec3 g = uSlot[int(slot + 0.5)];
      r.y += sin(t * 0.5 + slot * 1.3) * 0.45;
      return turn(p, r) * g.z + vec3(g.xy, 0.0);
    }
    // the inner galaxy turns faster than its rim
    if (i != 1) r.y += t * 0.34 / (0.75 + length(p.xz) * 0.42);
    if (i == 1) r.y += t * (0.10 + seed.x * 0.10);
    return turn(p, r) * uScale[i] + uCentre[i];
  }
  vec3 at(float t) {
    float a = clamp(uAt, 0.0, 2.9999);
    int i = int(floor(a));
    float k = smoothstep(seed.y * 0.45, 0.55 + seed.y * 0.45, fract(a));
    vec3 p = mix(place(i, t), place(i + 1, t), k);
    // travel in a swirl instead of a straight line
    float mid = sin(k * 3.14159);
    float w = seed.z * 6.2832 + t * 0.4;
    if (i == 2) mid *= 0.35;
    return p + vec3(cos(w), sin(w * 1.3), sin(w)) * mid * (0.5 + seed.x * 1.5);
  }
  void main() {
    float star = step(0.80, seed.w);
    vec3 far = vec3((seed.x - 0.5) * 22.0, (fract(seed.y + uTime * 0.004 * (0.4 + seed.z)) - 0.5) * 11.0, -1.0 - seed.z * 4.0);
    vec3 p = mix(at(uTime), far, star);
    vec3 q = mix(at(uTime + 0.08), far + vec3(0.05, 0.03, 0.0), star);
    float sorted = smoothstep(2.3, 2.95, uAt) * (1.0 - star);
    p.xy += vec2(sin(uTime * 0.7 + seed.x * 40.0), cos(uTime * 0.6 + seed.y * 40.0)) * 0.03 * (1.0 - sorted * 0.85);

    // the pointer opens a hollow and pulls particles around it
    vec2 d = p.xy - uMouse.xy; float l = length(d) + 0.001;
    float f = uMouseOn * mix(1.0, 0.12, smoothstep(2.2, 2.9, uAt)) * exp(-l * l * 0.9);
    p.xy += (d / l) * f * 0.75 + vec2(-d.y, d.x) / l * f * 0.42;

    p *= mix(0.05 + seed.x * 0.4, 1.0, uIntro);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    vec4 cq = projectionMatrix * modelViewMatrix * vec4(q, 1.0);
    vec2 dir = cq.xy / cq.w - gl_Position.xy / gl_Position.w;
    dir.x *= projectionMatrix[1][1] / projectionMatrix[0][0];
    dir = mix(dir, normalize(d + 0.001), f);
    vAngle = atan(dir.y, dir.x + 1e-5);
    vStretch = mix(0.42, 1.0, max(uDark * 0.8, star));
    float big = 0.55 + pow(seed.z, 3.0) * 1.25;
    gl_PointSize = uSize * big * (12.0 / -mv.z) * (1.0 - star * 0.35) * mix(1.0, 0.52, sorted) * uIntro;
    vMix = clamp(0.5 + (p.x - mix(mix(uCentre[0].x, uCentre[1].x, clamp(uAt, 0.0, 1.0)), 0.0, smoothstep(1.2, 1.7, uAt))) * mix(0.17, 0.11, uDark) + (seed.x - 0.5) * 0.45, 0.0, 1.0);
    vMix = mix(vMix, clamp(0.5 + s3.x * 0.24 + (seed.x - 0.5) * 0.3, 0.0, 1.0), sorted);
    // stay faint behind the text
    float sx = gl_Position.x / gl_Position.w;
    float clear = mix(1.0, 0.07, smoothstep(0.16, -0.1, sx - uTextEdge) * step(-1.5, uTextEdge));
    clear = mix(clear, 1.0, smoothstep(1.3, 1.7, uAt));
    float overAbout = smoothstep(0.5, 1.0, uAt) * (1.0 - smoothstep(1.2, 1.6, uAt)) * step(-1.5, uTextEdge);
    clear = mix(clear, mix(1.0, 0.06, smoothstep(-0.2, -0.02, sx)), overAbout);
    // never drift in front of the face or neck
    float face = length((p.xy - uFace.xy) / uFace.zw);
    clear *= mix(1.0, smoothstep(0.95, 1.25, face), step(-0.4, p.z));
    vAlpha = (0.45 + seed.x * 0.55) * mix(1.0, mix(0.42, 0.95, sorted), uDark) * clear * mix(1.0, 0.55, star) * uIntro;
  }
`
const fragmentShader = /* glsl */ `
  uniform float uDark;
  varying float vMix; varying float vAlpha; varying float vAngle; varying float vStretch;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0; p.y = -p.y;
    float c = cos(vAngle), s = sin(vAngle);
    p = vec2(p.x * c + p.y * s, -p.x * s + p.y * c);
    float r = 0.40 * mix(1.0, 1.3, vStretch);
    float half_ = mix(0.56, 0.0, smoothstep(0.42, 1.0, vStretch));
    float d = length(vec2(max(abs(p.x) - half_, 0.0), p.y)) - r * mix(0.55, 1.0, smoothstep(0.42, 1.0, vStretch));
    float hard = 1.0 - smoothstep(-0.08, 0.08, d);
    float soft = exp(-dot(p, p) * 3.2) * (1.0 - smoothstep(0.8, 1.0, length(p)));
    float a = mix(hard, max(hard * 0.75, soft), uDark) * vAlpha;
    if (a < 0.01) discard;
    vec3 violet = mix(vec3(0.40, 0.22, 0.96), vec3(0.62, 0.48, 1.0), uDark);
    vec3 coral = mix(vec3(0.95, 0.22, 0.40), vec3(1.0, 0.42, 0.56), uDark);
    vec3 amber = mix(vec3(0.98, 0.53, 0.10), vec3(1.0, 0.74, 0.36), uDark);
    vec3 col = vMix < 0.5 ? mix(violet, coral, vMix * 2.0) : mix(coral, amber, vMix * 2.0 - 1.0);
    gl_FragColor = vec4(col * a, a * (1.0 - uDark * 0.75)); // glows on dark, solid on light
  }
`

export async function startGalaxy(canvas, root, cancelled) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  const photo = await new THREE.TextureLoader().loadAsync('/sweta-portrait.webp')
  if (cancelled()) {
    photo.dispose()
    renderer.dispose()
    return
  }
  photo.colorSpace = THREE.SRGBColorSpace
  photo.anisotropy = 8

  const scene = new THREE.Scene()
  const FOV = 35
  const DIST = 12
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 60)
  const viewH = 2 * DIST * Math.tan((FOV * Math.PI) / 360)

  // Particles
  const count = innerWidth < 900 ? 5200 : 12000
  const geometry = new THREE.BufferGeometry()
  SHAPES.forEach((shape, i) => {
    const a = new Float32Array(count * 3)
    for (let n = 0; n < count; n++) a.set(shape(n), n * 3)
    geometry.setAttribute(i ? `s${i}` : 'position', new THREE.BufferAttribute(a, 3))
  })
  geometry.setAttribute('slot', new THREE.BufferAttribute(Float32Array.from({ length: count }, (_, n) => n % GLYPHS.length), 1))
  const seeds = new Float32Array(count * 4)
  for (let n = 0; n < seeds.length; n++) seeds[n] = rnd()
  geometry.setAttribute('seed', new THREE.BufferAttribute(seeds, 4))
  const v3s = (length = STOPS) => Array.from({ length }, () => new THREE.Vector3())
  const u = {
    uAt: { value: 0 }, uTime: { value: 0 }, uSize: { value: 10 }, uIntro: { value: 0 }, uDark: { value: 0 }, uTextEdge: { value: -2 },
    uCentre: { value: v3s() }, uTurn: { value: v3s() }, uScale: { value: new Array(STOPS).fill(1) },
    uMouse: { value: new THREE.Vector3() }, uSlot: { value: v3s(GLYPHS.length) }, uMouseOn: { value: 0 }, uFace: { value: new THREE.Vector4(0, 0, 1, 1) }
  }
  const dust = new THREE.ShaderMaterial({
    uniforms: u, vertexShader, fragmentShader, transparent: true, depthWrite: false,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor
  })
  const points = new THREE.Points(geometry, dust)
  points.frustumCulled = false
  points.renderOrder = 3
  scene.add(points)

  // Portrait: a flat, unwarped plane, so the photo is never distorted.
  // Picture is 848 x 1080 px; its circle is centred at (424, 655) with radius 418.
  const portrait = new THREE.Group()
  const px = 1 / 418
  const discGeo = new THREE.CircleGeometry(1.0, 96)
  const discMat = new THREE.ShaderMaterial({
    transparent: true,
    uniforms: { uFade: { value: 1 } },
    vertexShader: 'varying vec2 p; void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uFade; varying vec2 p; void main() {
      float t = clamp(0.5 + p.x * 0.42 - p.y * 0.18, 0.0, 1.0);
      vec3 c = t < 0.5 ? mix(vec3(0.46, 0.26, 0.97), vec3(0.95, 0.24, 0.40), t * 2.0) : mix(vec3(0.95, 0.24, 0.40), vec3(0.99, 0.60, 0.18), t * 2.0 - 1.0);
      gl_FragColor = vec4(c, uFade); }`
  })
  const disc = new THREE.Mesh(discGeo, discMat)
  disc.position.z = -0.12
  disc.renderOrder = 1
  const photoGeo = new THREE.PlaneGeometry(848 * px, 1080 * px)
  photoGeo.translate(0, (655 - 540) * px, 0)
  const photoMat = new THREE.MeshBasicMaterial({ map: photo, transparent: true, alphaTest: 0.02, toneMapped: false })
  const person = new THREE.Mesh(photoGeo, photoMat)
  person.renderOrder = 2
  portrait.add(disc, person)
  scene.add(portrait)

  const flood = root.querySelector('.flood')
  const panels = [...root.querySelectorAll('.panel')].slice(0, 3)
  const glyphs = [...root.querySelectorAll('.glyph')]
  const chips = [...root.querySelectorAll('.skills-grid li')].map((slot) => ({ slot, el: slot.firstElementChild, label: slot.querySelector('b'), width: slot.firstElementChild.offsetWidth }))
  // Deal the skills over three rings, mixing the groups so every ring is varied
  const RING = [8, 12, chips.length - 20]
  chips.forEach((c, n) => {
    const k = (n * 13) % chips.length // 13 is prime, so each place is used once
    c.ring = k < RING[0] ? 0 : k < RING[0] + RING[1] ? 1 : 2
    c.angle = ((k - [0, RING[0], RING[0] + RING[1]][c.ring]) / RING[c.ring]) * TAU + c.ring * 0.35
  })
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const pointer = { x: 0, y: 0, on: 0 }
  const look = { x: 0, y: 0 }
  let at = null
  let w = 1
  let h = 1
  let frame = 0
  let visible = true
  let last = performance.now()
  let clock = 0

  function resize() {
    w = canvas.clientWidth
    h = canvas.clientHeight
    if (!w || !h) return
    const ratio = Math.min(devicePixelRatio || 1, 1.75)
    renderer.setPixelRatio(ratio)
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.position.z = DIST
    camera.updateProjectionMatrix()
    u.uSize.value = ratio * clamp(h / 82, 7.5, 13)
    draw(0)
  }

  function moveChips(t, wide, rx, ry) {
    const show = clamp((at - 1.5) / 0.42)
    root.style.setProperty('--sorted', ease(clamp((at - 2.55) / 0.35)).toFixed(3))
    if (at >= LAST - 0.002) {
      if (!chips.settled) chips.forEach(({ el, label }) => ((el.style.transform = el.style.opacity = label.style.opacity = '')))
      chips.settled = true
      return
    }
    chips.settled = false
    const rects = chips.map(({ slot }) => slot.getBoundingClientRect())
    chips.forEach(({ el, label, ring, angle }, n) => {
      const a = angle + t * 0.09
      const f = [0.52, 0.76, 1][ring] * (0.25 + 0.75 * ease(show))
      const front = Math.sin(a) // 1 nearest, -1 farthest
      const home = rects[n]
      const k = ease(clamp((at - 2.12 - (n % 9) * 0.018) / 0.62))
      const size = wide ? 1.02 + front * 0.2 : 1 + front * 0.16
      // names appear on the near side of the orbit; centred on icon and name, phones show the icon alone
      const x = w / 2 + Math.cos(a) * rx * f - home.left - (wide ? chips[n].width / 2 : 15)
      const y = h / 2 + front * ry * f - home.top - home.height / 2
      el.style.transform = `translate3d(${(x * (1 - k)).toFixed(1)}px, ${(y * (1 - k)).toFixed(1)}px, 0) scale(${lerp(size, 1, k).toFixed(3)})`
      el.style.opacity = (ease(show) * lerp(0.82 + front * 0.18, 1, k)).toFixed(3)
      label.style.opacity = wide ? lerp(clamp((front - 0.02) * 4), 1, k).toFixed(3) : k.toFixed(3)
    })
  }

  function draw(dt) {
    const wide = w >= 900
    const W = viewH * (w / h)
    const target = clamp(-root.getBoundingClientRect().top / h, 0, LAST)
    at = at === null || reduced.matches ? target : at + (target - at) * (1 - Math.exp(-dt * 6))
    const settle = 1 - Math.exp(-dt * 5)
    look.x += (pointer.x - look.x) * settle
    look.y += (pointer.y - look.y) * settle
    const t = clock
    const intro = reduced.matches ? 1 : clamp(t / 1.8)
    const inn = 1 - Math.pow(1 - intro, 3)

    // Photo: right in the hero, glides left for about, then lifts away
    const gone = ease(clamp((at - 1.12) / 0.55))
    const short = clamp(h / 800, 0.7, 1) // smaller on short phones
    const size = (wide ? track([2.22, 2.0, 2.0], Math.min(at, 2)) * Math.min(1, W / 11) : track([1.36, 1.0, 1.0], Math.min(at, 2)) * short)
    const x = (wide ? track([0.235, -0.26, -0.26], Math.min(at, 2)) * W : 0)
    const y = wide ? track([-0.72, -0.45, -0.45], Math.min(at, 2)) : 3.08 - 1.46 * size
    portrait.position.set(x, y + gone * 5.5 - (1 - inn) * 0.9, 0)
    portrait.scale.setScalar(size * (0.82 + inn * 0.18) * (1 - gone * 0.25))
    portrait.rotation.set(-look.y * 0.045, look.x * 0.09 + Math.sin(clamp(at) * Math.PI) * -0.22, 0)
    portrait.visible = gone < 1
    const f = portrait.scale.x
    if (portrait.visible) u.uFace.value.set(portrait.position.x, portrait.position.y + 0.5 * f, 0.62 * f, 0.98 * f)
    else u.uFace.value.set(99, 99, 1, 1)
    person.position.z = 0.02
    photoMat.opacity = inn
    discMat.uniforms.uFade.value = inn

    // Particle shapes
    const c = u.uCentre.value
    const r = u.uTurn.value
    const s = u.uScale.value
    c[0].set(wide ? W * 0.235 : 0, wide ? -0.95 : 3.08 - 2.0 * short, 0)
    r[0].set(0.34 + look.y * 0.06, look.x * 0.08, -0.2)
    s[0] = wide ? Math.min(1, W / 11.5) : 0.58 * short
    c[1].set(wide ? -W * 0.26 : 0, wide ? -0.45 : 3.08 - 1.46 * short, 0)
    r[1].set(0.42 + look.y * 0.08, 0, 0.2)
    s[1] = wide ? 0.95 * Math.min(1, W / 11) : 0.5 * short
    // Skill galaxy: the disc is tilted so it matches the ellipses the icons travel on
    const rx = wide ? Math.min(w * 0.43, 700) : w * 0.42
    const ry = wide ? Math.min(h * 0.37, rx * 0.56) : Math.min(h * 0.33, rx * 1.9)
    c[2].set(0, 0, -0.6)
    r[2].set(Math.asin(clamp(ry / rx, 0, 0.96)) + look.y * 0.05, 0, 0)
    s[2] = (((rx / w) * W) / 5.9) * (wide ? 1 : 1.3)
    r[3].set(0.4 + look.y * 0.1, look.x * 0.2, 0)
    glyphs.forEach((g, i) => {
      const b = g.getBoundingClientRect()
      u.uSlot.value[i].set(((b.left + b.width / 2) / w - 0.5) * W, (0.5 - (b.top + b.height / 2) / h) * viewH, ((b.height / h) * viewH) / 4.2)
    })
    moveChips(t, wide, rx, ry)
    u.uAt.value = at
    u.uTime.value = t
    u.uIntro.value = inn
    u.uDark.value = ease(clamp((at - 1.35) / 0.4))
    u.uTextEdge.value = wide ? -0.02 : -2
    u.uMouse.value.set((pointer.x * W) / 2, (-pointer.y * viewH) / 2, 0)
    u.uMouseOn.value += (pointer.on - u.uMouseOn.value) * settle

    // Night falls outward from where she stood
    const full = Math.hypot(w, h)
    const grow = full * ease(clamp((at - 1.2) / 0.55)) ** 1.6
    flood.style.transform = `translate(${((x / W) * w).toFixed(1)}px, ${((-y / viewH) * h).toFixed(1)}px) scale(${(grow / (Math.max(innerWidth, innerHeight) * 1.4)).toFixed(4)})`
    panels.forEach((p, i) => {
      p.style.opacity = clamp(1 - (Math.abs(at - i) - 0.2) * 3.4).toFixed(3)
    })
    const tone = at < 1.3 && visible ? 'light' : 'dark'
    if (document.documentElement.dataset.story !== tone) document.documentElement.dataset.story = tone

    renderer.render(scene, camera)
  }

  function loop(now) {
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    if (!reduced.matches) clock += dt
    draw(dt)
    frame = visible ? requestAnimationFrame(loop) : 0
  }
  const move = (e) => {
    pointer.x = (e.clientX / innerWidth) * 2 - 1
    pointer.y = (e.clientY / innerHeight) * 2 - 1
    pointer.on = reduced.matches ? 0 : 1
  }
  const leave = () => {
    pointer.on = 0
  }

  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    if (!visible) {
      // jumped past the story: settle everything now, since the loop is about to stop
      at = null
      draw(0)
      document.documentElement.dataset.story = 'dark'
    }
    if (visible && !frame) {
      last = performance.now()
      frame = requestAnimationFrame(loop)
    }
  })
  io.observe(root)
  addEventListener('pointermove', move, { passive: true })
  addEventListener('pointerup', leave, { passive: true })
  document.documentElement.addEventListener('pointerleave', leave)
  root.classList.add('live')

  return () => {
    visible = false
    cancelAnimationFrame(frame)
    ro.disconnect()
    io.disconnect()
    removeEventListener('pointermove', move)
    removeEventListener('pointerup', leave)
    document.documentElement.removeEventListener('pointerleave', leave)
    delete document.documentElement.dataset.story
    root.classList.remove('live')
    root.style.removeProperty('--sorted')
    chips.forEach(({ el, label }) => ((el.style.transform = el.style.opacity = label.style.opacity = '')))
    ;[geometry, dust, discGeo, discMat, photoGeo, photoMat, photo, renderer].forEach((d) => d.dispose())
  }
}

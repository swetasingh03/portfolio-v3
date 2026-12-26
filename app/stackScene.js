import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { makeAvatar } from './avatar'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const W = 4.2
const D = 3
const T = 0.2 // plate thickness
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (v) => v * v * (3 - 2 * v)

const lerp = (a, b, k) => a + (b - a) * k
const track = (keys, at) => {
  const i = Math.min(keys.length - 2, Math.floor(at))
  return lerp(keys[i], keys[i + 1], ease(clamp(at - i)))
}

// Scroll stops: 0 hero, 1 about, then interface, application, data, integrations.
export async function startStack(canvas, root, cancelled) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap

  const avatar = await makeAvatar(renderer)
  if (cancelled()) {
    avatar.dispose()
    renderer.dispose()
    return
  }

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04)
  scene.environment = env.texture
  scene.environmentIntensity = 0.55

  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60)
  const key = new THREE.DirectionalLight('#fff1e8', 2.6)
  key.position.set(-4, 9, 5)
  key.castShadow = true
  key.shadow.mapSize.set(2048, 2048)
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 8, bottom: -7, near: 0.5, far: 26 })
  key.shadow.bias = -0.0006
  key.shadow.normalBias = 0.045
  const rim = new THREE.DirectionalLight('#a9d4ff', 2)
  rim.position.set(6, 2, -5)
  scene.add(key, rim)

  const disposables = []
  const mat = (color, o = {}) => {
    const m = new THREE.MeshPhysicalMaterial({ color, roughness: 0.32, metalness: 0.05, clearcoat: 0.6, clearcoatRoughness: 0.25, ...o })
    disposables.push(m)
    return m
  }
  const ice = mat('#cfe1ec')
  const paper = mat('#f3f7f9')
  const wine = mat('#7d1b3d', { metalness: 0.25 })
  const deep = mat('#4a0f27', { metalness: 0.45, roughness: 0.28 })
  const steel = mat('#8fb3c8', { metalness: 0.5, roughness: 0.25 })
  const apricot = mat('#ff9468')
  const glow = mat('#ffc2a3', { emissive: '#ff8a5c', emissiveIntensity: 2.2 })

  const mesh = (geo, m, x, y, z, parent) => {
    disposables.push(geo)
    const o = new THREE.Mesh(geo, m)
    o.position.set(x, y, z)
    o.castShadow = o.receiveShadow = true
    parent.add(o)
    return o
  }
  // y is the height of the block's base above the plate surface
  const block = (parent, m, x, z, w, h, d, y = 0, r = 0.05) =>
    mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m, x, T / 2 + y + h / 2, z, parent)
  const plate = (m) => {
    const g = new THREE.Group()
    mesh(new RoundedBoxGeometry(W, T, D, 5, 0.09), m, 0, 0, 0, g)
    return g
  }

  const stack = new THREE.Group()
  scene.add(stack)

  // Interface: a dashboard in relief
  const ui = plate(paper)
  block(ui, wine, -1.62, 0, 0.62, 0.09, 2.6)
  for (let i = 0; i < 5; i++) block(ui, i === 1 ? apricot : ice, -1.62, -0.95 + i * 0.36, 0.38, 0.04, 0.12, 0.09, 0.02)
  block(ui, ice, 0.43, -1.13, 3, 0.06, 0.3)
  block(ui, apricot, 1.6, -1.13, 0.42, 0.06, 0.15, 0.06, 0.03)
  block(ui, ice, -0.12, 0.28, 1.9, 0.05, 2)
  const shade = mesh(new THREE.CircleGeometry(0.95, 48), new THREE.MeshBasicMaterial({ color: '#260511', transparent: true, opacity: 0.16, depthWrite: false }), -0.2, T / 2 + 0.056, 0.72, ui)
  shade.rotation.x = -Math.PI / 2
  shade.scale.y = 0.42
  shade.castShadow = shade.receiveShadow = false
  avatar.group.position.set(-0.2, T / 2 + 0.05, 0.62)
  ui.add(avatar.group)
  const bars = []
  for (let i = 0; i < 7; i++) {
    const b = block(ui, i === 5 ? apricot : wine, -0.84 + i * 0.24, -0.4, 0.14, 1, 0.4, 0.05, 0.03)
    b.position.y = 0
    bars.push(b)
  }
  block(ui, steel, 1.43, -0.32, 0.96, 0.1, 0.8)
  block(ui, ice, 1.43, 0.42, 0.96, 0.06, 0.5)
  block(ui, ice, 1.43, 1.02, 0.96, 0.06, 0.5)
  const ring = mesh(new THREE.TorusGeometry(0.22, 0.055, 14, 48, Math.PI * 1.5), apricot, 1.43, T / 2 + 0.16, -0.32, ui)
  ring.rotation.x = -Math.PI / 2

  // Application: a board routing requests
  const api = plate(deep)
  block(api, steel, 0, 0, 1.05, 0.2, 1.05)
  block(api, ice, 0, 0, 0.66, 0.05, 0.66, 0.2)
  const routes = [
    [[-0.5, -0.3], [-1.1, -0.3], [-1.1, -0.95], [-1.6, -0.95]],
    [[-0.5, 0.3], [-1.6, 0.3]],
    [[0.5, -0.3], [1.6, -0.3]],
    [[0.5, 0.3], [1.05, 0.3], [1.05, 1], [1.6, 1]],
    [[-0.2, 0.5], [-0.2, 1.05], [-1, 1.05]],
    [[0.2, -0.5], [0.2, -1.05], [0.95, -1.05]]
  ]
  const beads = []
  for (const [n, r] of routes.entries()) {
    for (let i = 1; i < r.length; i++) {
      const [ax, az] = r[i - 1]
      const [bx, bz] = r[i]
      block(api, steel, (ax + bx) / 2, (az + bz) / 2, Math.abs(ax - bx) + 0.05, 0.03, Math.abs(az - bz) + 0.05, 0, 0.015)
    }
    const [ex, ez] = r.at(-1)
    block(api, n % 2 ? wine : ice, ex, ez, 0.44, 0.17, 0.44)
    const bead = mesh(new THREE.SphereGeometry(0.06, 16, 12), glow, 0, T / 2 + 0.07, 0, api)
    bead.castShadow = false
    const lengths = r.slice(1).map((p, i) => Math.hypot(p[0] - r[i][0], p[1] - r[i][1]))
    beads.push({ bead, r, lengths, total: lengths.reduce((a, b) => a + b, 0), phase: n * 0.37 })
  }

  // Data: rows of drums
  const data = plate(steel)
  const drum = new THREE.CylinderGeometry(0.29, 0.29, 0.12, 40)
  const band = new THREE.CylinderGeometry(0.26, 0.26, 0.04, 40)
  const heights = [2, 3, 1, 2, 3, 1, 2, 3, 2, 1, 3, 2]
  heights.forEach((h, n) => {
    const x = -1.5 + (n % 4)
    const z = -0.9 + Math.floor(n / 4) * 0.9
    for (let i = 0; i < h; i++) {
      mesh(drum, n === 6 ? apricot : n % 3 === 1 ? wine : paper, x, T / 2 + 0.06 + i * 0.16, z, data)
      if (i < h - 1) mesh(band, deep, x, T / 2 + 0.14 + i * 0.16, z, data)
    }
  })

  // Integrations: modules that plug in
  const plug = plate(wine)
  const modules = []
  for (let i = 0; i < 8; i++) {
    const x = -1.44 + (i % 4) * 0.96
    const z = i < 4 ? -0.66 : 0.66
    block(plug, deep, x, z, 0.78, 0.05, 0.94, 0, 0.03)
    const g = new THREE.Group()
    g.position.set(x, 0, z)
    plug.add(g)
    block(g, [paper, steel, apricot, ice][(i * 3 + (i > 3 ? 1 : 0)) % 4], 0, 0, 0.62, 0.26, 0.78, 0.1, 0.07)
    for (const px of [-0.16, 0.16]) block(g, steel, px, 0, 0.07, 0.14, 0.3, 0, 0.02)
    modules.push(g)
  }

  const plates = [ui, api, data, plug]
  stack.add(...plates)

  // One request, travelling from screen to services and back
  const wires = [[-1.95, 1.35], [1.95, -1.35], [1.95, 1.35], [-1.95, -1.35]].map(([x, z], i) => {
    const wire = mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 10), steel, x, 0, z, stack)
    const bead = mesh(new THREE.SphereGeometry(0.07, 16, 12), glow, x, 0, z, stack)
    bead.castShadow = false
    return { wire, bead, phase: i * 0.25 }
  })

  // Small objects that keep her company, one per layer of the stack
  const orbit = new THREE.Group()
  scene.add(orbit)
  const charms = []
  const charm = (angle, radius, y, size, build) => {
    const g = new THREE.Group()
    build(g)
    orbit.add(g)
    charms.push({ g, angle, radius, y, size })
  }
  const bar = (g, m, x, y, w, h, rot = 0, d = 0.16) => {
    const o = mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(w, h, d) * 0.45), m, x, y, 0, g)
    o.rotation.z = rot
    return o
  }
  charm(0.35, 2.05, 3.5, 0.95, (g) => {
    for (const s of [-1, 1]) {
      bar(g, wine, s * 0.42, 0.15, 0.13, 0.46, s * 0.75)
      bar(g, wine, s * 0.42, -0.15, 0.13, 0.46, s * -0.75)
    }
    bar(g, paper, 0, 0, 0.12, 0.72, -0.3)
  })
  charm(2.75, 2.0, 2.9, 0.9, (g) => {
    for (let i = 0; i < 3; i++) mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.19, 40), i === 1 ? steel : paper, 0, (i - 1) * 0.24, 0, g)
  })
  charm(3.6, 2.1, 1.35, 1, (g) => {
    bar(g, wine, 0, 0, 0.9, 0.58, 0, 0.07)
    bar(g, paper, 0, 0.11, 0.9, 0.1, 0, 0.085)
    bar(g, apricot, -0.27, -0.13, 0.18, 0.13, 0, 0.1)
  })
  charm(5.9, 2.15, 1.7, 1, (g) => {
    bar(g, paper, 0, 0, 0.95, 0.68, 0, 0.08)
    bar(g, wine, 0, 0.26, 0.95, 0.15, 0, 0.1)
    for (let i = 0; i < 3; i++) bar(g, i === 2 ? apricot : steel, -0.25 + i * 0.25, -0.14 + i * 0.03, 0.14, 0.22 + i * 0.06, 0, 0.13)
  })

  const floods = root.querySelectorAll('.flood')
  const panels = [...root.querySelectorAll('.panel')]
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const pointer = { x: 0, y: 0 }
  const look = { x: 0, y: 0 }
  let at = null
  let vh = 1
  let frame = 0
  let visible = true
  let last = performance.now()
  let clock = 0

  function resize() {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    vh = h
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, w < 900 ? 1.5 : 1.75))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    draw(0)
  }

  function draw(dt) {
    const w = canvas.clientWidth
    const wide = w >= 900
    const target = clamp(-root.getBoundingClientRect().top / vh, 0, 5)
    at = at === null || reduced.matches ? target : at + (target - at) * (1 - Math.exp(-dt * 7))
    look.x += (pointer.x - look.x) * (1 - Math.exp(-dt * 4))
    look.y += (pointer.y - look.y) * (1 - Math.exp(-dt * 4))
    const t = clock
    const intro = reduced.matches ? 1 : clamp(t / 1.5)

    // Stack: closed under her feet, then it opens layer by layer
    const open = ease(clamp((at - 1) / 0.9))
    const gap = 0.62 + open * (wide ? 1.1 : 0.85)
    const top = 1.5 * gap
    plates.forEach((p, i) => {
      const near = i ? ease(clamp(1 - Math.abs(at - 2 - i) * 1.25)) : 0
      const arrive = 1 - ease(clamp(intro * 1.7 - (3 - i) * 0.16))
      p.position.set(near * 0.25, (1.5 - i) * gap - arrive * 4, near * 1.05)
    })
    stack.rotation.y = track([-0.42, 0.34, -0.5, -0.38, -0.26, -0.14], at) + look.x * 0.1 + Math.sin(t * 0.35) * 0.03

    // Avatar: turns with the scroll, always mostly towards the reader
    const pop = clamp((intro - 0.45) / 0.55)
    avatar.group.scale.setScalar(Math.max(0.001, 1 + 2.4 * (pop - 1) ** 3 + 1.4 * (pop - 1) ** 2))
    avatar.group.rotation.y = -stack.rotation.y + track([-0.16, 0.2, -0.24, -0.2, 0, 0], at) + look.x * 0.14
    avatar.update(t, look, reduced.matches)

    // Camera
    const layerY = (i) => (1.5 - i) * gap
    const y = track([top + (wide ? 1.95 : 2.55), top + 2.95, top + (wide ? 1.45 : 2.0), layerY(1) + 0.1, layerY(2) + 0.1, layerY(3) + 0.2], at)
    const pitch = track([0.13, 0.05, 0.36, 0.46, 0.46, 0.46], at)
    const dist = track(wide ? [14.3, 9.2, 16.4, 13, 13, 13] : [19.5, 13.5, 25, 23, 23, 23], at)
    camera.position.set(0, y + Math.sin(pitch) * dist, Math.cos(pitch) * dist)
    camera.lookAt(0, y, 0)
    const shiftX = wide ? track([0.22, -0.23, 0.21, 0.21, 0.21, 0.21], at) : 0
    const shiftY = wide ? 0 : track([0.2, 0.2, 0.2, 0.19, 0.19, 0.19], at)
    camera.aspect = w / vh
    camera.setViewOffset(w, vh, -w * shiftX, vh * shiftY, w, vh)

    // Colour floods out from behind her
    const cx = shiftX * w
    const cy = -shiftY * vh
    const full = Math.max(w, vh) * 1.4
    const disc = lerp(0, Math.min(w * 0.2, vh * 0.37) * (wide ? 1 : 1.75), ease(clamp(intro * 1.8)))
    const r1 = lerp(disc, full, ease(clamp((at - 0.2) / 0.75)) ** 2)
    const r2 = full * ease(clamp((at - 1.3) / 0.6)) ** 2
    ;[r1, r2].forEach((r, i) => {
      floods[i].style.transform = `translate(${cx.toFixed(1)}px, ${cy.toFixed(1)}px) scale(${(r / (Math.max(innerWidth, innerHeight) * 1.4)).toFixed(4)})`
    })
    panels.forEach((p, i) => {
      p.style.opacity = i === 5 && at > 4.9 ? 1 : clamp(1 - (Math.abs(at - i) - 0.22) * 3.4).toFixed(3)
    })
    const tone = at < 1.6 && visible ? 'light' : 'dark'
    if (document.documentElement.dataset.story !== tone) document.documentElement.dataset.story = tone

    // Companions circle her, then drop into the stack as it opens
    const leave = ease(clamp((at - 1.15) / 0.6))
    const spread = track([1, 0.56, 0.4, 0.4, 0.4, 0.4], at)
    orbit.visible = leave < 1
    orbit.position.y = top
    charms.forEach(({ g, angle, radius, y: cyy, size }, i) => {
      const a = angle + stack.rotation.y * -0.5 + Math.sin(t * 0.3 + i) * 0.12 + at * 0.35
      g.position.set(Math.cos(a) * radius * spread * (wide ? 1 : 0.82), lerp(cyy, 0, leave) + Math.sin(t * 0.9 + i * 1.9) * 0.1, Math.sin(a) * radius * 0.5 * spread)
      g.rotation.set(0.12 + Math.sin(t * 0.6 + i) * 0.14 - look.y * 0.2, Math.sin(t * 0.45 + i * 2) * 0.4 + look.x * 0.4, Math.sin(t * 0.5 + i) * 0.08)
      g.scale.setScalar(Math.max(0.001, size * (1 - leave) * ease(clamp(intro * 2.4 - 1.2 - i * 0.06))))
    })

    bars.forEach((b, i) => {
      const h = 0.18 + (i / 6) * 0.3 + Math.sin(t * 1.1 + i * 0.9) * 0.07
      b.scale.y = h
      b.position.y = T / 2 + 0.05 + h / 2
    })
    ring.rotation.z = -t * 0.5
    for (const { bead, r, lengths, total, phase } of beads) {
      let d = (0.5 - 0.5 * Math.cos(t * 0.9 + phase * 6)) * total
      let i = 0
      while (i < lengths.length - 1 && d > lengths[i]) d -= lengths[i++]
      const k = clamp(d / lengths[i])
      bead.position.x = r[i][0] + (r[i + 1][0] - r[i][0]) * k
      bead.position.z = r[i][1] + (r[i + 1][1] - r[i][1]) * k
    }
    modules.forEach((g, i) => {
      g.position.y = Math.max(0, Math.sin(t * 0.8 + i * 1.7)) * 0.16
    })
    for (const { wire, bead, phase } of wires) {
      wire.scale.y = gap * 3
      bead.position.y = Math.cos(t * 0.8 + phase * Math.PI * 2) * gap * 1.5
    }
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
    if (e.pointerType !== 'mouse') return
    pointer.x = (e.clientX / innerWidth) * 2 - 1
    pointer.y = (e.clientY / innerHeight) * 2 - 1
  }

  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    if (!visible) document.documentElement.dataset.story = 'dark'
    if (visible && !frame) {
      last = performance.now()
      frame = requestAnimationFrame(loop)
    }
  })
  io.observe(root)
  addEventListener('pointermove', move, { passive: true })
  root.classList.add('live')

  return () => {
    visible = false
    cancelAnimationFrame(frame)
    ro.disconnect()
    io.disconnect()
    removeEventListener('pointermove', move)
    delete document.documentElement.dataset.story
    root.classList.remove('live')
    avatar.dispose()
    disposables.forEach((d) => d.dispose())
    env.dispose()
    pmrem.dispose()
    renderer.dispose()
  }
}

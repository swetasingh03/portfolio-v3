import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const W = 4.2
const D = 3
const T = 0.2 // plate thickness
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (v) => v * v * (3 - 2 * v)

// A full stack, built as one: interface, application, data, integrations.
export function startStack(canvas, root) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap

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
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 6, bottom: -6, near: 1, far: 22 })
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
  const bars = []
  for (let i = 0; i < 7; i++) {
    const b = block(ui, i === 5 ? apricot : wine, -0.84 + i * 0.24, 0.35, 0.14, 1, 0.5, 0.05, 0.03)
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
    const wide = w >= 900
    camera.position.set(0, 6.6, wide ? 12.6 : clamp(11.2 / (w / h), 15, 27))
    camera.position.y = camera.position.z * 0.52
    camera.lookAt(0, 0, 0)
    // Shift the model beside the text on wide screens, above it on phones
    camera.setViewOffset(w, h, wide ? -w * 0.21 : 0, wide ? 0 : h * 0.185, w, h)
    camera.updateProjectionMatrix()
    draw(0)
  }

  function draw(dt) {
    const target = clamp(-root.getBoundingClientRect().top / vh, 0, 4)
    at = at === null || reduced.matches ? target : at + (target - at) * (1 - Math.exp(-dt * 7))
    look.x += (pointer.x - look.x) * (1 - Math.exp(-dt * 4))
    look.y += (pointer.y - look.y) * (1 - Math.exp(-dt * 4))
    const t = clock

    const open = ease(clamp(at / 0.85))
    const gap = 0.74 + open * (camera.aspect < 1 ? 0.66 : 0.98)
    const focus = clamp(at - 1, 0, 3)
    const breathe = Math.sin(t * 0.9) * 0.035 * (1 - open)
    plates.forEach((p, i) => {
      const near = ease(clamp(1 - Math.abs(at - 1 - i) * 1.25))
      p.position.y = (1.5 - i) * (gap + breathe)
      p.position.z = near * 1.05
      p.position.x = near * 0.25
    })
    stack.position.y = -(1.5 - focus) * gap * open * 0.86 - (1 - open) * 0.1
    stack.rotation.y = -0.62 + at * 0.13 + look.x * 0.16 + Math.sin(t * 0.35) * 0.05
    stack.rotation.x = look.y * 0.07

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
    if (visible && !frame) {
      last = performance.now()
      frame = requestAnimationFrame(loop)
    }
  })
  io.observe(root)
  addEventListener('pointermove', move, { passive: true })
  canvas.classList.add('ready')

  return () => {
    visible = false
    cancelAnimationFrame(frame)
    ro.disconnect()
    io.disconnect()
    removeEventListener('pointermove', move)
    disposables.forEach((d) => d.dispose())
    env.dispose()
    pmrem.dispose()
    renderer.dispose()
  }
}

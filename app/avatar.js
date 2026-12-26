import * as THREE from 'three'

export const AVATAR_H = 4.2
const AVATAR_W = (AVATAR_H * 640) / 960

const load = (url) => new THREE.TextureLoader().loadAsync(url)

// The avatar picture, given real depth: a dense mesh pushed out by a depth map,
// with the head on its own pivot, breathing, swaying hair and blinking eyes.
export async function makeAvatar(renderer) {
  const [map, depth] = await Promise.all([load('/sweta-avatar.webp'), load('/sweta-avatar-depth.png')])
  map.colorSpace = THREE.SRGBColorSpace
  map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())

  const uniforms = {
    uDepth: { value: depth },
    uTime: { value: 0 },
    uHead: { value: new THREE.Vector3() }, // yaw, pitch, roll
    uBlink: { value: 0 }
  }
  const material = new THREE.MeshBasicMaterial({ map, transparent: true, alphaTest: 0.04, toneMapped: false })
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        uniform sampler2D uDepth; uniform float uTime; uniform vec3 uHead;`)
      .replace('#include <begin_vertex>', `
        vec3 transformed = position;
        transformed.z += texture2D(uDepth, uv).r * 0.72;
        float chest = smoothstep(0.38, 0.52, uv.y) * (1.0 - smoothstep(0.64, 0.74, uv.y));
        float upper = smoothstep(0.38, 0.62, uv.y);
        float breath = sin(uTime * 1.7);
        transformed.x *= 1.0 + chest * breath * 0.009;
        transformed.y += upper * breath * 0.014;
        float head = smoothstep(0.60, 0.74, uv.y);
        vec3 pivot = vec3(0.05, ${(0.68 * AVATAR_H).toFixed(3)}, 0.22);
        vec3 p = transformed - pivot;
        float cy = cos(uHead.x), sy = sin(uHead.x), cx = cos(uHead.y), sx = sin(uHead.y), cz = cos(uHead.z), sz = sin(uHead.z);
        p = vec3(p.x * cz - p.y * sz, p.x * sz + p.y * cz, p.z);
        p = vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);
        p = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);
        transformed = mix(transformed, p + pivot, head);
        float lock = (1.0 - smoothstep(0.0, 0.42, uv.x)) * smoothstep(0.50, 0.58, uv.y) * (1.0 - smoothstep(0.66, 0.82, uv.y));
        transformed.x += lock * sin(uTime * 1.1 + uv.y * 9.0) * 0.022;`)
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <map_pars_fragment>', `#include <map_pars_fragment>
        uniform float uBlink;
        // e: centre (px), radii (px). The lid takes its colour from the cheek just below.
        vec3 lid(vec3 base, vec2 px, vec4 e) {
          vec2 q = (px - e.xy) / e.zw;
          float inside = 1.0 - smoothstep(0.86, 1.0, length(q));
          float edge = mix(-1.15, 0.62, uBlink) + 0.22 * (1.0 - q.x * q.x) * uBlink;
          float cover = inside * (1.0 - smoothstep(edge - 0.08, edge + 0.08, q.y)) * step(0.02, uBlink);
          vec3 skin = texture2D(map, vec2(px.x, 960.0 - (e.y + e.w + 14.0)) / vec2(640.0, 960.0)).rgb * 0.97;
          float lash = inside * (1.0 - smoothstep(0.05, 0.17, abs(q.y - edge))) * step(0.02, uBlink);
          return mix(mix(base, skin, cover), vec3(0.035, 0.014, 0.012), lash);
        }`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        vec2 px = vec2(vMapUv.x * 640.0, (1.0 - vMapUv.y) * 960.0);
        diffuseColor.rgb = lid(diffuseColor.rgb, px, vec4(277.0, 174.5, 29.0, 18.0));
        diffuseColor.rgb = lid(diffuseColor.rgb, px, vec4(359.0, 167.5, 29.0, 18.0));`)
  }

  const geometry = new THREE.PlaneGeometry(AVATAR_W, AVATAR_H, 110, 165)
  geometry.translate(0, AVATAR_H / 2, 0)
  const mesh = new THREE.Mesh(geometry, material)
  mesh.castShadow = true
  mesh.frustumCulled = false
  const group = new THREE.Group()
  group.add(mesh)

  return {
    group,
    update(t, look, still) {
      uniforms.uTime.value = still ? 0 : t
      uniforms.uHead.value.set(look.x * 0.3 + Math.sin(t * 0.5) * 0.05, look.y * 0.14 + Math.sin(t * 0.7) * 0.015, Math.sin(t * 0.42) * 0.03 - look.x * 0.03)
      const c = t % 3.9
      uniforms.uBlink.value = still ? 0 : Math.max(0, 1 - Math.abs(c - 3.5) / 0.11)
    },
    dispose() {
      geometry.dispose()
      material.dispose()
      map.dispose()
      depth.dispose()
    }
  }
}

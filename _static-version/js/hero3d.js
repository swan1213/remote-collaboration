/* ==========================================================
   Lumivane — 3D hero (Three.js)
   Iridescent morphing orb + orbit rings + star particles
   ========================================================== */
(async () => {
let THREE;
try {
  THREE = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js');
} catch (err) {
  console.warn('Three.js failed to load, skipping 3D hero', err);
  return;
}

const canvas = document.getElementById('hero3d');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (err) {
  console.warn('WebGL unavailable, skipping 3D hero', err);
}

if (renderer) {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 9);

  /* ---------- Orb ---------- */
  const noiseGLSL = /* glsl */`
    // Simplex 3D noise — Ashima Arts / Stefan Gustavson (MIT)
    vec4 permute(vec4 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
    vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }
    float snoise(vec3 v){
      const vec2 C = vec2(1.0/6.0, 1.0/3.0);
      const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
      vec3 i  = floor(v + dot(v, C.yyy));
      vec3 x0 = v - i + dot(i, C.xxx);
      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min(g.xyz, l.zxy);
      vec3 i2 = max(g.xyz, l.zxy);
      vec3 x1 = x0 - i1 + C.xxx;
      vec3 x2 = x0 - i2 + 2.0 * C.xxx;
      vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
      i = mod(i, 289.0);
      vec4 p = permute(permute(permute(
                i.z + vec4(0.0, i1.z, i2.z, 1.0))
              + i.y + vec4(0.0, i1.y, i2.y, 1.0))
              + i.x + vec4(0.0, i1.x, i2.x, 1.0));
      float n_ = 1.0/7.0;
      vec3 ns = n_ * D.wyz - D.xzx;
      vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_);
      vec4 x = x_ * ns.x + ns.yyyy;
      vec4 y = y_ * ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);
      vec4 b0 = vec4(x.xy, y.xy);
      vec4 b1 = vec4(x.zw, y.zw);
      vec4 s0 = floor(b0) * 2.0 + 1.0;
      vec4 s1 = floor(b1) * 2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));
      vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
      vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
      vec3 p0 = vec3(a0.xy, h.x);
      vec3 p1 = vec3(a0.zw, h.y);
      vec3 p2 = vec3(a1.xy, h.z);
      vec3 p3 = vec3(a1.zw, h.w);
      vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
      p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
      vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
      m = m * m;
      return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
    }
  `;

  const orbUniforms = {
    uTime: { value: 0 },
    uHover: { value: 0 },
    uMouse: { value: new THREE.Vector2() },
  };

  const orbMat = new THREE.ShaderMaterial({
    uniforms: orbUniforms,
    vertexShader: /* glsl */`
      uniform float uTime;
      uniform float uHover;
      varying vec3 vNormal;
      varying vec3 vView;
      varying float vNoise;
      ${noiseGLSL}
      void main(){
        float t = uTime * 0.35;
        float n = snoise(normal * 1.4 + t) * 0.55 + snoise(normal * 3.2 - t * 1.3) * 0.18;
        n *= (0.75 + uHover * 0.5);
        vNoise = n;
        vec3 pos = position + normal * n * 0.55;
        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        vView = normalize(-mv.xyz);
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */`
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vView;
      varying float vNoise;
      vec3 palette(float t){
        // violet -> pink -> amber -> cyan iridescence
        vec3 a = vec3(0.55, 0.45, 0.65);
        vec3 b = vec3(0.45, 0.40, 0.35);
        vec3 c = vec3(1.0, 1.0, 1.0);
        vec3 d = vec3(0.70, 0.40, 0.15);
        return a + b * cos(6.28318 * (c * t + d));
      }
      void main(){
        float fres = pow(1.0 - max(dot(normalize(vNormal), normalize(vView)), 0.0), 2.2);
        vec3 col = palette(vNoise * 0.9 + fres * 0.6 + uTime * 0.04);
        col = mix(col * 0.55, vec3(1.0), fres * 0.55);
        col += vec3(1.0, 0.4, 0.75) * pow(fres, 4.0) * 0.8;
        gl_FragColor = vec4(col, 0.96);
      }
    `,
    transparent: true,
  });

  const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(1.75, 64), orbMat);
  const group = new THREE.Group();
  group.add(orb);
  scene.add(group);

  /* ---------- Orbit rings ---------- */
  const ringColors = [0xa78bfa, 0xff5fa2, 0x22d3ee];
  const rings = ringColors.map((c, i) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.6 + i * 0.55, 0.012 + i * 0.004, 16, 220),
      new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.55 - i * 0.1 })
    );
    ring.rotation.x = Math.PI / 2.4 + i * 0.35;
    ring.rotation.y = i * 0.6;
    // a small glowing "moon" travelling on each ring
    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(0.07 + i * 0.015, 16, 16),
      new THREE.MeshBasicMaterial({ color: c })
    );
    moon.userData = { r: 2.6 + i * 0.55, speed: 0.5 - i * 0.12, phase: i * 2 };
    ring.add(moon);
    group.add(ring);
    return ring;
  });

  /* ---------- Star particles ---------- */
  const COUNT = innerWidth < 700 ? 700 : 1600;
  const pos = new Float32Array(COUNT * 3);
  const col = new Float32Array(COUNT * 3);
  const sizes = new Float32Array(COUNT);
  const palette = [new THREE.Color('#a78bfa'), new THREE.Color('#ff5fa2'), new THREE.Color('#ffb547'), new THREE.Color('#22d3ee'), new THREE.Color('#ffffff')];
  for (let i = 0; i < COUNT; i++) {
    const r = 4 + Math.random() * 14;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.6;
    pos[i * 3 + 2] = r * Math.cos(ph) - 4;
    const c = palette[(Math.random() * palette.length) | 0];
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    sizes[i] = 0.5 + Math.random() * 1.8;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  pGeo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
  const pMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uDpr: { value: renderer.getPixelRatio() } },
    vertexShader: /* glsl */`
      uniform float uTime; uniform float uDpr;
      attribute float size; attribute vec3 color;
      varying vec3 vColor; varying float vTw;
      void main(){
        vColor = color;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vTw = 0.55 + 0.45 * sin(uTime * 2.0 + position.x * 3.1 + position.y * 1.7);
        gl_PointSize = size * uDpr * (26.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */`
      varying vec3 vColor; varying float vTw;
      void main(){
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        float core = smoothstep(0.5, 0.0, d);
        float rays = max(smoothstep(0.08, 0.0, abs(uv.x)) , smoothstep(0.08, 0.0, abs(uv.y))) * smoothstep(0.5, 0.1, d);
        float a = (core * core + rays * 0.6) * vTw;
        gl_FragColor = vec4(vColor, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const stars = new THREE.Points(pGeo, pMat);
  scene.add(stars);

  /* ---------- Layout ---------- */
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // keep the orb comfortably sized on narrow screens
    const s = w < 700 ? 0.72 : w < 1100 ? 0.88 : 1;
    group.scale.setScalar(s);
  };
  resize();
  addEventListener('resize', resize);

  /* ---------- Interaction ---------- */
  const mouse = new THREE.Vector2();
  const target = new THREE.Vector2();
  addEventListener('pointermove', e => {
    target.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  }, { passive: true });

  let hover = 0, hoverTarget = 0;
  const hero = canvas.parentElement;
  hero.addEventListener('pointerenter', () => (hoverTarget = 1));
  hero.addEventListener('pointerleave', () => (hoverTarget = 0));

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) loop(); }).observe(canvas);

  /* ---------- Loop ---------- */
  const clock = new THREE.Clock();
  let rafId = 0;
  function render() {
    const t = clock.getElapsedTime();
    mouse.lerp(target, 0.05);
    hover += (hoverTarget - hover) * 0.04;

    orbUniforms.uTime.value = t;
    orbUniforms.uHover.value = hover;
    pMat.uniforms.uTime.value = t;

    group.rotation.y = t * 0.12 + mouse.x * 0.5;
    group.rotation.x = mouse.y * 0.3;
    group.position.y = Math.sin(t * 0.8) * 0.12;

    rings.forEach((ring, i) => {
      ring.rotation.z = t * (0.15 + i * 0.07) * (i % 2 ? -1 : 1);
      const moon = ring.children[0];
      const { r, speed, phase } = moon.userData;
      const a = t * speed + phase;
      moon.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
    });

    stars.rotation.y = t * 0.02 + mouse.x * 0.08;
    stars.rotation.x = mouse.y * 0.05;

    // fade + sink as the user scrolls past the hero
    const sc = Math.min(1, scrollY / innerHeight);
    canvas.style.opacity = String(1 - sc * 0.9);
    camera.position.z = 9 + sc * 3;

    renderer.render(scene, camera);
  }
  function loop() {
    cancelAnimationFrame(rafId);
    if (!visible) return;
    render();
    if (!reduceMotion) rafId = requestAnimationFrame(loop);
  }
  loop();
}
})();

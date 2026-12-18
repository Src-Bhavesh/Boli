import * as T from 'three'
const host = document.getElementById('actor'),
  stage = host.closest('.stage')
function build() {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
  const canvas = renderer.domElement
  renderer.setPixelRatio(Math.min(1.6, devicePixelRatio))
  const world = new T.Scene(),
    cam = new T.PerspectiveCamera(27, 1, 0.1, 45)
  const group = (parent, x = 0, y = 0, z = 0) => {
    const o = new T.Group()
    parent.add(o)
    o.position.set(x, y, z)
    return o
  }
  const ears = []
  const body = group(world),
    head = group(body, 0, 0.79, 0)
  const sphere = new T.SphereGeometry(1, 32, 22)
  const dark = 0x4b2438,
    orange = 0xff7024,
    cream = 0xfff2d6,
    purple = 0x6343ec,
    ink = 0x281c49
  function mesh(parent, g, c, x, y, z) {
    const m = new T.Mesh(
      g,
      typeof c === 'number' ? new T.MeshStandardMaterial({ color: c, roughness: 0.73 }) : c,
    )
    parent.add(m)
    m.position.set(x, y, z)
    return m
  }
  function ball(p, c, x, y, z, w, h, d, angle = 0) {
    const m = mesh(p, sphere, c, x, y, z)
    m.scale.set(w, h, d)
    m.rotation.z = angle
    return m
  }
  function cord(p, c, r, pts) {
    return mesh(
      p,
      new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((q) => new T.Vector3(...q))), 32, r, 12, false),
      c,
      0,
      0,
      0,
    )
  }
  const shine = new T.MeshBasicMaterial({ color: 0xffffff })
  const glossy = new T.MeshStandardMaterial({ color: 0x28152a, roughness: 0.3 })
  // All markings sit on a continuous sculpted surface. Small groomed strands
  // follow its normals so the outline stays soft as the head rotates.
  let seed = 123987
  const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  function paint(size, draw) {
    const c = document.createElement('canvas')
    c.width = c.height = size
    const ctx = c.getContext('2d')
    ctx.scale(size, size)
    draw(ctx)
    const map = new T.CanvasTexture(c)
    map.colorSpace = T.SRGBColorSpace
    return map
  }
  const field = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a)))
  function fur(parent, shape, color, count, length) {
    const geometry = new T.SphereGeometry(1, count > 8000 ? 112 : 36, count > 8000 ? 76 : 26)
    const pos = geometry.attributes.position
    const colors = []
    for (let i = 0; i < pos.count; i++) {
      const xyz = shape(pos.getX(i), pos.getY(i), pos.getZ(i))
      pos.setXYZ(i, ...xyz)
      colors.push(...color(...xyz).toArray())
    }
    geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    geometry.computeVertexNormals()
    const wool = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.99 })
    const surface = mesh(parent, geometry, wool, 0, 0, 0)
    const vertices = [],
      normals = [],
      tints = []
    const norm = geometry.attributes.normal
    const index = geometry.index
    for (let i = 0; i < count; i++) {
      const f = Math.floor((random() * index.count) / 3) * 3
      const a = index.getX(f),
        b = index.getX(f + 1),
        c = index.getX(f + 2)
      const s = Math.sqrt(random()),
        t = random()
      const mix = (attr) =>
        new T.Vector3()
          .fromBufferAttribute(attr, a)
          .multiplyScalar(1 - s)
          .addScaledVector(new T.Vector3().fromBufferAttribute(attr, b), s * (1 - t))
          .addScaledVector(new T.Vector3().fromBufferAttribute(attr, c), s * t)
      const v = mix(pos),
        n = mix(norm).normalize()
      const dir = new T.Vector3(v.x * 0.58 + random() * 0.24 - 0.12, -0.42 + random() * 0.28, -0.32)
        .projectOnPlane(n)
        .normalize()
      if (v.z < -0.18) continue
      const side = new T.Vector3().crossVectors(dir, n).multiplyScalar(0.003 + random() * 0.006)
      const tip = v
        .clone()
        .addScaledVector(n, length * (0.22 + random() * 0.61))
        .addScaledVector(dir, length * (0.5 + random() * 0.71))
      const col = color(v.x, v.y, v.z).multiplyScalar(0.83 + random() * 0.27)
      vertices.push(...v.clone().sub(side).toArray(), ...v.clone().add(side).toArray(), ...tip.toArray())
      normals.push(...n.toArray(), ...n.toArray(), ...n.toArray())
      tints.push(...col.toArray(), ...col.toArray(), ...col.multiplyScalar(1.19).toArray())
    }
    const hairs = new T.BufferGeometry()
    for (const [k, v] of Object.entries({ position: vertices, normal: normals, color: tints }))
      hairs.setAttribute(k, new T.Float32BufferAttribute(v, 3))
    mesh(
      surface,
      hairs,
      new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 1 }),
      0,
      0,
      0,
    )
    return surface
  }
  const ivory = new T.Color(0xfff3da),
    cinnamon = new T.Color(0x8f2d18)
  const face = fur(
    head,
    (x, y, z) => {
      const h = y * 1.235
      const w = x * (1.5 - 0.145 * y + 0.058 * Math.exp(-((y + 0.29) ** 2) / 0.06))
      const snout = 0.178 * Math.exp(-((w / 0.51) ** 2 + ((h + 0.38) / 0.34) ** 2))
      return [w, h, z * (1.08 + snout)]
    },
    (x, y, z) => {
      const a = Math.abs(x),
        front = field(z, 0, 0.4)
      const creamLine =
        -0.16 + 0.22 * Math.exp(-(((a - 1.18) / 0.43) ** 2)) + 0.13 * Math.exp(-((a / 0.4) ** 2))
      const mask = ((a - 0.689 + 0.036 * y) / 0.468) ** 2 + ((y + 0.088) / 0.614) ** 2
      const brow = ((a - 0.67) / 0.29) ** 2 + ((y - 0.526 + 0.124 * (a - 0.67)) / 0.126) ** 2
      const tint = new T.Color(0xe54811).lerp(new T.Color(0xff982e), field(y, -0.44, 1.2))
      tint.lerp(ivory, field(y, creamLine + 0.04, creamLine - 0.046) * front)
      tint.lerp(cinnamon, field(mask, 1.13, 0.85) * front)
      tint.lerp(ivory, field(brow, 1.2, 0.73) * front)
      tint.lerp(
        new T.Color(0xff6f57),
        0.92 * Math.exp(-(((a - 1.122) / 0.221) ** 2 + ((y + 0.393) / 0.126) ** 2)) * front,
      )
      return tint.multiplyScalar(0.85 + 0.15 * field(y, -0.85, 0.12))
    },
    48000,
    0.036,
  )
  const eyeMap = paint(512, (c) => {
    const g = c.createLinearGradient(0, 0, 0, 1)
    g.addColorStop(0, '#10091d')
    g.addColorStop(0.44, '#311328')
    g.addColorStop(0.78, '#934021')
    g.addColorStop(1, '#ffc16a')
    c.fillStyle = g
    c.fillRect(0, 0, 1, 1)
    function dot(x, y, r, col) {
      c.beginPath()
      c.arc(x, y, r, 0, Math.PI * 2)
      c.fillStyle = col
      c.fill()
    }
    dot(0.5, 0.435, 0.391, '#201228')
    const glint = c.createLinearGradient(0, 0, 0, 0.56)
    glint.addColorStop(0, '#a990bf99')
    glint.addColorStop(1, '#65598100')
    dot(0.49, 0.39, 0.365, glint)
    dot(0.315, 0.257, 0.118, '#fffefa')
    dot(0.749, 0.604, 0.055, '#fff')
    dot(0.245, 0.748, 0.021, '#ffd2ab')
    dot(0.29, 0.792, 0.013, '#ffd2ab')
    c.lineCap = 'round'
    c.lineWidth = 0.026
    c.strokeStyle = '#ffc278'
    c.beginPath()
    c.arc(0.5, 0.52, 0.364, 0.36 * Math.PI, 0.63 * Math.PI)
    c.stroke()
  })
  // Three swept tufts sit just inside the headphone band.
  for (const [x, y, r, a] of [
    [0.16, 1.184, 0.225, -0.71],
    [-0.118, 1.198, 0.245, -0.49],
    [-0.326, 1.096, 0.168, 0.29],
  ]) {
    const tuft = group(head, x, y, 0.287)
    tuft.rotation.z = a
    fur(
      tuft,
      (u, v, w) => [u * 0.122 * (1 - 0.69 * v), v * r, w * 0.134],
      (u, v, w) => new T.Color(0xff8426).lerp(new T.Color(0xffaa43), field(v, 0, r)),
      750,
      0.023,
    )
  }
  const eyes = [],
    arms = [],
    paws = []
  for (const s of [-1, 1]) {
    const ear = group(head, 1.044 * s, 1.004, -0.14)
    ears.push(ear)
    const earShape = (x, y, z) => [x * 0.474 * (1 - y * 0.47), y * 0.683, z * 0.32]
    fur(
      ear,
      earShape,
      (x, y, z) => {
        const r = (x / (0.325 - 0.19 * y)) ** 2 + ((y - 0.033) / 0.49) ** 2
        return new T.Color(0xf97725)
          .lerp(ivory, field(y, -0.12, 0.44))
          .lerp(
            new T.Color(0x963734).lerp(new T.Color(0xff9675), field(y, 0.44, -0.12)),
            field(r, 1.15, 0.91) * field(z, 0, 0.15),
          )
      },
      4300,
      0.041,
    )
    const eye = group(head, s * 0.622, -0.094, 1.049)
    eyes.push(eye)
    eye.rotation.y = s * 0.225
    ball(eye, 0x471827, 0, 0.025, -0.017, 0.374, 0.405, 0.139)
    ball(eye, 0xfff8eb, 0, -0.011, 0, 0.371, 0.384, 0.142)
    const iris = new T.SphereGeometry(1, 40, 32)
    const ip = iris.attributes.position
    for (let i = 0; i < ip.count; i++)
      iris.attributes.uv.setXY(i, 0.5 + 0.5 * ip.getX(i), 0.5 + 0.5 * ip.getY(i))
    mesh(
      eye,
      iris,
      new T.MeshStandardMaterial({ map: eyeMap, roughness: 0.43 }),
      -0.029 * s,
      -0.008,
      0.092,
    ).scale.set(0.313, 0.346, 0.121)
    for (let i = 0; i < 3; i++) {
      const x = 1.035 + i * 0.075,
        y = -0.409 - 0.045 * (i % 2)
      const z = 1.08 * Math.sqrt(1 - (x / 1.59) ** 2 - (y / 1.235) ** 2)
      ball(head, 0xffdcc4, x * s, y, z + 0.007, 0.022, 0.021, 0.023)
    }
    ball(head, ink, 1.506 * s, -0.053, -0.027, 0.191, 0.52, 0.482)
    ball(head, 0x422e92, 1.61 * s, -0.05, 0, 0.167, 0.462, 0.43)
    ball(head, 0x9167ff, 1.69 * s, -0.047, 0.005, 0.128, 0.419, 0.384)
    ball(head, 0xffb55d, 1.79 * s, -0.048, 0, 0.058, 0.232, 0.211)
    const foot = group(body, s * 0.405, -1.944, 0.206)
    fur(
      foot,
      (x, y, z) => [x * 0.359, y * 0.31, z * 0.465],
      (x, y, z) => new T.Color(0x38192b).lerp(new T.Color(0x643041), field(z, 0, 0.43)),
      3100,
      0.028,
    )
    const arm = group(body, 0.685 * s, -0.8, 0.085)
    arms.push(arm)
    const paw = group(arm)
    paws.push(paw)
    fur(
      paw,
      (x, y, z) => [x * (0.268 - 0.033 * y), 0.59 * y - 0.461, 0.27 * z],
      (x, y, z) => new T.Color(0x3b2031).lerp(new T.Color(0x74302c), field(y, -0.9, -0.16)),
      4200,
      0.029,
    )
    ball(paw, 0xff917b, 0, -0.704, 0.258, 0.113, 0.092, 0.036)
    for (let i = -1; i <= 1; i++)
      ball(paw, 0xffb498, i * 0.119, -0.864 + 0.05 * Math.abs(i), 0.197, 0.045, 0.053, 0.042)
  }
  cord(head, ink, 0.09, [
    [-1.61, 0.06, 0],
    [-1.35, 0.95, 0],
    [-0.72, 1.36, 0],
    [0, 1.46, 0],
    [0.72, 1.36, 0],
    [1.35, 0.95, 0],
    [1.61, 0.06, 0],
  ])
  cord(head, purple, 0.064, [
    [-1.62, 0.06, 0],
    [-1.39, 0.99, 0],
    [-0.73, 1.41, 0],
    [0, 1.5, 0],
    [0.73, 1.41, 0],
    [1.39, 0.99, 0],
    [1.62, 0.06, 0],
  ])
  const nose = ball(head, glossy, 0, -0.233, 1.224, 0.151, 0.104, 0.078)
  ball(head, 0x986270, -0.033, -0.197, 1.295, 0.043, 0.015, 0.008)
  const mouth = group(head, 0, -0.399, 1.24)
  const smileShape = new T.Shape()
  smileShape.moveTo(-0.234, 0.022)
  smileShape.bezierCurveTo(-0.176, -0.014, 0.109, -0.037, 0.234, 0.022)
  smileShape.bezierCurveTo(0.166, -0.357, -0.162, -0.357, -0.234, 0.022)
  mesh(mouth, new T.ShapeGeometry(smileShape), 0x451024, 0, 0, 0)
  const tongue = new T.Shape()
  tongue.moveTo(-0.145, -0.165)
  tongue.bezierCurveTo(-0.087, -0.108, 0.104, -0.11, 0.145, -0.165)
  tongue.bezierCurveTo(0.045, -0.282, -0.059, -0.282, -0.145, -0.165)
  mesh(mouth, new T.ShapeGeometry(tongue), 0xff647a, 0, 0, 0.006)
  cord(head, ink, 0.036, [
    [1.61, -0.164, 0.24],
    [1.49, -0.54, 0.53],
    [1.212, -0.72, 0.844],
    [0.829, -0.708, 1.044],
  ])
  ball(head, ink, 0.731, -0.701, 1.057, 0.175, 0.1, 0.103, 0.082)
  ball(head, 0xffb964, 0.667, -0.702, 1.15, 0.028, 0.028, 0.014)
  fur(
    body,
    (x, y, z) => [x * (0.866 - 0.105 * y), y * 0.918 - 1.111, z * 0.714],
    (x, y, z) => {
      const r = (x / 0.594) ** 2 + ((y + 1.11) / 0.749) ** 2
      return new T.Color(0x632635)
        .lerp(new T.Color(orange), field(z, 0.033, 0.5))
        .lerp(ivory, field(r, 1.1, 0.86) * field(z, 0.12, 0.26))
        .multiplyScalar(0.61 + 0.39 * field(y, -0.654, -1.21))
    },
    13500,
    0.041,
  )
  const knit = paint(512, (c) => {
    c.fillStyle = '#6641d8'
    c.fillRect(0, 0, 1, 1)
    c.lineWidth = 0.008
    c.lineCap = 'round'
    for (let i = 0; i < 48; i++)
      for (let j = 0; j < 32; j++) {
        const x = i / 48,
          y = j / 32
        c.beginPath()
        c.moveTo(x, y)
        c.lineTo(x + 0.008, y + 0.02)
        c.lineTo(x + 0.016, y)
        c.strokeStyle = 'rgba(196,163,255,.42)'
        c.stroke()
      }
  })
  const fabric = new T.MeshStandardMaterial({
    map: knit,
    bumpMap: knit,
    bumpScale: 0.005,
    roughness: 0.99,
  })
  const scarf = group(body, 0, -0.568, 0)
  scarf.rotation.z = -0.058
  const wrap = mesh(scarf, new T.TorusGeometry(0.765, 0.215, 24, 100), fabric, 0, 0, 0)
  wrap.rotation.x = 1.457
  ball(scarf, fabric, 0.505, -0.298, 0.767, 0.171, 0.452, 0.077, 0.51)
  ball(scarf, fabric, 0.249, -0.348, 0.812, 0.134, 0.446, 0.086, 0.09)
  ball(scarf, 0xe78820, 0.265, -0.102, 0.963, 0.188, 0.185, 0.067)
  ball(scarf, 0xffc63e, 0.265, -0.087, 1.007, 0.163, 0.16, 0.044)
  const star = new T.Shape()
  for (let j = 0; j < 10; j++) {
    const a = (j * Math.PI) / 5,
      r = j % 2 ? 0.055 : 0.114
    star[j ? 'lineTo' : 'moveTo'](r * Math.sin(a), r * Math.cos(a))
  }
  mesh(scarf, new T.ShapeGeometry(star), shine, 0.265, -0.081, 1.053)
  const tail = group(body, 0.39, -1.75, -0.46)
  fur(
    tail,
    (x, y, z) => {
      const a = (y + 1) * 1.108,
        r = 0.395 + y * 0.092
      return [(1.23 + r * x) * Math.sin(a), 1.18 - (1.18 + r * x) * Math.cos(a), r * z]
    },
    (x, y, z) => {
      const a = Math.atan2(x, 1.18 - y)
      return new T.Color(0xae311a)
        .lerp(new T.Color(0xff8228), field(Math.cos(10 * a), -0.18, 0.18))
        .lerp(ivory, field(a, 1.868, 1.92))
    },
    11500,
    0.047,
  )
  world.add(new T.HemisphereLight(0xfff6f7, 0xffc2db, 1.39))
  for (const [x, y, z, c, k] of [
    [-4, 6, 5, 0xffedd4, 1.91],
    [5, 2, 4, 0xd6dbff, 1.2],
    [2, 4, -4, 0xffcf89, 5.05],
  ]) {
    const light = new T.DirectionalLight(c, k)
    light.position.set(x, y, z)
    world.add(light)
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let rest = 0,
    tilt = 0,
    look = 0,
    smile = 0,
    wave = 0,
    listen = 0,
    jaw = 0,
    last = 0,
    trigger = -4000
  function resize() {
    const w = host.clientWidth,
      h = host.clientHeight
    if (!w || !h) return
    rest = 0
    renderer.setSize(w, h, false)
    cam.aspect = w / h
    cam.position.set(0, 0.12, Math.max(10.98, 9.17 / cam.aspect))
    cam.updateProjectionMatrix()
  }
  new ResizeObserver(resize).observe(host)
  canvas.setAttribute('aria-label', 'Wave to Miso')
  canvas.tabIndex = 0
  canvas.setAttribute('role', 'button')
  canvas.onclick = () => {
    trigger = performance.now()
  }
  canvas.onkeydown = (e) => {
    if (['Enter', ' '].includes(e.key)) {
      e.preventDefault()
      canvas.click()
    }
  }
  canvas.onpointermove = (e) => {
    const r = canvas.getBoundingClientRect()
    look = Math.min(1, Math.max(-1, (2 * (e.clientX - r.left)) / r.width - 1))
  }
  canvas.onpointerleave = () => (look = 0)
  const ease = (x, y) => x + 0.17 * (y - x)
  function render(ms) {
    if (ms - last < 32 || document.hidden) return
    last = ms
    const t = reduced.matches ? 0 : ms / 1000,
      classes = stage.classList
    const speaking = classes.contains('talk'),
      happy = classes.contains('happy'),
      attentive = classes.contains('listen'),
      tap = ms - trigger < 1770
    listen = ease(listen, +attentive)
    smile = ease(smile, +(happy || tap))
    tilt = ease(tilt, look)
    wave = ease(wave, +(tap || (!attentive && !reduced.matches && t < 2) || happy))
    jaw = ease(
      jaw,
      speaking ? Number(stage.style.getPropertyValue('--jaw') || 0.48 + 0.44 * Math.sin(t * 18)) : 0,
    )
    const blink = reduced.matches ? 1 : Math.max(0.065, Math.min(1, Math.abs((t % 3.94) - 3.65) * 11))
    ears.forEach(
      (e, i) => (e.rotation.z = (1 - 2 * i) * (0.46 + 0.12 * listen + 0.09 * smile * Math.sin(9 * t))),
    )
    eyes.forEach((e) => (e.scale.y = blink))
    body.position.y = 0.035 * Math.sin(2.5 * t) + smile * 0.162 * Math.abs(Math.sin(t * 6))
    head.rotation.set(
      0.027 * Math.sin(3 * t) + 0.062 * jaw - 0.045 * listen,
      0.074 * Math.sin(1.45 * t) + 0.32 * tilt - 0.1 * listen,
      0.045 * Math.sin(t * 2) + 0.21 * listen - 0.088 * wave - 0.042,
    )
    head.position.z = listen * 0.388
    mouth.scale.set(1 + 0.08 * smile - 0.205 * jaw, 0.68 + 0.52 * jaw + 0.36 * smile, 1)
    arms[0].rotation.set(
      -0.42 - 0.25 * jaw,
      0,
      -0.26 - wave * (1.88 + 0.24 * Math.sin(t * 9)) - 0.14 * Math.sin(t * 2),
    )
    arms[1].rotation.set(
      -0.48 - 0.28 * jaw,
      0,
      0.36 + listen * 1.96 + smile * 1.71 + 0.13 * Math.sin(t * 2) + 0.42 * jaw,
    )
    paws[0].rotation.y = 3.09 * (1 - wave)
    paws[1].rotation.y = -3.09 + 3.09 * smile + 0.09 * listen
    tail.rotation.z = 0.12 * Math.sin(t * 2.21) - 0.055
    if (reduced.matches && !speaking && !tap && !listen && !smile && !tilt && !look && !wave && !jaw) {
      if (rest++ > 2) return
    } else rest = 0
    renderer.render(world, cam)
  }
  resize()
  render(40)
  host.replaceChildren(canvas)
  canvas.addEventListener('webglcontextlost', () => {
    renderer.setAnimationLoop(null)
    host.innerHTML = miso
  })
  renderer.setAnimationLoop(render)
}
try {
  build()
} catch (e) {
  console.warn('Using illustrated Miso', e.message)
}

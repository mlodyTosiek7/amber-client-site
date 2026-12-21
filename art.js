const art = (() => {
  const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h })

  function random(seed) {
    let h = 2166136261
    for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
    return () => {
      h = Math.imul(h ^ (h >>> 15), 2246822507)
      h = Math.imul(h ^ (h >>> 13), 3266489909)
      h ^= h >>> 16
      return (h >>> 0) / 4294967296
    }
  }

  const shade = (hex, by) => '#' + [1, 3, 5].map(i => Math.max(0, Math.min(255, parseInt(hex.slice(i, i + 2), 16) + by)).toString(16).padStart(2, '0')).join('')

  function bear() {
    const c = canvas(64, 64)
    const g = c.getContext('2d')
    const r = random('misiok')
    const fur = '#8f5d35'
    const knit = '#d98a24'
    const fill = (x, y, w, h, color, noise = 8) => {
      for (let i = x; i < x + w; i++) for (let j = y; j < y + h; j++) {
        g.fillStyle = noise ? shade(color, Math.round((r() - .5) * noise * 2)) : color
        g.fillRect(i, j, 1, 1)
      }
    }
    fill(8, 0, 16, 8, fur)
    fill(0, 8, 32, 8, fur)
    fill(10, 12, 4, 4, '#d9ab78', 4)
    fill(9, 11, 1, 1, '#1d1410', 0)
    fill(14, 11, 1, 1, '#1d1410', 0)
    fill(11, 12, 2, 1, '#1d1410', 0)
    fill(11, 14, 2, 1, '#6b4224', 0)
    for (const x of [40, 46, 56, 62]) {
      fill(x, 8, 2, 2, '#75492a', 4)
      if (x < 50) fill(x, 6, 2, 2, '#75492a', 4)
    }
    fill(38, 8, 2, 2, '#75492a', 4)
    fill(48, 8, 2, 2, '#75492a', 4)
    fill(16, 16, 24, 4, knit)
    fill(16, 20, 24, 12, knit)
    for (const y of [23, 24, 28, 29]) fill(16, y, 24, 1, '#f4e3c3', 4)
    for (const [x, y] of [[40, 16], [32, 48]]) {
      fill(x + 4, y, 8, 4, knit)
      fill(x, y + 4, 16, 8, knit)
      fill(x, y + 7, 16, 1, '#f4e3c3', 4)
      fill(x, y + 12, 16, 4, fur)
      fill(x + 8, y, 4, 4, fur)
    }
    for (const [x, y] of [[0, 16], [16, 48]]) {
      fill(x + 4, y, 8, 4, fur)
      fill(x, y + 4, 16, 12, '#39445c')
      fill(x, y + 13, 16, 3, fur)
    }
    return c
  }

  const wool = ['#c8452f', '#e07b1f', '#f2b33b', '#6f9f2d', '#2f7d54', '#2c8c99', '#3d6fb4', '#8a4f7d', '#b5577a', '#7a5233', '#e9e2d3', '#3b3f46']

  function banner(seed) {
    const r = random(seed)
    const c = canvas(16, 16)
    const g = c.getContext('2d')
    const base = wool[Math.floor(r() * wool.length)]
    const rest = wool.filter(w => w !== base)
    const one = rest[Math.floor(r() * rest.length)]
    const two = rest.filter(w => w !== one)[Math.floor(r() * (rest.length - 1))]
    const test = [
      (x, y) => Math.abs(x - 7.5) + Math.abs(y - 7.5) < 5,
      (x, y) => Math.abs(x - 7.5) < 2,
      (x, y) => Math.abs(y - 7.5) < 2,
      (x, y) => Math.abs(Math.abs(x - 7.5) - Math.abs(y - 7.5)) < 1.5,
      (x, y) => y > 10 - Math.abs(x - 7.5),
      (x, y) => (Math.abs(x - 7.5) + y) % 6 < 2,
      (x, y) => (x - 7.5) ** 2 + (y - 7.5) ** 2 < 18,
      (x, y) => x < 2 || x > 13 || y < 2 || y > 13
    ]
    const a = Math.floor(r() * test.length)
    const b = (a + 1 + Math.floor(r() * (test.length - 1))) % test.length
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      const color = test[b](x, y) ? two : test[a](x, y) ? one : base
      g.fillStyle = shade(color, ((x + y) % 2 ? 5 : -5) + Math.round((r() - .5) * 8))
      g.fillRect(x, y, 1, 1)
    }
    return c.toDataURL()
  }

  function scene(c, tall = 96) {
    const w = c.width = 320
    const h = c.height = Math.max(96, Math.round(tall))
    const d = h - 96
    const g = c.getContext('2d')
    const r = random('las')
    const sky = ['#1d2436', '#232b40', '#2d3349', '#3f3c50', '#5f4a54', '#8a5c50', '#b9764a', '#dc9645']
    const order = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const at = Math.max(0, (y / (72 + d)) * (sky.length - 1) * (.55 + .45 * Math.min(1, x / 210)))
      const low = Math.min(sky.length - 1, Math.floor(at))
      const up = at - low > (order[(y % 4) * 4 + x % 4] + .5) / 16 ? 1 : 0
      g.fillStyle = sky[Math.min(sky.length - 1, low + up)]
      g.fillRect(x, y, 1, 1)
    }
    g.fillStyle = '#cfd3e0'
    for (let i = 0; i < 46; i++) g.fillRect(Math.floor(r() * w), Math.floor(r() * (34 + d * .8)), 1, 1)
    for (let y = -9; y < 9; y++) for (let x = -9; x < 9; x++) {
      const far = (x + .5) ** 2 + (y + .5) ** 2
      if (far > 81) continue
      g.fillStyle = far > 49 ? '#ffd489' : '#ffe7b5'
      g.fillRect(197 + x, 47 + d + y, 1, 1)
    }
    const hill = (base, size, step, color, tree) => {
      const a = r() * 9
      const b = r() * 9
      const tops = []
      for (let x = 0; x < w; x++) {
        const cell = Math.floor(x / step)
        tops[x] = Math.round(base + d + Math.sin(cell * step / 31 + a) * size + Math.sin(cell * step / 13 + b) * size * .4)
        g.fillStyle = color
        g.fillRect(x, tops[x], 1, h)
        g.fillStyle = shade(color, 12)
        g.fillRect(x, tops[x], 1, 1)
      }
      if (!tree) return
      for (let x = 4; x < w - 4; x += 5 + Math.floor(r() * 9)) {
        const tall = tree + Math.floor(r() * tree * .7)
        const y = tops[x]
        for (let i = 0; i < tall; i++) {
          const half = Math.min(4, Math.floor(i / 2.4) - (i % 4 === 3 ? 1 : 0))
          g.fillStyle = shade(color, i % 4 === 0 ? 8 : -4)
          g.fillRect(x - Math.max(0, half), y - tall + i, Math.max(0, half) * 2 + 1, 1)
        }
      }
    }
    hill(62, 5, 3, '#5a4650', 0)
    hill(70, 4, 4, '#3a3947', 7)
    hill(80, 3, 4, '#25303a', 10)
    hill(89, 2, 4, '#1a2428', 0)
    for (let i = 0; i < 70; i++) {
      g.fillStyle = r() > .5 ? '#2f4438' : '#e0a03c'
      g.fillRect(Math.floor(r() * w), 90 + d + Math.floor(r() * 5), 1, 1)
    }
  }

  function cover(g, image, x, y, w, h, zoom = 1, dx = 0, dy = 0) {
    const size = Math.max(w / image.width, h / image.height) * zoom
    const iw = image.width * size
    const ih = image.height * size
    g.save()
    g.beginPath()
    g.rect(x, y, w, h)
    g.clip()
    g.imageSmoothingEnabled = image.width > w
    g.imageSmoothingQuality = 'high'
    g.drawImage(image, x + (w - iw) / 2 + dx * w, y + (h - ih) / 2 + dy * h, iw, ih)
    g.restore()
  }

  function lens(size = 128, edge = .22) {
    const c = canvas(size, size)
    const g = c.getContext('2d')
    const data = g.createImageData(size, size)
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const u = (x + .5) / size * 2 - 1
      const v = (y + .5) / size * 2 - 1
      const near = t => Math.max(0, 1 - (1 - Math.abs(t)) / edge)
      const i = (y * size + x) * 4
      data.data[i] = 128 - Math.sign(u) * near(u) ** 2 * 127
      data.data[i + 1] = 128 - Math.sign(v) * near(v) ** 2 * 127
      data.data[i + 2] = 128
      data.data[i + 3] = 255
    }
    g.putImageData(data, 0, 0)
    return c.toDataURL()
  }

  const ready = image => image.width === image.height * 2 && image.width % 64 === 0

  function cape(image, { color = '#2c2c31', zoom = 1, dx = 0, dy = 0 } = {}) {
    if (ready(image)) {
      const c = canvas(image.width, image.height)
      c.getContext('2d').drawImage(image, 0, 0)
      return c
    }
    const s = 16
    const c = canvas(64 * s, 32 * s)
    const g = c.getContext('2d')
    g.fillStyle = color
    g.fillRect(0, 0, 22 * s, 17 * s)
    g.fillRect(22 * s, 0, 24 * s, 22 * s)
    cover(g, image, s, s, 10 * s, 16 * s, zoom, dx, dy)
    cover(g, image, 36 * s, 2 * s, 10 * s, 20 * s, zoom, dx, dy)
    return c
  }

  function front(c, image) {
    const s = image.width / 64
    c.width = 10 * s
    c.height = 16 * s
    c.getContext('2d').drawImage(image, s, s, 10 * s, 16 * s, 0, 0, 10 * s, 16 * s)
  }

  function face(source) {
    const c = canvas(8, 8)
    const g = c.getContext('2d')
    g.drawImage(source, 8, 8, 8, 8, 0, 0, 8, 8)
    g.drawImage(source, 40, 8, 8, 8, 0, 0, 8, 8)
    return c.toDataURL()
  }

  const load = src => new Promise((done, fail) => {
    const image = new Image()
    image.onload = () => done(image)
    image.onerror = () => fail(new Error('Nie udało się wczytać obrazu'))
    image.src = src
  })

  return { bear, banner, scene, lens, cape, front, face, load, ready }
})()

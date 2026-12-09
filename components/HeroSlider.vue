<template>
  <section class="wrap" :class="{ done: finished }" @mousemove="onMove">
    <!-- 1. VELVET CURTAIN + 24K KNOT -->
    <div v-if="!curtainDone" class="curtain" :class="{ opened: isOpening }">
      <canvas ref="curtainRef" class="cv"></canvas>
      <button type="button" class="knot" :class="{ untie: isOpening }" aria-label="Untie the golden knot" @click="openCurtain">
        <svg class="knot-svg" viewBox="0 0 220 230" fill="none">
          <defs>
            <linearGradient id="g24" x1="20" y1="20" x2="200" y2="210" gradientUnits="userSpaceOnUse">
              <stop offset="0" stop-color="#8C6216"/><stop offset=".25" stop-color="#FFF3B0"/><stop offset=".5" stop-color="#FFD700"/><stop offset=".75" stop-color="#D4AF37"/><stop offset="1" stop-color="#7A5210"/>
            </linearGradient>
            <radialGradient id="gcore" cx=".5" cy=".4" r=".55"><stop offset="0" stop-color="#FFF8CC"/><stop offset=".45" stop-color="#FFD700"/><stop offset=".85" stop-color="#B8860B"/><stop offset="1" stop-color="#6E470B"/></radialGradient>
          </defs>
          <g class="tails"><path d="M104 122 Q86 164 74 198" stroke="url(#g24)" stroke-width="7" stroke-linecap="round"/><path d="M116 122 Q134 164 146 198" stroke="url(#g24)" stroke-width="7" stroke-linecap="round"/><ellipse cx="74" cy="200" rx="7" ry="13" fill="url(#g24)"/><ellipse cx="146" cy="200" rx="7" ry="13" fill="url(#g24)"/></g>
          <path class="lp l" d="M106 108 C64 62 34 94 62 126 C78 142 98 124 108 112" stroke="url(#g24)" stroke-width="11" fill="rgba(212,175,55,.16)"/>
          <path class="lp r" d="M114 108 C156 62 186 94 158 126 C142 142 122 124 112 112" stroke="url(#g24)" stroke-width="11" fill="rgba(212,175,55,.16)"/>
          <circle cx="110" cy="110" r="22" fill="url(#gcore)" stroke="#FFF5C0" stroke-width="1.5"/>
          <path d="M95 103 Q110 92 125 103 M95 117 Q110 128 125 117" stroke="#7A5210" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
        <span class="k-label">Tap to Untie</span>
      </button>
    </div>

    <!-- 2. STAGE -->
    <div class="stage" :class="{ live: !finished }" :style="{ '--mx': mx, '--my': my }">
      <div class="void"></div>
      <canvas ref="dustRef" class="cv dust"></canvas>

      <div class="layer farm" :style="farmStyle"><img :src="farmSrc" alt="" @error="nextFarm" /></div>

      <!-- living sky: sun rays, drifting clouds, birds, mist -->
      <div class="sky" :style="{ opacity: skyO }">
        <i class="rays"></i><i class="cloud c1"></i><i class="cloud c2"></i><i class="cloud c3"></i>
        <i class="sun"></i>
        <div class="flock" aria-hidden="true">
          <svg v-for="(b, i) in birds" :key="i" class="bird" viewBox="0 0 40 20" :style="{ top: b.y + '%', width: b.s + 'px', opacity: b.o, '--dur': b.dur + 's', '--del': b.del + 's', '--flap': b.flap + 's' }">
            <g class="wing wl"><path d="M20 10Q12 0 1 4Q11 6 20 12Z" /></g>
            <g class="wing wr"><path d="M20 10Q28 0 39 4Q29 6 20 12Z" /></g>
            <ellipse cx="20" cy="11" rx="2.4" ry="1.5" />
          </svg>
        </div>
        <i class="mist"></i>
      </div>

      <!-- land survey HUD: plot boundary draws itself, pins ping -->
      <svg class="hud" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid meet" :style="{ opacity: hudO }" aria-hidden="true">
        <defs>
          <clipPath id="plotclip"><polygon points="260,520 940,520 1120,660 80,660" /></clipPath>
          <linearGradient id="beamg" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#ffd700" stop-opacity="0" /><stop offset="1" stop-color="#ffe98a" stop-opacity=".55" /></linearGradient>
        </defs>
        <polygon class="plot" points="260,520 940,520 1120,660 80,660" pathLength="1" :style="{ strokeDashoffset: 1 - hudT }" />
        <g clip-path="url(#plotclip)" :style="{ opacity: hudT > 0.95 ? 1 : 0 }"><rect class="beam" x="40" y="510" width="140" height="160" fill="url(#beamg)" /></g>
        <g v-for="(c, i) in pins" :key="i" class="pin"><circle :cx="c[0]" :cy="c[1]" r="6" /><circle class="ping" :cx="c[0]" :cy="c[1]" r="6" /></g>
        <text x="560" y="504" class="lbl">120 FT</text><text x="1128" y="598" class="lbl">80 FT</text>
        <text x="90" y="80" class="lbl big">PLOT 01 · 2.4 ACRES</text>
        <text x="90" y="106" class="lbl">SURVEY VERIFIED · TITLE CLEAR</text>
        <g transform="translate(1090 90)"><circle r="26" class="cmp" /><path class="needle" d="M0 -20L6 0L0 20L-6 0Z" /><text y="-34" class="lbl" text-anchor="middle">N</text></g>
      </svg>

      <canvas ref="sketchRef" class="cv sketch"></canvas>

      <!-- villa rises bottom-to-top behind a gold scan line -->
      <div class="layer villa" :class="{ built: progress >= 0.9 }" :style="villaStyle">
        <img :src="villaSrc" alt="Luxury villa" @error="nextVilla" /><i class="sweep"></i>
      </div>
      <i class="scan" :style="scanStyle"></i>
      <i class="flare" :class="{ on: progress >= 0.9 }"></i>
      <div class="edge"></div>

      <header class="top" :class="{ show: progress >= 0.2 }">
        <span class="kicker">Bespoke Architectural Real Estate</span>
        <h2 class="gold top-h">We Build Something Best</h2>
      </header>

      <div class="title" :class="{ on: titleOn, gone: titleGone }">
        <span class="gold pre">The Reality About</span>
        <h1 class="gold main">REAL ESTATE</h1>
        <i class="rule"></i>
      </div>

      <div class="belief" :class="{ show: progress >= 0.33 && progress < 0.66 }">
        <i class="rule"></i>
        <span class="kicker">Driven by Grit &amp; Unwavering Craft</span>
        <p>Greatness is never rushed. Every line is shaped by relentless effort, honest hands, and a promise you can trust.</p>
      </div>

      <div class="home" :class="{ show: progress >= 0.84 }">
        <span class="kicker">Crafted From Vision to Reality</span>
        <h2 class="gold home-h">Your Home</h2>
        <p>Where enduring craftsmanship meets quiet luxury, built to be felt for generations.</p>
      </div>

      <div class="stats" :class="{ show: progress >= 0.86 }">
        <div v-for="s in stats" :key="s.l"><b class="gold">{{ s.n }}</b><span>{{ s.l }}</span></div>
      </div>

      <footer v-if="!finished" class="bar">
        <div class="cap"><b>{{ caption }}</b></div>
        <div class="btns">
          <button v-if="!finished && curtainDone" type="button" class="ghost" @click="skip">Skip ›</button>
          <button v-if="!finished" type="button" class="ghost" @click="toggle">{{ isAutoPlaying ? '❚❚ Pause' : '▶ Play' }}</button>
        </div>
        <i class="prog" :style="{ transform: `scaleX(${progress})` }"></i>
      </footer>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'

/* ---- SWAP IMAGES HERE: put your own AI / Unsplash images in /public (e.g. '/farm.jpg') and list them first ---- */
const FARM_IMAGES = [
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=90',
  'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=2000&q=90',
]
const VILLA_IMAGES = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=92',
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2000&q=92',
  'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=2000&q=92',
]

/* Curved modern villa, [svg path, isGold] in a 1200x700 box. Drawn by the sketch hand. */
const VILLA = [
  ['M150 560H1050', 0], ['M340 462V560M840 450V560M340 560H840', 0],
  ['M290 436C420 414 700 414 880 436C892 444 888 458 872 460C700 440 430 440 296 462C284 458 282 444 290 436Z', 1],
  ['M410 424V338M800 424V332', 0],
  ['M380 330C500 296 700 292 840 316C858 320 858 334 842 336C700 316 500 322 386 350C372 348 370 336 380 330Z', 1],
  ['M500 322V424M590 318V424M680 318V424M740 320V424', 0], ['M440 470V560M540 470V560M640 470V560M740 470V560', 0],
  ['M560 470H620V560H560Z', 0], ['M296 416H410M296 416V436', 0], ['M540 566H660M530 574H670M520 582H680', 0],
  ['M860 590H1040L1070 636H830Z', 0], ['M230 560C225 520 235 490 230 470M230 470q-40-10-70 20M230 470q40-10 70 20M230 470q-20-35-50-30M230 470q20-35 50-30', 0],
  ['M1010 560C1005 520 1015 490 1010 462M1010 462q-40-10-70 20M1010 462q40-10 70 20M1010 462q-20-35-50-30M1010 462q20-35 50-30', 0],
]

const curtainRef = ref(null), sketchRef = ref(null), dustRef = ref(null)
const isOpening = ref(false), curtainDone = ref(false)
const progress = ref(0), isAutoPlaying = ref(false), finished = ref(false)
const mx = ref(0), my = ref(0)
const farmIdx = ref(0), villaIdx = ref(0)

const farmSrc = computed(() => FARM_IMAGES[farmIdx.value])
const villaSrc = computed(() => VILLA_IMAGES[villaIdx.value])
const nextFarm = () => { if (farmIdx.value < FARM_IMAGES.length - 1) farmIdx.value++ }
const nextVilla = () => { if (villaIdx.value < VILLA_IMAGES.length - 1) villaIdx.value++ }

const clamp = (v) => Math.min(1, Math.max(0, v))
const titleOn = computed(() => progress.value >= 0.03 && progress.value < 0.17)
const titleGone = computed(() => progress.value >= 0.17)

const caption = computed(() => (progress.value < 0.2 ? 'The Reality About Real Estate' : progress.value < 0.33 ? 'Untouched Ground, Limitless Potential' : progress.value < 0.68 ? 'Forged Through Hard Work & Precision' : 'Your Home, Built With Conviction'))

const farmStyle = computed(() => {
  const p = progress.value
  const o = p < 0.14 ? 0.25 : 1
  return { opacity: o, transform: `translate3d(calc(var(--mx) * -18px), calc(var(--my) * -10px), 0) scale(${1.06 - p * 0.05})` }
})
const reveal = computed(() => 1 - Math.pow(1 - clamp((progress.value - 0.62) / 0.3), 2.2))
const villaStyle = computed(() => {
  const e = reveal.value
  return {
    opacity: progress.value >= 0.62 ? 1 : 0,
    transform: `translate3d(calc(var(--mx) * -22px), calc(var(--my) * -12px), 0) scale(${1.08 - e * 0.08})`,
    clipPath: `inset(${(1 - e) * 100}% 0 0 0)`,
  }
})
const scanStyle = computed(() => ({ top: `${(1 - reveal.value) * 100}%`, opacity: reveal.value > 0.01 && reveal.value < 0.985 ? 1 : 0 }))
const skyO = computed(() => clamp((progress.value - 0.18) / 0.1) * (1 - clamp((progress.value - 0.9) / 0.08)))
const hudT = computed(() => clamp((progress.value - 0.2) / 0.12))
const hudO = computed(() => clamp((progress.value - 0.2) / 0.04) * (1 - clamp((progress.value - 0.58) / 0.08)))
const pins = [[260, 520], [940, 520], [1120, 660], [80, 660]]
/* birds: y = height in sky (%), s = size px, dur = crossing time, del = start delay, flap = wing speed */
const birds = [
  { y: 14, s: 34, o: 0.9, dur: 26, del: 0, flap: 0.55 },
  { y: 18, s: 26, o: 0.8, dur: 26, del: 1.4, flap: 0.5 },
  { y: 11, s: 24, o: 0.75, dur: 26, del: 2.2, flap: 0.6 },
  { y: 22, s: 20, o: 0.7, dur: 26, del: 3.1, flap: 0.52 },
  { y: 8, s: 14, o: 0.5, dur: 38, del: 9, flap: 0.7 },
  { y: 12, s: 12, o: 0.45, dur: 38, del: 10.2, flap: 0.65 },
  { y: 26, s: 16, o: 0.55, dur: 34, del: 17, flap: 0.6 },
]
const stats = computed(() => {
  const e = clamp((progress.value - 0.86) / 0.12)
  return [{ n: (2.4 * e).toFixed(1), l: 'Acres of Vision' }, { n: Math.round(18 * e), l: 'Months of Craft' }, { n: Math.round(100 * e) + '%', l: 'Yours Forever' }]
})

/* ---------- body scroll lock until show ends ---------- */
function lock(on) {
  if (typeof document === 'undefined') return
  document.documentElement.style.overflow = on ? 'hidden' : ''
  document.body.style.overflow = on ? 'hidden' : ''
}
watch(finished, (f) => lock(!f), { immediate: true })
function blockScroll(e) {
  if (finished.value) return
  if (e.type === 'keydown' && ![' ', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp'].includes(e.key)) return
  e.preventDefault()
}

/* ---------- auto timeline ---------- */
let raf = { curtain: 0, play: 0, dust: 0 }
let showStarted = false
function play(fromStart = true) {
  cancelAnimationFrame(raf.play)
  finished.value = false
  isAutoPlaying.value = true
  let cur = fromStart || progress.value >= 0.99 ? 0.02 : progress.value
  let last = performance.now()
  const tick = (now) => {
    if (!isAutoPlaying.value) return
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    cur = Math.min(1, cur + dt * (cur < 0.19 ? 0.078 : cur < 0.33 ? 0.06 : cur < 0.62 ? 0.14 : 0.07))
    progress.value = cur
    renderSketch(cur)
    if (cur >= 1) { isAutoPlaying.value = false; finished.value = true; return }
    raf.play = requestAnimationFrame(tick)
  }
  raf.play = requestAnimationFrame(tick)
}
function toggle() {
  if (isAutoPlaying.value) { isAutoPlaying.value = false; return }
  play(finished.value)
}
function skip() {
  isAutoPlaying.value = false
  cancelAnimationFrame(raf.play)
  progress.value = 1
  renderSketch(1)
  finished.value = true
}

/* ---------- curtain ---------- */
let openStart = 0
function openCurtain() {
  if (isOpening.value) return
  isOpening.value = true
  openStart = performance.now()
  if (!showStarted) { showStarted = true; setTimeout(() => play(true), 900) }
}
function drawCurtain(ctx, W, H, time, e) {
  const folds = 16, fw = W / 2 / folds, comp = 1 - e * 0.64
  const stops = [[0, '#1a0104'], [0.2, '#4a040e'], [0.46, '#8a1224'], [0.57, '#b01c33'], [0.8, '#46030c'], [1, '#150003']]
  for (const side of [0, 1]) {
    for (let i = 0; i < folds; i++) {
      const ph = i * 0.7 + side * 1.4
      const a = Math.sin(time * 2 + ph) * 4
      const b = Math.sin(time * 2.4 + ph + 1.2) * (14 - 8 * e)
      const c = Math.sin(time * 2.8 + ph + 2.3) * (22 - 10 * e)
      const x0 = side === 0 ? i * fw * comp : W - (i + 1) * fw * comp - 2
      const x1 = side === 0 ? (i + 1) * fw * comp + 2 : W - i * fw * comp
      const g = ctx.createLinearGradient(x0 + b, 0, x1 + b, 0)
      stops.forEach(([o, col]) => g.addColorStop(o, col))
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.moveTo(x0 + a, 0)
      ctx.bezierCurveTo(x0 + b, H * 0.35, x0 + c * 0.85, H * 0.72, x0 + c, H)
      ctx.lineTo(x1 + c, H)
      ctx.bezierCurveTo(x1 + c * 0.85, H * 0.72, x1 + b, H * 0.35, x1 + a, 0)
      ctx.closePath()
      ctx.fill()
      ctx.fillStyle = '#d4af37'
      ctx.fillRect(x0 + c, H - 9, x1 - x0, 9)
    }
  }
  ctx.globalCompositeOperation = 'source-atop'
  const sh = ctx.createLinearGradient(0, 0, 0, H)
  sh.addColorStop(0, 'rgba(0,0,0,.55)'); sh.addColorStop(0.25, 'rgba(0,0,0,0)'); sh.addColorStop(0.7, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.5)')
  ctx.fillStyle = sh; ctx.fillRect(0, 0, W, H)
  ctx.globalCompositeOperation = 'source-over'
  ctx.globalAlpha = 1 - e
  ctx.fillStyle = '#3a0510'; ctx.fillRect(0, 0, W, 46)
  ctx.fillStyle = '#d4af37'; ctx.fillRect(0, 44, W, 4)
  ctx.globalAlpha = 1
}
function curtainLoop(now) {
  const c = curtainRef.value
  if (curtainDone.value || !c) return
  const d = dpr(), W = innerWidth, H = innerHeight
  const ctx = c.getContext('2d')
  ctx.setTransform(d, 0, 0, d, 0, 0)
  ctx.clearRect(0, 0, W, H)
  const t = isOpening.value ? Math.min(1, (now - openStart) / 2200) : 0
  const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
  drawCurtain(ctx, W, H, now * 0.001, e)
  if (t >= 1) { curtainDone.value = true; return }
  raf.curtain = requestAnimationFrame(curtainLoop)
}

/* ---------- gold dust ---------- */
const dust = Array.from({ length: 80 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.8 + 0.5, v: Math.random() * 0.00006 + 0.00002, a: Math.random() * 6.28 }))
function dustLoop(now) {
  const c = dustRef.value
  if (!c) return
  const d = dpr(), W = innerWidth, H = innerHeight
  const ctx = c.getContext('2d')
  ctx.setTransform(d, 0, 0, d, 0, 0)
  ctx.clearRect(0, 0, W, H)
  ctx.globalCompositeOperation = 'lighter'
  for (const p of dust) {
    p.y -= p.v * 16; if (p.y < -0.02) { p.y = 1.02; p.x = Math.random() }
    const al = 0.25 + 0.35 * Math.sin(now * 0.002 + p.a)
    const g = ctx.createRadialGradient(p.x * W, p.y * H, 0, p.x * W, p.y * H, p.r * 5)
    g.addColorStop(0, `rgba(255,215,90,${al})`); g.addColorStop(1, 'rgba(255,215,90,0)')
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x * W, p.y * H, p.r * 5, 0, 6.28); ctx.fill()
  }
  ctx.globalCompositeOperation = 'source-over'
  raf.dust = requestAnimationFrame(dustLoop)
}

/* ---------- blueprint sketch with the drafting hand ---------- */
let sk = null, skTotal = 0
function buildSketch() {
  const ns = 'http://www.w3.org/2000/svg'
  sk = VILLA.flatMap(([d, gold]) => d.split('M').filter(Boolean).map((s) => 'M' + s).map((s) => ({ s, gold })))
    .map(({ s, gold }) => {
      const el = document.createElementNS(ns, 'path')
      el.setAttribute('d', s)
      return { gold, el, p2d: new Path2D(s), len: el.getTotalLength() }
    })
  skTotal = sk.reduce((a, b) => a + b.len, 0)
}
function drawHand(ctx, x, y) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.6)
  ctx.fillStyle = '#ffd700'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(14, -3.5); ctx.lineTo(14, 3.5); ctx.fill()
  ctx.fillStyle = '#22262e'; ctx.beginPath(); ctx.roundRect(14, -4, 100, 8, 3); ctx.fill()
  ctx.fillStyle = '#c68b59'; ctx.beginPath(); ctx.roundRect(26, -10, 38, 8, 4); ctx.roundRect(34, -2, 36, 8, 4); ctx.roundRect(38, 5, 32, 7, 4); ctx.fill()
  ctx.fillStyle = '#b97728'; ctx.beginPath(); ctx.moveTo(56, -11); ctx.quadraticCurveTo(98, -22, 136, -14); ctx.lineTo(148, 28); ctx.quadraticCurveTo(98, 34, 58, 14); ctx.fill()
  ctx.fillStyle = '#242933'; ctx.beginPath(); ctx.roundRect(140, -22, 90, 56, 5); ctx.fill()
  ctx.fillStyle = '#ffd700'; ctx.fillRect(150, -18, 7, 48)
  ctx.restore()
}
function renderSketch(p) {
  const c = sketchRef.value
  if (!c || !sk) return
  const d = dpr(), W = innerWidth, H = innerHeight
  const ctx = c.getContext('2d')
  ctx.setTransform(d, 0, 0, d, 0, 0)
  ctx.clearRect(0, 0, W, H)
  const t = clamp((p - 0.32) / 0.28)
  const fade = p > 0.62 ? clamp(1 - (p - 0.62) / 0.14) : 1
  if (t < 0.005 || fade < 0.01) return
  ctx.save(); ctx.globalAlpha = fade
  ctx.strokeStyle = `rgba(255,215,0,${0.09 * Math.min(1, t * 4)})`; ctx.lineWidth = 1
  for (let x = 0; x < W; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke() }
  for (let y = 0; y < H; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke() }
  const s = Math.min(W / 1200, H / 700) * 0.98, ox = (W - 1200 * s) / 2, oy = (H - 700 * s) / 2
  ctx.translate(ox, oy); ctx.scale(s, s)
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'
  let left = t * skTotal, tip = null
  for (const sp of sk) {
    if (left <= 0) break
    const L = Math.min(sp.len, left); left -= L
    ctx.setLineDash([sp.len + 2, sp.len + 2]); ctx.lineDashOffset = sp.len + 2 - L
    ctx.strokeStyle = sp.gold ? '#ffd86b' : 'rgba(255,248,228,.92)'
    ctx.lineWidth = sp.gold ? 2.8 : 2
    ctx.shadowColor = 'rgba(255,215,0,.6)'; ctx.shadowBlur = 8
    ctx.stroke(sp.p2d)
    tip = sp.el.getPointAtLength(L)
  }
  ctx.restore()
  if (tip && t < 0.995) drawHand(ctx, ox + tip.x * s, oy + tip.y * s)
}

/* ---------- misc ---------- */
const dpr = () => Math.min(2, window.devicePixelRatio || 1)
function onMove(e) { mx.value = +((e.clientX / innerWidth - 0.5) * 2).toFixed(2); my.value = +((e.clientY / innerHeight - 0.5) * 2).toFixed(2) }
function resize() {
  const d = dpr()
  ;[curtainRef.value, sketchRef.value, dustRef.value].forEach((c) => { if (c) { c.width = innerWidth * d; c.height = innerHeight * d } })
  renderSketch(progress.value)
}

onMounted(() => {
  buildSketch(); resize()
  raf.curtain = requestAnimationFrame(curtainLoop)
  raf.dust = requestAnimationFrame(dustLoop)
  window.addEventListener('resize', resize)
  ;['wheel', 'touchmove', 'keydown'].forEach((ev) => window.addEventListener(ev, blockScroll, { passive: false }))
})
onBeforeUnmount(() => {
  lock(false)
  Object.values(raf).forEach(cancelAnimationFrame)
  window.removeEventListener('resize', resize)
  ;['wheel', 'touchmove', 'keydown'].forEach((ev) => window.removeEventListener(ev, blockScroll))
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700;900&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Montserrat:wght@400;500;600&display=swap');

.wrap { position: relative; width: 100%; height: 100vh; height: 100dvh; background: #050507; color: #f6efe0; font-family: 'Montserrat', sans-serif; overflow: hidden; }
/* animation ke baad ye home hero ban jata hai: navbar neeche nahi dhakelega.
   Apne navbar ki height --nav-h mein set karo (default 72px). */
.wrap.done { height: calc(100vh - var(--nav-h, 72px)); height: calc(100dvh - var(--nav-h, 72px)); }
.wrap.done .stats { bottom: 40px; }
.cv { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }
.stage { position: absolute; inset: 0; overflow: hidden; }
/* animation chalte waqt poori screen cover karo, navbar chhup jayega */
.stage.live { position: fixed; inset: 0; z-index: 9999; }
.void { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 45%, #3a0f16 0%, #12060a 55%, #030102 100%); }
.dust { z-index: 1; }
.layer { position: absolute; inset: -3%; will-change: transform, opacity; }
.layer img { width: 100%; height: 100%; object-fit: cover; display: block; }

.farm { z-index: 2; }
.farm img { filter: brightness(.82) saturate(1.12) contrast(1.05); animation: kb 28s ease-in-out infinite alternate; }
@keyframes kb { from { transform: scale(1) translateX(0); } to { transform: scale(1.09) translateX(-1.5%); } }
.sketch { z-index: 5; }
.villa { z-index: 6; }
.villa img { animation: kb 30s ease-in-out infinite alternate; }
.sweep { position: absolute; inset: 0; background: linear-gradient(105deg, transparent 35%, rgba(255, 233, 160, .35) 50%, transparent 65%); transform: translateX(-120%); pointer-events: none; }
.villa.built .sweep { animation: sweep 2.4s ease-out .2s forwards; }
@keyframes sweep { to { transform: translateX(120%); } }

/* living sky */
.sky { position: absolute; inset: 0; z-index: 3; pointer-events: none; overflow: hidden; }
.rays { position: absolute; inset: -20% -10% 30% 30%; background: repeating-conic-gradient(from 170deg at 80% 0%, rgba(255, 222, 150, .2) 0 3deg, transparent 3deg 10deg); -webkit-mask-image: radial-gradient(circle at 80% 0%, #000, transparent 70%); mask-image: radial-gradient(circle at 80% 0%, #000, transparent 70%); mix-blend-mode: screen; animation: rays 7s ease-in-out infinite alternate; }
@keyframes rays { from { opacity: .45; transform: rotate(-2deg); } to { opacity: 1; transform: rotate(2deg); } }
.cloud { position: absolute; left: -45vw; width: 45vw; height: 14vh; border-radius: 50%; background: radial-gradient(ellipse, rgba(255, 232, 190, .5), transparent 70%); filter: blur(16px); animation: drift 55s linear infinite; }
.c1 { top: 8%; }
.c2 { top: 22%; height: 10vh; opacity: .7; animation-duration: 80s; animation-delay: -30s; }
.c3 { top: 14%; animation-duration: 70s; animation-delay: -55s; }
@keyframes drift { to { transform: translateX(150vw); } }
.sun { position: absolute; top: -14vmin; right: 6vw; width: 34vmin; height: 34vmin; border-radius: 50%; background: radial-gradient(circle, rgba(255, 248, 210, .95) 0%, rgba(255, 214, 120, .55) 24%, rgba(255, 190, 80, .18) 50%, transparent 70%); mix-blend-mode: screen; animation: breathe 5s ease-in-out infinite alternate; }
.flock { position: absolute; inset: 0; }
.bird { position: absolute; left: 0; height: auto; overflow: visible; fill: #1b110a; filter: drop-shadow(0 2px 3px rgba(0, 0, 0, .35)); transform: translateX(-15vw); animation: cross var(--dur) linear infinite, bob 2.8s ease-in-out infinite alternate; animation-delay: var(--del), 0s; }
.wing { transform-box: view-box; transform-origin: 20px 10px; animation: flapL var(--flap) ease-in-out infinite alternate; }
.wing.wr { animation-name: flapR; }
@keyframes cross { from { transform: translateX(-15vw); } to { transform: translateX(115vw); } }
@keyframes bob { from { translate: 0 0; } to { translate: 0 -2.2vh; } }
@keyframes flapL { from { transform: rotate(-26deg); } to { transform: rotate(22deg); } }
@keyframes flapR { from { transform: rotate(26deg); } to { transform: rotate(-22deg); } }
.mist { position: absolute; left: 0; right: 0; bottom: 0; height: 34%; background: linear-gradient(transparent, rgba(255, 226, 180, .28)); animation: breathe 6s ease-in-out infinite alternate; }
@keyframes breathe { to { opacity: .55; } }

/* survey HUD */
.hud { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 4; pointer-events: none; }
.plot { fill: rgba(255, 215, 0, .07); stroke: #ffd86b; stroke-width: 2.4; stroke-dasharray: 1 1; stroke-linejoin: round; filter: drop-shadow(0 0 8px rgba(255, 200, 60, .8)); }
.beam { animation: beam 3.6s ease-in-out infinite alternate; }
@keyframes beam { to { transform: translateX(980px); } }
.pin circle { fill: #ffd700; }
.pin .ping { fill: none; stroke: #ffd700; transform-box: fill-box; transform-origin: center; animation: ping 1.8s ease-out infinite; }
@keyframes ping { to { transform: scale(4.5); opacity: 0; } }
.lbl { fill: #fff3c4; font: 600 13px 'Montserrat', sans-serif; letter-spacing: .22em; filter: drop-shadow(0 2px 6px rgba(0, 0, 0, .9)); }
.lbl.big { font-size: 20px; fill: #ffd86b; }
.cmp { fill: none; stroke: #ffd86b; stroke-width: 1.5; }
.needle { fill: #ffd700; transform-origin: 0 0; animation: needle 5s ease-in-out infinite alternate; }
@keyframes needle { from { transform: rotate(-14deg); } to { transform: rotate(14deg); } }

/* construction scan line, flare, stats */
.scan { position: absolute; left: 0; right: 0; height: 3px; z-index: 7; pointer-events: none; background: linear-gradient(90deg, transparent, #ffd700, #fff6bd, #ffd700, transparent); box-shadow: 0 0 24px 6px rgba(255, 200, 60, .65); }
.flare { position: absolute; z-index: 9; top: 14%; right: 18%; width: 22vmin; height: 22vmin; border-radius: 50%; pointer-events: none; opacity: 0; mix-blend-mode: screen; background: radial-gradient(circle, rgba(255, 244, 200, .9), rgba(255, 200, 90, .35) 30%, transparent 65%); transform: translate(calc(var(--mx) * 36px), calc(var(--my) * 24px)); transition: opacity 1.6s; }
.flare.on { opacity: .75; animation: breathe 3.5s ease-in-out infinite alternate; }
.stats { position: absolute; z-index: 17; left: 0; right: 0; bottom: 104px; display: flex; justify-content: center; gap: clamp(22px, 6vw, 80px); opacity: 0; transform: translateY(20px); transition: opacity .9s, transform 1s cubic-bezier(.22, 1, .36, 1); pointer-events: none; }
.stats.show { opacity: 1; transform: none; }
.stats > div { text-align: center; }
.stats b { display: block; font: 900 clamp(1.8rem, 4vw, 3rem) 'Cinzel', serif; }
.stats span { font-size: .62rem; letter-spacing: .3em; text-transform: uppercase; color: #fff3c4; text-shadow: 0 2px 12px rgba(0, 0, 0, .95); }
@media (max-width: 720px) { .stats { bottom: 150px; } }

/* soft edge falloff only, no boxes behind text */
.edge { position: absolute; inset: 0; z-index: 8; pointer-events: none; background: radial-gradient(ellipse at center, transparent 55%, rgba(3, 1, 2, .55) 100%), linear-gradient(to bottom, rgba(3, 1, 2, .4), transparent 22%, transparent 70%, rgba(3, 1, 2, .55)); }

/* gold foil text */
.gold { background: linear-gradient(110deg, #8c6012 0%, #d8ad34 16%, #fff8c9 34%, #ffd700 48%, #fff 54%, #e0b63d 70%, #996a15 88%, #ffd700 100%); background-size: 240% auto; -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; animation: foil 4.2s linear infinite; filter: drop-shadow(0 6px 22px rgba(0, 0, 0, .85)) drop-shadow(0 0 18px rgba(255, 190, 40, .25)); }
@keyframes foil { to { background-position: 240% center; } }
.kicker { display: block; font-size: .68rem; letter-spacing: .36em; text-transform: uppercase; color: #ffd86b; text-shadow: 0 2px 14px rgba(0, 0, 0, .95); }
.rule { display: block; width: min(260px, 50vw); height: 2px; margin: 1.2rem auto 0; background: linear-gradient(90deg, transparent, #ffd700, #fff6bd, #ffd700, transparent); transform: scaleX(0); transition: transform 1.3s cubic-bezier(.22, 1, .36, 1) .5s; }

.top { position: absolute; z-index: 20; top: 26px; left: 0; right: 0; text-align: center; opacity: 0; transform: translateY(-24px); transition: opacity .9s, transform 1s cubic-bezier(.22, 1, .36, 1); pointer-events: none; }
.top.show { opacity: 1; transform: none; }
.top-h { margin: 6px 0 0; font: 700 clamp(1.15rem, 2.4vw, 1.9rem) 'Cinzel', serif; letter-spacing: .18em; text-transform: uppercase; }

.title { position: absolute; inset: 0; z-index: 15; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; pointer-events: none; opacity: 0; transition: opacity .9s, transform 1s cubic-bezier(.22, 1, .36, 1); transform: translateY(30px); }
.title.on { opacity: 1; transform: none; }
.title.on .rule { transform: scaleX(1); }
.title.gone { opacity: 0; transform: translateY(-130%); transition: opacity .7s, transform .9s cubic-bezier(.4, 0, .2, 1); }
.pre { font: italic 600 clamp(1.7rem, 3.8vw, 3.1rem) 'Cormorant Garamond', serif; letter-spacing: .16em; margin-bottom: .3rem; }
.main { margin: 0; font: 900 clamp(3rem, 8.6vw, 7.6rem) 'Cinzel', serif; line-height: 1.02; letter-spacing: .5em; text-transform: uppercase; transition: letter-spacing 2.2s cubic-bezier(.22, 1, .36, 1), filter .9s; }
.title.on .main { letter-spacing: .13em; }

.belief, .home { position: absolute; left: 50%; z-index: 16; width: min(760px, calc(100% - 40px)); text-align: center; opacity: 0; transform: translate(-50%, 28px); transition: opacity .9s, transform 1s cubic-bezier(.22, 1, .36, 1); pointer-events: none; }
.belief { top: 20%; }
.home { top: 21%; }
.belief.show, .home.show { opacity: 1; transform: translate(-50%, 0); }
.belief.show .rule { transform: scaleX(1); }
.belief .rule { margin: 0 auto 14px; }
.belief p, .home p { margin: 10px auto 0; max-width: 620px; font: 500 clamp(1.05rem, 1.7vw, 1.3rem)/1.7 'Cormorant Garamond', serif; color: #fff6d8; text-shadow: 0 2px 4px rgba(0, 0, 0, .9), 0 4px 26px rgba(0, 0, 0, .9); }
.home-h { margin: 6px 0 0; font: 900 clamp(2.6rem, 6.6vw, 5.2rem) 'Cinzel', serif; letter-spacing: .15em; text-transform: uppercase; }

.bar { position: absolute; z-index: 20; left: 32px; right: 32px; bottom: 22px; display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; }
.cap b { font: 600 1.05rem 'Cinzel', serif; color: #fff; text-shadow: 0 2px 16px rgba(0, 0, 0, .95); }
.btns { display: flex; gap: 10px; }
.ghost { background: transparent; border: 1px solid rgba(255, 215, 0, .6); color: #ffd700; font: 600 .7rem 'Montserrat', sans-serif; letter-spacing: .16em; text-transform: uppercase; padding: 10px 20px; border-radius: 999px; cursor: pointer; text-shadow: 0 2px 10px rgba(0, 0, 0, .9); transition: background .3s; }
.ghost:hover { background: rgba(255, 215, 0, .14); }
.prog { position: absolute; left: -32px; right: -32px; bottom: -22px; height: 2px; background: linear-gradient(90deg, #8c6012, #ffd700, #fff6bd); transform-origin: 0 50%; }

/* curtain overlay + knot */
.curtain { position: fixed; inset: 0; z-index: 10000; display: flex; align-items: center; justify-content: center; }
.curtain.opened { pointer-events: none; }
.knot { position: relative; z-index: 10; background: none; border: 0; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 16px; transition: transform 1.1s cubic-bezier(.5, 0, .3, 1), opacity .9s ease .3s; }
.knot-svg { width: 190px; height: 200px; filter: drop-shadow(0 18px 30px rgba(0, 0, 0, .85)); animation: knotSway 3.4s ease-in-out infinite alternate; transform-origin: 50% 0; }
@keyframes knotSway { from { transform: rotate(-2deg); } to { transform: rotate(2deg); } }
.lp { transition: transform .9s cubic-bezier(.6, 0, .3, 1); transform-origin: 110px 110px; }
.knot.untie .lp.l { transform: rotate(-80deg) scale(0); }
.knot.untie .lp.r { transform: rotate(80deg) scale(0); }
.knot.untie { transform: translateY(18vh) rotate(6deg); opacity: 0; pointer-events: none; }
.k-label { font: 600 .78rem 'Cinzel', serif; letter-spacing: .38em; text-transform: uppercase; background: linear-gradient(90deg, #bf953f, #fcf6ba, #b38728, #fbf5b7, #aa771c); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; text-shadow: none; animation: pulse 2.2s ease-in-out infinite; }
@keyframes pulse { 50% { opacity: .55; } }

@media (max-width: 720px) {
  .bar { left: 16px; right: 16px; bottom: 16px; flex-direction: column; align-items: stretch; }
  .prog { left: -16px; right: -16px; bottom: -16px; }
  .belief { top: 17%; } .home { top: 18%; } .top { top: 16px; }
}
@media (prefers-reduced-motion: reduce) { .gold, .farm img, .villa img, .knot-svg, .k-label, .bird, .wing, .sun, .beam { animation: none; } .bird { transform: translateX(30vw); } }
</style>
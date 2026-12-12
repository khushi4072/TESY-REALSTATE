<template>
  <section ref="trackRef" class="track">
    <div v-if="!curtainGone" class="curtain" :class="{ opened: drag >= 1 }" :style="{ '--d': drag }"
      @pointerdown="dragStart" @pointermove="dragMove" @pointerup="dragEnd" @pointercancel="dragEnd">
      <canvas ref="curtainRef" class="cv"></canvas>
      <div class="tie-wrap" :style="{ opacity: Math.max(0, 1 - drag * 1.12), transform: `translate(-50%, -50%) translateY(${drag * 30}px)` }">
        <svg class="knot-svg" viewBox="0 0 1100 360" aria-hidden="true">
          <defs>
            <linearGradient id="goldCord" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stop-color="#8b5e14" /><stop offset=".3" stop-color="#e3b84b" />
              <stop offset=".5" stop-color="#fff4c8" /><stop offset=".75" stop-color="#dfa936" />
              <stop offset="1" stop-color="#8b5e14" />
            </linearGradient>
            <linearGradient id="cordShadow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#fff6cf" /><stop offset=".5" stop-color="#d4a02e" /><stop offset="1" stop-color="#6f470c" />
            </linearGradient>
            <radialGradient id="beadSphere" cx=".35" cy=".28" r=".7">
              <stop offset="0" stop-color="#fffbe0" /><stop offset=".45" stop-color="#e5b842" />
              <stop offset=".82" stop-color="#9e6d16" /><stop offset="1" stop-color="#5a3a07" />
            </radialGradient>
          </defs>
          <ellipse cx="550" :cy="150 + drag * 18" rx="150" ry="20" fill="rgba(0,0,0,.35)" />
          <template v-for="(r, i) in knot.ropes" :key="i">
            <path :d="r.d" fill="none" stroke="#4a2f06" :stroke-width="r.w + 3" stroke-linecap="round" opacity=".5" />
            <path :d="r.d" fill="none" stroke="url(#goldCord)" :stroke-width="r.w" stroke-linecap="round" />
            <path :d="r.d" fill="none" stroke="#5a3808" :stroke-width="r.w" stroke-linecap="round" stroke-dasharray="1.6 5" opacity=".45" />
            <path :d="r.d" fill="none" stroke="#fff3c4" stroke-width="1.2" stroke-linecap="round" opacity=".55" transform="translate(0 -1.5)" />
          </template>
          <g :transform="`translate(550 ${knot.c}) scale(${Math.max(0.8, 1 - drag * 0.15)} ${1 + drag * 0.2})`">
            <rect x="-16" y="-14" width="32" height="28" rx="12" fill="url(#cordShadow)" stroke="#fff5ca" stroke-width="1.2" />
            <path d="M-12 -4 Q0 4 12 -4" fill="none" stroke="#6d460b" stroke-width="2" stroke-linecap="round" />
            <path d="M-12 5 Q0 13 12 5" fill="none" stroke="#fff7d6" stroke-width="1.6" stroke-linecap="round" opacity=".85" />
          </g>
          <circle class="pulse" cx="550" :cy="knot.c" r="26" fill="none" stroke="#ffe08a" stroke-width="1.5" :opacity="Math.max(0, 1 - drag * 3)" />
          <g v-for="(t, i) in knot.tassels" :key="'t' + i" :transform="`translate(${t.x} ${t.y}) rotate(${t.r})`">
            <circle cx="0" cy="10" r="10" fill="url(#beadSphere)" />
            <path d="M-8 20 H8 L10 31 H-10 Z" fill="url(#cordShadow)" />
            <g stroke="#e8be4c" stroke-width="1.9" stroke-linecap="round">
              <line v-for="k in [-8, -5, -2, 1, 4, 7]" :key="k" :x1="k" y1="31" :x2="k * 1.5" y2="88" />
            </g>
          </g>
        </svg>
        <button type="button" class="knot-hit" aria-label="Drag or scroll to open the curtain" @keydown.enter="drag = 1"></button>
        <span class="hint">Drag or scroll to open</span>
      </div>
    </div>

    <div class="stick">
      <div class="void"><i class="blue-grid"></i><i class="breath"></i></div>
      <div class="bg bgA" :style="{ opacity: bgA }"><i class="rays"></i><i class="diag-beam"></i><i class="gold-grid"></i></div>
      <div class="bg bgB" :style="{ opacity: bgB }"></div>
      <div class="bg bgC" :style="{ opacity: bgC }"><i class="champagne-spot"></i><i class="gold-frame-pulse"></i><i class="sweep"></i><i class="sweep s2"></i></div>
      <div class="bokeh"><i v-for="(b, i) in bokeh" :key="i" :style="b"></i></div>
      <canvas ref="dustRef" class="cv dust"></canvas>

      <div class="layer villa" :class="{ active: villaAlpha > 0.05 }" :style="villaStyle">
        <div class="villa-motion">
          <img v-for="(src, i) in VILLA_IMAGES" :key="src" :src="src" alt="Farmhouse estate" class="slide" :class="{ show: i === villaIdx }" />
          <i class="light-glide"></i><i class="sun-flare"></i>
        </div>
        <div class="villa-polish"></div>
      </div>
      <canvas ref="sketchRef" class="cv sketch"></canvas>
      <div class="edge"></div>

      <div class="sc center intro" :class="introState">
        <span class="gold pre rv" style="--d:0s">The Reality About</span>
        <h1 class="gold main rv" style="--d:.2s">REAL ESTATE</h1>
        <i class="rule rv" style="--d:.55s"></i>
      </div>
      <div class="sc center" :class="st(0.18, 0.45)">
        <span class="kicker rv" style="--d:0s">The Legal</span>
        <h2 class="gold huge rv" style="--d:.18s">Farmland</h2>
        <p class="serif big rv" style="--d:.45s">Recommended by Doctors</p>
        <i class="rule rv" style="--d:.75s"></i>
      </div>
      <div class="sc why" :class="st(0.45, 0.72)">
        <div class="why-bg">
          <img v-for="(p, i) in points" :key="p.img" :src="p.img" :alt="p.t" :class="{ show: active === i }" />
        </div>
        <div class="why-head">
          <p class="why-sub rv" style="--d:0s">Why this farmhouse is best</p>
          <h2 class="why-title rv" style="--d:.15s">Where nature does the healing</h2>
        </div>
        <ul>
          <li v-for="(p, i) in points" :key="p.t" class="rv" :class="{ open: active === i }" :style="{ '--d': 0.28 + i * 0.1 + 's' }"
            tabindex="0" @mouseenter="active = i" @focus="active = i" @click="active = i">
            <b>{{ p.t }}</b>
            <span>{{ p.d }}</span>
          </li>
        </ul>
      </div>
      <div class="sc center" :class="seqDone && sp >= 0.72 ? 'on' : 'pre'">
        <span class="kicker rv" style="--d:0s">Signature estate living</span>
        <h2 class="gold huge rv" style="--d:.18s">Connect With Us</h2>
        <p class="serif rv" style="--d:.45s">Walk the estate, meet the team, and experience it firsthand.</p>
        <div class="ctas rv" style="--d:.72s">
          <a class="cta" :href="CTA_LINK" @click="$emit('cta')">Book a Private Visit</a>
          <a class="cta alt" :href="'tel:' + PHONE.replace(/\s/g, '')">{{ PHONE }}</a>
        </div>
      </div>
      <div class="cue" :class="{ show: seqDone && sp < 0.05 }"><i></i><span>Scroll</span></div>
      <i class="prog" :style="{ transform: `scaleX(${sp})` }"></i>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
defineEmits(['cta'])

const PHONE = '+91 00000 00000'
const CTA_LINK = '#contact'
const VILLA_IMAGES = ['/images/farm1.jpeg', '/images/farm2.jpeg', '/images/farm3.jpeg']
const points = [
  { img: '/images/why1.jpeg', t: 'Clean, oxygen-rich air', d: 'Far from city smoke and traffic, every breath here is fresh.' },
  { img: '/images/why2.jpeg', t: 'Silence that restores', d: 'Birdsong at dawn and starry nights let the mind slow down.' },
  { img: '/images/why3.jpeg', t: 'Living soil, natural water', d: 'Fertile grounds and clean groundwater, ready for your own harvest.' },
  { img: '/images/why4.jpeg', t: 'Room to live', d: 'Open spaces and wide skies for morning walks and long weekends.' },
]
/* [path, isGold] listed bottom to top: ground, walls, door, windows, roof, pool, trees */
const VILLA = [
  ['M100 560H1100', 0], ['M340 462V560M840 450V560M340 560H840', 0],
  ['M440 470V560M540 470V560M640 470V560M740 470V560', 0], ['M560 470H620V560H560Z', 0],
  ['M360 484H420V540H360ZM390 484V540M360 512H420', 0], ['M770 484H830V540H770ZM800 484V540M770 512H830', 0],
  ['M540 566H660M530 574H670M520 582H680', 0], ['M296 416H410M296 416V436', 0],
  ['M290 436C420 414 700 414 880 436C892 444 888 458 872 460C700 440 430 440 296 462C284 458 282 444 290 436Z', 1],
  ['M410 424V338M800 424V332', 0], ['M500 322V424M590 318V424M680 318V424M740 320V424', 0],
  ['M455 352H520V410H455ZM520 352V410M455 381H520', 0], ['M690 348H780V410H690ZM735 348V410M690 379H780', 0],
  ['M380 330C500 296 700 292 840 316C858 320 858 334 842 336C700 316 500 322 386 350C372 348 370 336 380 330Z', 1],
  ['M860 590H1040L1070 636H830Z', 1], ['M860 604H1040M850 620H1052', 0],
  ['M230 560C225 520 235 490 230 470M230 470q-40-10-70 20M230 470q40-10 70 20M230 470q-20-35-50-30M230 470q20-35 50-30', 0],
  ['M1010 560C1005 520 1015 490 1010 462M1010 462q-40-10-70 20M1010 462q40-10 70 20M1010 462q-20-35-50-30M1010 462q20-35 50-30', 0],
]

const active = ref(0)
const curtainRef = ref(null), sketchRef = ref(null), dustRef = ref(null), trackRef = ref(null)
const drag = ref(0), curtainGone = ref(false), introOn = ref(false), seqDone = ref(false)
const autoSketchT = ref(0), autoVillaT = ref(0), sp = ref(0), villaIdx = ref(0)
const clamp = (v) => Math.min(1, Math.max(0, v))
const dpr = () => Math.min(2, window.devicePixelRatio || 1)
const st = (a, b) => (!seqDone.value || sp.value < a ? 'pre' : sp.value < b ? 'on' : 'post')
const introState = computed(() => {
  if (!introOn.value) return 'pre'
  if (autoVillaT.value < 0.05 && sp.value < 0.04) return autoSketchT.value > 0 ? 'on up' : 'on'
  return 'post'
})
const villaAlpha = computed(() => autoVillaT.value * (1 - clamp((sp.value - 0.06) / 0.12)))
const villaStyle = computed(() => ({ opacity: villaAlpha.value, transform: `scale(${1.06 - 0.06 * autoVillaT.value})` }))
const bgA = computed(() => clamp((sp.value - 0.12) / 0.08) * (1 - clamp((sp.value - 0.43) / 0.06)))
const bgB = computed(() => clamp((sp.value - 0.43) / 0.06) * (1 - clamp((sp.value - 0.7) / 0.06)))
const bgC = computed(() => clamp((sp.value - 0.7) / 0.06))

const knot = computed(() => {
  const d = drag.value, c = 133 + d * 14, lw = 64 + d * 64, y = 112 + d * 22
  const mk = (s) => `M ${550 + s * 4} ${c} C ${550 + s * lw * 0.55} ${c - 58 + d * 22}, ${550 + s * lw * 1.45} ${c - 14 + d * 28}, ${550 + s * lw} ${c + 24 + d * 24} C ${550 + s * lw * 0.65} ${c + 46 + d * 18}, ${550 + s * 10} ${c + 14}, 550 ${c}`
  const tail = (s) => `M ${550 + s * 4} ${c + 6} C ${550 + s * (6 + d * 10)} ${c + 50}, ${550 + s * (16 + d * 40)} ${c + 80}, ${550 + s * (24 + d * 64)} ${c + 118 + d * 46}`
  return {
    c,
    ropes: [
      { d: `M -1500 ${y} L 20 ${y} C 190 ${142 + d * 70}, 360 ${150 + d * 54}, ${538 - d * 8} ${c}`, w: 7 },
      { d: `M 2600 ${y} L 1080 ${y} C 910 ${142 + d * 70}, 740 ${150 + d * 54}, ${562 + d * 8} ${c}`, w: 7 },
      { d: mk(-1), w: 8 }, { d: mk(1), w: 8 }, { d: tail(-1), w: 6 }, { d: tail(1), w: 6 },
    ],
    tassels: [
      { x: 526 - d * 64, y: c + 118 + d * 46, r: d * 8 },
      { x: 574 + d * 64, y: c + 118 + d * 46, r: -d * 8 },
    ],
  }
})

const bokeh = Array.from({ length: 16 }, (_, i) => ({
  left: ((i * 37) % 100) + '%', top: ((i * 53) % 100) + '%',
  width: 24 + ((i * 13) % 60) + 'px', height: 24 + ((i * 13) % 60) + 'px',
  animationDelay: -(i * 1.3) + 's', animationDuration: 9 + (i % 5) * 3 + 's',
}))

const toggleChrome = (hide) => [document.documentElement, document.body].forEach((el) => el.classList.toggle('immersive-landing', hide))
const lock = (on) => [document.documentElement, document.body].forEach((el) => (el.style.overflow = on ? 'hidden' : ''))
watch(seqDone, (d) => lock(!d))

let dragging = false, startX = 0, startY = 0, startDrag = 0
function dragStart(e) {
  dragging = true
  startX = e.clientX
  startY = e.clientY
  startDrag = drag.value
  e.currentTarget.setPointerCapture(e.pointerId)
}
function dragMove(e) {
  if (!dragging) return
  const travel = Math.max(240, Math.min(innerWidth, innerHeight) * 0.48)
  drag.value = clamp(startDrag + (Math.abs(e.clientY - startY) + Math.abs(e.clientX - startX) * 0.65) / travel)
}
function dragEnd() { dragging = false }
function onWheel(e) {
  if (curtainDoneFlag) return
  e.preventDefault()
  drag.value = clamp(drag.value + (Math.abs(e.deltaY) * (e.deltaMode === 1 ? 16 : 1)) / 700)
}

let de = 0, curtainDoneFlag = false, autoPlayStart = 0
function drawSide(ctx, W, H, time, open, side) {
  const half = W / 2, w = half * (1 - open * 0.86) + 3
  const dir = side === 0 ? 1 : -1, x0 = side === 0 ? 0 : W
  const inner = x0 + dir * w, flare = open * half * 0.1, a = side === 0 ? 0 : W - w
  const g = ctx.createLinearGradient(a, 0, a + w, 0)
  for (let i = 0; i <= 72; i++) {
    const t = i / 72
    const sway = Math.sin(time * 0.9 + t * 5 + side) * 0.22 * (1 - open * 0.6)
    const k = Math.pow(Math.sin(t * 18 * Math.PI + sway + (side ? 1.7 : 0)) * 0.5 + 0.5, 1.6)
    g.addColorStop(t, `hsl(350, ${72 + k * 16}%, ${5 + k * 34}%)`)
  }
  const edge = () => ctx.bezierCurveTo(inner, H * 0.4, inner - dir * flare * 0.2, H * 0.7, inner + dir * flare, H)
  ctx.fillStyle = g
  ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(inner, 0); edge(); ctx.lineTo(x0, H); ctx.closePath(); ctx.fill()
  ctx.strokeStyle = '#d9a93a'
  ctx.lineWidth = 3
  ctx.beginPath(); ctx.moveTo(inner, 0); edge(); ctx.stroke()
}
function drawCurtain(ctx, W, H, time, e) {
  const open = Math.pow(e, 0.86)
  drawSide(ctx, W, H, time, open, 0)
  drawSide(ctx, W, H, time, open, 1)
  const ph = H * 0.085, n = Math.ceil(W / 120), sw = W / n
  const pg = ctx.createLinearGradient(0, 0, 0, ph * 1.6)
  pg.addColorStop(0, '#2a0309'); pg.addColorStop(1, '#8e1226')
  ctx.shadowColor = 'rgba(0,0,0,.65)'; ctx.shadowBlur = 24
  ctx.fillStyle = pg
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, ph)
  for (let i = n - 1; i >= 0; i--) ctx.quadraticCurveTo((i + 0.5) * sw, ph * 1.7, i * sw, ph)
  ctx.closePath(); ctx.fill()
  ctx.shadowBlur = 0
  ctx.strokeStyle = '#e3b84b'; ctx.lineWidth = 2; ctx.stroke()
  ctx.globalCompositeOperation = 'screen'
  for (const cx of [0.3, 0.7]) {
    const s = ctx.createRadialGradient(W * cx, H * 0.12, 12, W * (cx + (cx < 0.5 ? 0.06 : -0.06)), H * 0.45, Math.max(W, H) * 0.55)
    s.addColorStop(0, 'rgba(255,224,178,.24)'); s.addColorStop(1, 'rgba(255,224,178,0)')
    ctx.fillStyle = s; ctx.fillRect(0, 0, W, H)
  }
  ctx.globalCompositeOperation = 'source-atop'
  const dg = ctx.createLinearGradient(0, 0, 0, H)
  dg.addColorStop(0, 'rgba(0,0,0,.45)'); dg.addColorStop(0.25, 'rgba(0,0,0,.02)')
  dg.addColorStop(0.78, 'rgba(0,0,0,.1)'); dg.addColorStop(1, 'rgba(0,0,0,.7)')
  ctx.fillStyle = dg; ctx.fillRect(0, 0, W, H)
  ctx.globalCompositeOperation = 'source-over'
}
function finishCurtain(now) {
  if (curtainDoneFlag) return
  curtainDoneFlag = true
  autoPlayStart = now
  setTimeout(() => (introOn.value = true), 250)
  setTimeout(() => (curtainGone.value = true), 750)
}

const dust = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + 0.5, v: Math.random() * 0.00005 + 0.00002, a: Math.random() * 6.28 }))
function setup(c) {
  const ctx = c.getContext('2d'), d = dpr()
  ctx.setTransform(d, 0, 0, d, 0, 0)
  ctx.clearRect(0, 0, innerWidth, innerHeight)
  return ctx
}
function drawDust(now) {
  if (!dustRef.value) return
  const ctx = setup(dustRef.value), W = innerWidth, H = innerHeight
  ctx.globalCompositeOperation = 'lighter'
  for (const p of dust) {
    p.y -= p.v * 16
    if (p.y < -0.02) { p.y = 1.02; p.x = Math.random() }
    const g = ctx.createRadialGradient(p.x * W, p.y * H, 0, p.x * W, p.y * H, p.r * 5)
    g.addColorStop(0, `rgba(255,218,95,${0.22 + 0.32 * Math.sin(now * 0.002 + p.a)})`)
    g.addColorStop(1, 'rgba(255,218,95,0)')
    ctx.fillStyle = g
    ctx.beginPath(); ctx.arc(p.x * W, p.y * H, p.r * 5, 0, 6.28); ctx.fill()
  }
  ctx.globalCompositeOperation = 'source-over'
}

let sk = null, skTotal = 0
function buildSketch() {
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  sk = VILLA.flatMap(([d, gold]) => d.split('M').filter(Boolean).map((s) => {
    el.setAttribute('d', 'M' + s)
    return { gold, p2d: new Path2D('M' + s), len: el.getTotalLength() }
  }))
  skTotal = sk.reduce((a, b) => a + b.len, 0)
}
function measure(ctx, x1, y1, x2, y2, p, feet) {
  if (p <= 0) return
  const x = x1 + (x2 - x1) * p, y = y1 + (y2 - y1) * p, flat = y1 === y2
  const mark = (mx, my, n) => {
    ctx.moveTo(mx - (flat ? 0 : n), my - (flat ? n : 0))
    ctx.lineTo(mx + (flat ? 0 : n), my + (flat ? n : 0))
  }
  ctx.strokeStyle = '#ffd86b'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(x1, y1); ctx.lineTo(x, y)
  mark(x1, y1, 11); mark(x, y, 11)
  for (let k = 1; k < 10 && k / 10 < p; k++) mark(x1 + ((x2 - x1) * k) / 10, y1 + ((y2 - y1) * k) / 10, 5)
  ctx.stroke()
  ctx.fillStyle = '#e3b84b'
  if (p < 1) ctx.fillRect(x - 9, y - 9, 18, 18)
  ctx.fillStyle = '#fff4c8'
  ctx.fillText(`${Math.round(feet * p)} ft`, flat ? (x1 + x2) / 2 : x1 - 40, flat ? y1 + 22 : (y1 + y2) / 2)
}
function renderSketch(t, villaReveal, scrollP) {
  if (!sketchRef.value || !sk) return
  const ctx = setup(sketchRef.value), W = innerWidth, H = innerHeight
  const fade = clamp(t * 20) * (1 - villaReveal) * (1 - clamp((scrollP - 0.05) / 0.1))
  if (t < 0.005 || fade < 0.01) return
  ctx.globalAlpha = fade * 0.55
  ctx.fillStyle = '#040508'
  ctx.fillRect(0, 0, W, H)
  const m = clamp(t / 0.38), h = clamp((t - 0.38) / 0.62)
  const s = Math.min(W / 1200, H / 700) * 0.96
  ctx.save()
  ctx.translate((W - 1200 * s) / 2, (H - 700 * s) / 2)
  ctx.scale(s, s)
  ctx.lineCap = ctx.lineJoin = 'round'
  ctx.font = '600 20px Montserrat, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.globalAlpha = fade * (h > 0 ? 0.35 : 0.9)
  ctx.strokeStyle = '#fff4c8'
  ctx.setLineDash([8, 8])
  ctx.strokeRect(340, 290, 500 * clamp(m * 3), 270 * clamp(m * 3))
  ctx.setLineDash([])
  ctx.fillStyle = '#ffd86b'
  ;[[340, 560], [840, 560], [840, 290], [340, 290]].forEach(([x, y], i) => {
    if (m > i * 0.08) { ctx.beginPath(); ctx.arc(x, y, 6, 0, 6.28); ctx.fill() }
  })
  ctx.globalAlpha = fade
  measure(ctx, 340, 662, 840, 662, clamp((m - 0.2) / 0.4), 50)
  measure(ctx, 130, 560, 130, 290, clamp((m - 0.55) / 0.4), 27)
  ctx.fillStyle = '#f0ca5d'
  ctx.fillText(h > 0 ? 'Building your home' : 'Taking measurements', 590, 262)
  let left = h * skTotal
  ctx.shadowColor = 'rgba(255,215,0,.55)'
  ctx.shadowBlur = 8
  for (const part of sk) {
    if (left <= 0) break
    const L = Math.min(part.len, left)
    left -= L
    ctx.setLineDash([part.len + 2, part.len + 2])
    ctx.lineDashOffset = part.len + 2 - L
    ctx.strokeStyle = part.gold ? '#ffd86b' : 'rgba(255,248,228,.92)'
    ctx.lineWidth = part.gold ? 2.6 : 1.9
    ctx.stroke(part.p2d)
  }
  ctx.restore()
}

let raf = 0, target = 0, smooth = 0
function onScroll() {
  const el = trackRef.value
  if (!el) return
  const r = el.getBoundingClientRect()
  target = clamp(-r.top / Math.max(1, r.height - innerHeight))
}
function loop(now) {
  if (!curtainGone.value) {
    if (!dragging && drag.value >= 0.88 && drag.value < 1) drag.value = Math.min(1, drag.value + 0.022)
    if (drag.value >= 1) finishCurtain(now)
    de += (drag.value - de) * 0.35
    if (curtainRef.value) drawCurtain(setup(curtainRef.value), innerWidth, innerHeight, now * 0.001, de)
  }
  if (curtainDoneFlag) {
    const t = (now - autoPlayStart) / 1000
    autoSketchT.value = clamp((t - 1.2) / 6)
    autoVillaT.value = clamp((t - 7.4) / 1.2)
    if (t >= 7.4) villaIdx.value = Math.floor((t - 7.4) / 2) % VILLA_IMAGES.length
    if (t >= 8.8 && !seqDone.value) seqDone.value = true
  }
  // intro ke time page hamesha top par rahe (reload par purani scroll position ignore)
  if (!seqDone.value) {
    if (window.scrollY) window.scrollTo(0, 0)
    target = smooth = 0
  }
  smooth += (target - smooth) * 0.24
  if (Math.abs(target - smooth) < 0.0005) smooth = target
  sp.value = smooth
  renderSketch(autoSketchT.value, autoVillaT.value, smooth)
  drawDust(now)
  raf = requestAnimationFrame(loop)
}
function resize() {
  const d = dpr()
  ;[curtainRef.value, sketchRef.value, dustRef.value].forEach((c) => {
    if (c) { c.width = innerWidth * d; c.height = innerHeight * d }
  })
}
onMounted(() => {
  toggleChrome(true)
  history.scrollRestoration = 'manual'
  window.scrollTo(0, 0)
  buildSketch()
  resize()
  lock(true)
  onScroll()
  window.addEventListener('resize', resize)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('wheel', onWheel, { passive: false })
  raf = requestAnimationFrame(loop)
})
onBeforeUnmount(() => {
  toggleChrome(false)
  lock(false)
  cancelAnimationFrame(raf)
  window.removeEventListener('resize', resize)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('wheel', onWheel)
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700;900&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Montserrat:wght@400;500;600&display=swap');
.track { position: relative; height: 480vh; width: 100vw; margin: 0 0 0 calc(50% - 50vw); padding: 0; background: #050507; color: #f6efe0; font-family: 'Montserrat', sans-serif; }
.stick { position: sticky; top: 0; height: 100vh; height: 100dvh; overflow: hidden; z-index: 50; }
.cv { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }
.void { position: absolute; inset: 0; overflow: hidden; background: radial-gradient(ellipse at 50% 45%, #241907 0%, #0b0905 60%, #030303 100%); }
.blue-grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(255,215,120,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,215,120,.05) 1px, transparent 1px); background-size: 56px 56px; mask-image: radial-gradient(circle, #000 30%, transparent 78%); -webkit-mask-image: radial-gradient(circle, #000 30%, transparent 78%); }
.breath { position: absolute; left: 50%; top: 46%; width: 80vmax; height: 80vmax; transform: translate(-50%, -50%); border-radius: 50%; background: radial-gradient(circle, rgba(255,205,100,.14), transparent 62%); filter: blur(40px); animation: spotPulse 6s ease-in-out infinite alternate; }

.curtain { position: fixed; inset: 0; z-index: 9999; overflow: hidden; user-select: none; touch-action: none; cursor: grab; }
.curtain.opened { pointer-events: none; transition: opacity .75s ease; opacity: 0; }
.tie-wrap { position: fixed; top: 50%; left: 50%; width: min(95vw, 1100px); height: 360px; z-index: 10001; pointer-events: none; filter: drop-shadow(0 10px 26px rgba(0,0,0,.78)); }
.knot-svg { width: 100%; height: 100%; display: block; overflow: visible; }
.knot-hit { position: absolute; left: 50%; top: 38%; transform: translate(-50%, -50%); width: 180px; height: 140px; padding: 0; border: 0; background: transparent; cursor: grab; pointer-events: auto; touch-action: none; }
.knot-hit:focus-visible { outline: 2px solid #ffe08a; outline-offset: 4px; border-radius: 12px; }
.pulse { transform-box: fill-box; transform-origin: center; animation: ring 2.2s ease-out infinite; }
@keyframes ring { from { transform: scale(.7); opacity: .9; } to { transform: scale(1.7); opacity: 0; } }
.hint { position: absolute; left: 50%; top: calc(180px - min(11.2vw, 130px) - 26px); transform: translateX(-50%); font-size: .7rem; letter-spacing: .2em; text-transform: uppercase; color: #f8e9b8; text-shadow: 0 2px 14px #000; pointer-events: none; white-space: nowrap; }

.layer { position: absolute; inset: 0; will-change: transform, opacity; transition: transform 1.6s cubic-bezier(.16,1,.3,1); }
.villa { z-index: 6; overflow: hidden; }
.villa-motion { position: relative; width: 100%; height: 100%; animation: villaCinema 16s cubic-bezier(.25,.1,.25,1) infinite alternate; }
.villa-motion img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; opacity: 0; transition: opacity .6s ease; filter: brightness(.92) saturate(1.14) contrast(1.06); }
.villa-motion img.show { opacity: 1; }
.light-glide { position: absolute; inset: 0; background: linear-gradient(112deg, transparent 22%, rgba(255,224,140,.2) 47%, rgba(255,248,210,.32) 50%, rgba(255,224,140,.18) 53%, transparent 78%); animation: lightSweep 5.5s ease-in-out infinite; pointer-events: none; }
.sun-flare { position: absolute; top: -15%; right: 12%; width: 55vmax; height: 55vmax; border-radius: 50%; background: radial-gradient(circle, rgba(255,232,165,.22), rgba(255,198,92,.06) 45%, transparent 70%); mix-blend-mode: screen; animation: flareDrift 8s ease-in-out infinite alternate; pointer-events: none; }
@keyframes villaCinema { 0% { transform: scale(1.03) translate3d(-1.5%,-.8%,0); } 50% { transform: scale(1.09) translate3d(.6%,.4%,0); } 100% { transform: scale(1.13) translate3d(1.6%,-.6%,0); } }
@keyframes lightSweep { 0% { transform: translateX(-90%); opacity: 0; } 25%, 75% { opacity: 1; } 100% { transform: translateX(90%); opacity: 0; } }
@keyframes flareDrift { from { transform: translate(-4%,2%) scale(.95); opacity: .7; } to { transform: translate(5%,-3%) scale(1.08); opacity: 1; } }
.villa-polish { position: absolute; inset: 0; background: radial-gradient(circle at 50% 42%, rgba(255,225,150,.08), transparent 62%), linear-gradient(to top, rgba(4,3,2,.56), transparent 34%, rgba(4,3,2,.22)); pointer-events: none; }
.dust { z-index: 4; }
.sketch { z-index: 7; }
.edge { position: absolute; inset: 0; z-index: 8; pointer-events: none; background: radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,.65) 100%); }

.bg { position: absolute; inset: 0; z-index: 1; overflow: hidden; pointer-events: none; }
.bgA { background: radial-gradient(circle at 25% 25%, #2b1e08 0%, #0d0a05 55%, #030303 100%); }
.diag-beam { position: absolute; inset: -40%; background: linear-gradient(125deg, transparent 36%, rgba(242,198,75,.13) 48%, rgba(255,236,175,.2) 50%, rgba(242,198,75,.11) 52%, transparent 64%); animation: beamDrift 9s ease-in-out infinite alternate; }
.gold-grid { position: absolute; inset: 0; background-image: linear-gradient(to right, rgba(223,180,62,.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(223,180,62,.06) 1px, transparent 1px); background-size: 72px 72px; mask-image: radial-gradient(circle at center, #000 35%, transparent 82%); -webkit-mask-image: radial-gradient(circle at center, #000 35%, transparent 82%); }
.rays { position: absolute; inset: -60%; background: conic-gradient(from 0deg, transparent 0 7%, rgba(255,220,130,.11) 9%, transparent 13% 32%, rgba(255,220,130,.08) 35%, transparent 39% 62%, rgba(255,220,130,.1) 65%, transparent 69%); animation: slowSpin2 48s linear infinite; mask-image: radial-gradient(circle, #000 20%, transparent 70%); -webkit-mask-image: radial-gradient(circle, #000 20%, transparent 70%); }
@keyframes slowSpin2 { to { transform: rotate(360deg); } }
@keyframes beamDrift { from { transform: translate(-6%,-4%) rotate(-2deg); } to { transform: translate(6%,4%) rotate(2deg); } }
.bgB { background: #0b0f0a; }
.bgC { background: radial-gradient(circle at 75% 22%, #362509 0%, #120d06 52%, #040303 100%); }
.champagne-spot { position: absolute; left: 50%; top: 50%; width: 92vmax; height: 92vmax; transform: translate(-50%,-50%); border-radius: 50%; background: radial-gradient(circle, rgba(255,222,118,.22), rgba(212,165,45,.08) 45%, transparent 70%); filter: blur(55px); animation: spotPulse 5.5s ease-in-out infinite alternate; }
.gold-frame-pulse { position: absolute; left: 50%; top: 50%; transform: translate(-50%,-50%); width: min(88vw,1140px); height: min(74vh,640px); border: 1px solid rgba(250,212,98,.34); box-shadow: 0 0 48px rgba(242,198,75,.14), inset 0 0 36px rgba(242,198,75,.08); }
.sweep { position: absolute; top: -20%; bottom: -20%; width: 28%; left: -40%; background: linear-gradient(100deg, transparent, rgba(255,226,140,.14), transparent); transform: skewX(-14deg); animation: sweepX 8s ease-in-out infinite; }
.sweep.s2 { animation-delay: -4s; opacity: .6; }
@keyframes sweepX { from { left: -40%; } to { left: 120%; } }
@keyframes spotPulse { from { transform: translate(-50%,-50%) scale(.94); opacity: .78; } to { transform: translate(-50%,-50%) scale(1.06); opacity: 1; } }
.bokeh { position: absolute; inset: 0; z-index: 2; pointer-events: none; overflow: hidden; }
.bokeh i { position: absolute; border-radius: 50%; background: radial-gradient(circle, rgba(255,222,130,.2), rgba(255,222,130,0) 70%); filter: blur(2px); animation: floatUp linear infinite; }
@keyframes floatUp { 0% { transform: translateY(40px) scale(.8); opacity: 0; } 25% { opacity: 1; } 100% { transform: translateY(-120px) scale(1.15); opacity: 0; } }

.gold { background: linear-gradient(110deg, #a87618 0%, #e7bc44 22%, #fff8cb 48%, #dfb238 75%, #a87618 100%); background-size: 220% auto; -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; animation: foil 4.5s linear infinite; filter: drop-shadow(0 4px 18px rgba(0,0,0,.85)); }
@keyframes foil { to { background-position: 220% center; } }
.kicker { display: block; font-size: .72rem; letter-spacing: .34em; text-transform: uppercase; color: #f0ca5d; }
.serif { font: italic 500 clamp(1.15rem,1.9vw,1.55rem)/1.55 'Cormorant Garamond', serif; color: #f8eed4; margin: 12px auto 0; max-width: 560px; }
.serif.big { font-size: clamp(1.55rem,3.1vw,2.5rem); letter-spacing: .04em; margin-top: 6px; max-width: none; }
.rule { display: block; width: min(240px,46vw); height: 1.5px; margin: 1.35rem auto 0; background: linear-gradient(90deg, transparent, #f0ca5d, #fff5be, #f0ca5d, transparent); }

.sc { position: absolute; inset: 0; z-index: 20; display: flex; flex-direction: column; justify-content: center; padding: 0 6vw; pointer-events: none; }
.sc.center { align-items: center; text-align: center; }
.sc.on { pointer-events: auto; }
.sc.intro { transition: transform 1s ease; pointer-events: none; }
.sc.intro.up { transform: translateY(-33vh) scale(.62); }
.rv { opacity: 0; transform: translateY(18px); transition: opacity .75s ease var(--d,0s), transform .85s cubic-bezier(.22,1,.36,1) var(--d,0s); }
.sc.on .rv { opacity: 1; transform: none; }
.sc.post .rv { opacity: 0; transform: translateY(-14px); transition: opacity .45s ease, transform .45s ease; }
h1, h2, p, ul { margin: 0; }
.pre { font: italic 600 clamp(1.4rem,2.8vw,2.3rem) 'Cormorant Garamond', serif; letter-spacing: .14em; padding: .1em .25em; }
.main { font: 900 clamp(2.4rem,6.6vw,5.6rem) 'Cinzel', serif; line-height: 1.06; letter-spacing: .12em; padding: 0 .2em; }
.huge { font: 900 clamp(2.2rem,5.5vw,4.7rem) 'Cinzel', serif; line-height: 1.08; letter-spacing: .08em; padding: .05em .2em; text-transform: uppercase; }
.mid { font: 700 clamp(1.55rem,3.3vw,2.7rem) 'Cinzel', serif; letter-spacing: .06em; padding: .1em .2em; margin: 10px 0 28px; max-width: 820px; }
.why { padding: 0; justify-content: space-between; color: #fffaf0; }
.why-bg { position: absolute; inset: 0; overflow: hidden; background: #0b0f0a; opacity: 0; transition: opacity .7s ease; }
.sc.on .why-bg { opacity: 1; }
.why-bg img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 66%; opacity: 0; transform: scale(1.07); transition: opacity .9s ease, transform 2.4s cubic-bezier(.16,1,.3,1); }
.why-bg img.show { opacity: 1; transform: none; }
.why-bg::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(8,14,8,.68), transparent 38%, transparent 52%, rgba(8,14,8,.9)); }
.why-head, .why ul { position: relative; z-index: 1; }
.why-head { padding: 7vh 6vw 0; text-shadow: 0 2px 18px rgba(0,0,0,.6); }
.why-sub { font: italic 600 clamp(1.05rem,1.6vw,1.35rem) 'Cormorant Garamond', serif; color: #ffe2a6; }
.why-title { font: 600 clamp(2.1rem,4.6vw,4rem)/1.08 'Cormorant Garamond', serif; max-width: 14ch; margin-top: 4px; }
.why ul { list-style: none; margin: 0; padding: 0 6vw 7vh; display: grid; grid-template-columns: repeat(4,1fr); gap: 28px; align-items: start; }
.why li.rv { min-height: 132px; border-top: 2px solid rgba(255,250,240,.3); padding-top: 16px; cursor: pointer; }
.why li.open { border-top-color: #f2c766; }
.why li:focus-visible { outline: 2px solid #ffe2a6; outline-offset: 6px; }
.why b { display: block; font: 700 clamp(1.15rem,1.7vw,1.55rem)/1.2 'Cormorant Garamond', serif; }
.why li.open b { color: #ffd982; }
.why li span { display: block; margin-top: 8px; font: 500 .9rem/1.6 'Montserrat', sans-serif; opacity: 0; transform: translateY(8px); transition: opacity .4s ease, transform .4s ease; }
.why li.open span { opacity: 1; transform: none; }
.ctas { display: flex; gap: 14px; flex-wrap: wrap; justify-content: center; margin-top: 28px; }
.cta { display: inline-block; padding: 14px 30px; border-radius: 999px; font: 700 .75rem 'Montserrat', sans-serif; letter-spacing: .16em; text-transform: uppercase; text-decoration: none; color: #181104; background: linear-gradient(110deg, #c99624, #f9dc7a, #fff3be, #c99624); background-size: 200% auto; animation: foil 3.8s linear infinite; box-shadow: 0 6px 24px rgba(231,188,68,.25); transition: transform .25s ease; }
.cta:hover { transform: translateY(-2px); }
.cta:focus-visible { outline: 2px solid #fff3be; outline-offset: 3px; }
.cta.alt { background: rgba(18,14,7,.82); color: #f6d36b; border: 1px solid rgba(231,188,68,.65); animation: none; }
.cue { position: fixed; bottom: 22px; left: 50%; transform: translateX(-50%) translateY(8px); z-index: 30; display: flex; flex-direction: column; align-items: center; gap: 6px; opacity: 0; pointer-events: none; transition: opacity .45s ease, transform .45s ease; }
.cue.show { opacity: .85; transform: translateX(-50%) translateY(0); }
.cue i { width: 1px; height: 24px; background: linear-gradient(to bottom, #f0ca5d, transparent); }
.cue span { font-size: .6rem; letter-spacing: .28em; text-transform: uppercase; color: #f6d882; }
.prog { position: fixed; top: 0; left: 0; right: 0; height: 2px; z-index: 9998; transform-origin: left center; background: linear-gradient(90deg, #a87618, #f9dc7a); pointer-events: none; }
@media (max-width: 768px) { .why ul { grid-template-columns: 1fr; gap: 10px; padding-bottom: 4vh; } .why li.rv { min-height: 0; padding-top: 9px; } .why li span { display: none; font-size: .8rem; margin-top: 4px; } .why li.open span { display: block; } }
@media (prefers-reduced-motion: reduce) { .bokeh i, .rays, .sweep, .diag-beam, .light-glide, .sun-flare, .villa-motion, .pulse { animation: none; } }
</style>

<style>
html.immersive-landing, body.immersive-landing { margin: 0 !important; padding: 0 !important; background: #050507 !important; }
body.immersive-landing { overflow-x: clip; }
body.immersive-landing header, body.immersive-landing nav, body.immersive-landing footer,
body.immersive-landing [class*="navbar"], body.immersive-landing [class*="header"], body.immersive-landing [class*="footer"] { display: none !important; height: 0 !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; }
body.immersive-landing main, body.immersive-landing #__nuxt, body.immersive-landing #app { margin: 0 !important; padding: 0 !important; min-height: 100vh !important; background: #050507 !important; }
</style>
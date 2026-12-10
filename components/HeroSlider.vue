<template>
  <section ref="trackRef" class="track">
    <!-- 1. LUXURY VELVET CURTAIN + GOLD ROPE KNOT -->
    <div v-if="!curtainGone" class="curtain" :class="{ opened: drag >= 1 }" :style="{ '--d': drag }">
      <canvas ref="curtainRef" class="cv"></canvas>

      <div
        class="tie-wrap"
        :style="{
          opacity: Math.max(0, 1 - drag * 1.12),
          transform: `translate(-50%, -50%) translateY(${drag * 30}px)`,
        }"
      >
        <svg class="knot-svg" viewBox="0 0 1100 360" aria-hidden="true">
          <defs>
            <linearGradient id="goldCord" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stop-color="#8b5e14" /><stop offset=".3" stop-color="#e3b84b" />
              <stop offset=".5" stop-color="#fff4c8" /><stop offset=".75" stop-color="#dfa936" />
              <stop offset="1" stop-color="#8b5e14" />
            </linearGradient>
            <linearGradient id="cordShadow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#fff6cf" /><stop offset=".5" stop-color="#d4a02e" />
              <stop offset="1" stop-color="#6f470c" />
            </linearGradient>
            <radialGradient id="beadSphere" cx=".35" cy=".28" r=".7">
              <stop offset="0" stop-color="#fffbe0" /><stop offset=".45" stop-color="#e5b842" />
              <stop offset=".82" stop-color="#9e6d16" /><stop offset="1" stop-color="#5a3a07" />
            </radialGradient>
          </defs>

          <ellipse cx="550" :cy="150 + drag * 18" rx="150" ry="20" fill="rgba(0,0,0,.35)" />

          <!-- twisted gold ropes -->
          <template v-for="(r, i) in knot.ropes" :key="i">
            <path :d="r.d" fill="none" stroke="#4a2f06" :stroke-width="r.w + 3" stroke-linecap="round" opacity=".5" />
            <path :d="r.d" fill="none" stroke="url(#goldCord)" :stroke-width="r.w" stroke-linecap="round" />
            <path :d="r.d" fill="none" stroke="#5a3808" :stroke-width="r.w" stroke-linecap="round" stroke-dasharray="1.6 5" opacity=".45" />
            <path :d="r.d" fill="none" stroke="#fff3c4" stroke-width="1.2" stroke-linecap="round" opacity=".55" transform="translate(0 -1.5)" />
          </template>

          <!-- center collar -->
          <g :transform="`translate(550 ${knot.c}) scale(${Math.max(0.8, 1 - drag * 0.15)} ${1 + drag * 0.2})`">
            <rect x="-16" y="-14" width="32" height="28" rx="12" fill="url(#cordShadow)" stroke="#fff5ca" stroke-width="1.2" />
            <path d="M-12 -4 Q0 4 12 -4" fill="none" stroke="#6d460b" stroke-width="2" stroke-linecap="round" />
            <path d="M-12 5 Q0 13 12 5" fill="none" stroke="#fff7d6" stroke-width="1.6" stroke-linecap="round" opacity=".85" />
          </g>

          <!-- glow hint -->
          <circle
            class="pulse"
            cx="550"
            :cy="knot.c"
            r="26"
            fill="none"
            stroke="#ffe08a"
            stroke-width="1.5"
            :opacity="Math.max(0, 1 - drag * 3)"
          />

          <!-- tassels -->
          <g v-for="(t, i) in knot.tassels" :key="'t' + i" :transform="`translate(${t.x} ${t.y}) rotate(${t.r})`">
            <circle cx="0" cy="10" r="10" fill="url(#beadSphere)" />
            <path d="M-8 20 H8 L10 31 H-10 Z" fill="url(#cordShadow)" />
            <g stroke="#e8be4c" stroke-width="1.9" stroke-linecap="round">
              <line v-for="k in [-8, -5, -2, 1, 4, 7]" :key="k" :x1="k" y1="31" :x2="k * 1.5" y2="88" />
            </g>
          </g>
        </svg>

        <button
          type="button"
          class="knot-hit"
          aria-label="Drag the knot to loosen and open the curtain"
          @pointerdown="dragStart"
          @pointermove="dragMove"
          @pointerup="dragEnd"
          @pointercancel="dragEnd"
        ></button>
      </div>

      <span class="hint" :style="{ opacity: Math.max(0, 1 - drag * 2.4) }">
        Drag knot to loosen &amp; open
      </span>
    </div>

    <div class="stick">
      <div class="void"><i class="blue-grid"></i><i class="breath"></i></div>

      <!-- BACKGROUNDS FOR SLIDES A, B, C -->
      <div class="bg bgA" :style="{ opacity: bgA }">
        <i class="rays"></i><i class="diag-beam"></i><i class="gold-grid"></i>
      </div>
      <div class="bg bgB" :style="{ opacity: bgB }">
        <i class="bronze-wave"></i><i class="bronze-wave w2"></i><i class="gold-arc"></i><i class="gold-arc a2"></i>
      </div>
      <div class="bg bgC" :style="{ opacity: bgC }">
        <i class="champagne-spot"></i><i class="gold-frame-pulse"></i><i class="sweep"></i><i class="sweep s2"></i>
      </div>

      <div class="bokeh"><i v-for="(b, i) in bokeh" :key="i" :style="b"></i></div>

      <canvas ref="dustRef" class="cv dust"></canvas>

      <!-- VILLA REVEAL (Auto plays like a cinematic video right after sketch finishes) -->
      <div class="layer villa" :class="{ active: villaAlpha > 0.05 }" :style="villaStyle">
        <div class="villa-motion">
          <img :src="villaSrc" alt="Luxury estate" @error="nextVilla" />
          <i class="light-glide"></i>
          <i class="sun-flare"></i>
        </div>
        <div class="villa-polish"></div>
      </div>

      <!-- BLUEPRINT SKETCH (Auto-draws completely after curtain opens) -->
      <canvas ref="sketchRef" class="cv sketch"></canvas>
      <div class="edge"></div>

      <!-- INTRO TITLE -->
      <div class="sc center" :class="introState">
        <span class="gold pre rv" style="--d:0s">The Reality About</span>
        <h1 class="gold main rv" style="--d:.2s">REAL ESTATE</h1>
        <i class="rule rv" style="--d:.55s"></i>
      </div>

      <!-- SLIDE A: FARMLAND -->
      <div class="sc center" :class="st(0.18, 0.45)">
        <span class="kicker rv" style="--d:0s">The doctor’s prescription</span>
        <h2 class="gold huge rv" style="--d:.18s">Farmland</h2>
        <p class="serif big rv" style="--d:.45s">Recommended by Doctors</p>
        <i class="rule rv" style="--d:.75s"></i>
      </div>

      <!-- SLIDE B: WHY THIS FARMHOUSE IS BEST -->
      <div class="sc why" :class="st(0.45, 0.72)">
        <span class="kicker rv" style="--d:0s">Why this farmhouse is best</span>
        <h2 class="gold mid rv" style="--d:.15s">Where Nature Does The Healing</h2>
        <ul>
          <li v-for="(p, i) in points" :key="p.t" class="rv" :style="{ '--d': 0.28 + i * 0.14 + 's' }">
            <b>{{ p.t }}</b>
            <span>{{ p.d }}</span>
          </li>
        </ul>
      </div>

      <!-- SLIDE C: CONNECT WITH US -->
      <div class="sc center" :class="seqDone && sp >= 0.72 ? 'on' : 'pre'">
        <span class="kicker rv" style="--d:0s">Signature estate living</span>
        <h2 class="gold huge rv" style="--d:.18s">Connect With Us</h2>
        <p class="serif rv" style="--d:.45s">
          Walk the estate, meet the team, and experience it firsthand.
        </p>
        <div class="ctas rv" style="--d:.72s">
          <a class="cta" :href="CTA_LINK" @click="$emit('cta')">Book a Private Visit</a>
          <a class="cta alt" :href="'tel:' + PHONE.replace(/\s/g, '')">{{ PHONE }}</a>
        </div>
      </div>

      <div class="cue" :class="{ show: seqDone && sp < 0.05 }">
        <i></i><span>Scroll</span>
      </div>
      <i class="prog" :style="{ transform: `scaleX(${sp})` }"></i>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'

defineEmits(['cta'])

/* ---- EDIT THESE ---- */
const PHONE = '+91 00000 00000'
const CTA_LINK = '#contact'
const VILLA_IMAGES = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=92',
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2000&q=92',
]
const points = [
  { t: 'Clean, oxygen-rich air', d: 'Far from city smoke and traffic, every breath here is fresh.' },
  { t: 'Silence that restores', d: 'Birdsong at dawn and starry nights let the mind slow down.' },
  { t: 'Living soil, natural water', d: 'Fertile grounds and clean groundwater, ready for your own harvest.' },
  { t: 'Room to live', d: 'Open spaces and wide skies for morning walks and long weekends.' },
]

/* [svg path, isGold] in a 1200x700 box */
const VILLA = [
  ['M100 560H1100', 0], ['M340 462V560M840 450V560M340 560H840', 0],
  ['M290 436C420 414 700 414 880 436C892 444 888 458 872 460C700 440 430 440 296 462C284 458 282 444 290 436Z', 1],
  ['M410 424V338M800 424V332', 0],
  ['M380 330C500 296 700 292 840 316C858 320 858 334 842 336C700 316 500 322 386 350C372 348 370 336 380 330Z', 1],
  ['M500 322V424M590 318V424M680 318V424M740 320V424', 0], ['M440 470V560M540 470V560M640 470V560M740 470V560', 0],
  ['M560 470H620V560H560Z', 0], ['M296 416H410M296 416V436', 0],
  ['M455 352H520V410H455ZM520 352V410M455 381H520', 0], ['M690 348H780V410H690ZM735 348V410M690 379H780', 0],
  ['M360 484H420V540H360ZM390 484V540M360 512H420', 0], ['M770 484H830V540H770ZM800 484V540M770 512H830', 0],
  ['M540 566H660M530 574H670M520 582H680', 0],
  ['M860 590H1040L1070 636H830Z', 1], ['M860 604H1040M850 620H1052', 0],
  ['M230 560C225 520 235 490 230 470M230 470q-40-10-70 20M230 470q40-10 70 20M230 470q-20-35-50-30M230 470q20-35 50-30', 0],
  ['M1010 560C1005 520 1015 490 1010 462M1010 462q-40-10-70 20M1010 462q40-10 70 20M1010 462q-20-35-50-30M1010 462q20-35 50-30', 0],
  ['M340 640H840M340 632V648M840 632V648', 1],
]

const curtainRef = ref(null), sketchRef = ref(null), dustRef = ref(null), trackRef = ref(null)
const drag = ref(0), curtainGone = ref(false)
const introOn = ref(false)
const seqDone = ref(false)
const autoSketchT = ref(0)
const autoVillaT = ref(0)
const sp = ref(0)

const villaIdx = ref(0)
const villaSrc = computed(() => VILLA_IMAGES[villaIdx.value])
const nextVilla = () => { if (villaIdx.value < VILLA_IMAGES.length - 1) villaIdx.value++ }

const clamp = (v) => Math.min(1, Math.max(0, v))
const dpr = () => Math.min(2, window.devicePixelRatio || 1)

/* Scroll-triggered slides start AFTER the automatic intro sequence finishes */
const st = (a, b) => (!seqDone.value || sp.value < a ? 'pre' : sp.value < b ? 'on' : 'post')

/* Intro title shows when curtain opens, and fades out as the blueprint sketch starts drawing */
const introState = computed(() => {
  if (!introOn.value) return 'pre'
  if (autoSketchT.value < 0.15 && sp.value < 0.04) return 'on'
  return 'post'
})

/* Villa appears automatically after sketch completes, then fades out smoothly when user scrolls to Slide A */
const villaAlpha = computed(() => {
  const scrollOut = 1 - clamp((sp.value - 0.06) / 0.12)
  return autoVillaT.value * scrollOut
})

const villaStyle = computed(() => {
  return {
    opacity: villaAlpha.value,
    transform: `scale(${1.06 - 0.06 * autoVillaT.value})`,
  }
})

const bgA = computed(() => clamp((sp.value - 0.12) / 0.08) * (1 - clamp((sp.value - 0.43) / 0.06)))
const bgB = computed(() => clamp((sp.value - 0.43) / 0.06) * (1 - clamp((sp.value - 0.70) / 0.06)))
const bgC = computed(() => clamp((sp.value - 0.70) / 0.06))

/* ---------- gold rope knot geometry ---------- */
const knot = computed(() => {
  const d = drag.value, c = 133 + d * 14, lw = 64 + d * 64
  const mk = (s) => `M ${550 + s * 4} ${c} C ${550 + s * lw * 0.55} ${c - 58 + d * 22}, ${550 + s * lw * 1.45} ${c - 14 + d * 28}, ${550 + s * lw} ${c + 24 + d * 24} C ${550 + s * lw * 0.65} ${c + 46 + d * 18}, ${550 + s * 10} ${c + 14}, 550 ${c}`
  const tail = (s) => `M ${550 + s * 4} ${c + 6} C ${550 + s * (6 + d * 10)} ${c + 50}, ${550 + s * (16 + d * 40)} ${c + 80}, ${550 + s * (24 + d * 64)} ${c + 118 + d * 46}`
  return {
    c,
    ropes: [
      { d: `M 20 ${112 + d * 22} C 190 ${142 + d * 70}, 360 ${150 + d * 54}, ${538 - d * 8} ${c}`, w: 7 },
      { d: `M 1080 ${112 + d * 22} C 910 ${142 + d * 70}, 740 ${150 + d * 54}, ${562 + d * 8} ${c}`, w: 7 },
      { d: mk(-1), w: 8 }, { d: mk(1), w: 8 },
      { d: tail(-1), w: 6 }, { d: tail(1), w: 6 },
    ],
    tassels: [
      { x: 526 - d * 64, y: c + 118 + d * 46, r: d * 8 },
      { x: 574 + d * 64, y: c + 118 + d * 46, r: -d * 8 },
    ],
  }
})

const bokeh = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37 % 100) + '%', top: (i * 53 % 100) + '%',
  width: 24 + (i * 13 % 60) + 'px', height: 24 + (i * 13 % 60) + 'px',
  animationDelay: -(i * 1.3) + 's', animationDuration: 9 + (i % 5) * 3 + 's',
}))

/* Permanently remove external navbar, footer & their white space while this page is active */
function toggleChrome(hide) {
  document.documentElement.classList.toggle('immersive-landing', hide)
  document.body.classList.toggle('immersive-landing', hide)
}

function lock(on) {
  document.documentElement.style.overflow = on ? 'hidden' : ''
  document.body.style.overflow = on ? 'hidden' : ''
}
watch(seqDone, (d) => lock(!d))

/* ---------- proportional knot drag ---------- */
let dragging = false
let startX = 0
let startY = 0
let startDrag = 0

function dragStart(e) {
  dragging = true
  startX = e.clientX
  startY = e.clientY
  startDrag = drag.value
  e.currentTarget.setPointerCapture(e.pointerId)
}

function dragMove(e) {
  if (!dragging) return
  const dx = e.clientX - startX
  const dy = e.clientY - startY
  const travel = Math.max(240, Math.min(innerWidth, innerHeight) * 0.48)
  const pull = Math.max(0, dy) + Math.abs(dx) * 0.65
  drag.value = clamp(startDrag + pull / travel)
}

function dragEnd() {
  dragging = false
}

/* ---------- premium velvet curtain ---------- */
let de = 0
let curtainDoneFlag = false
let autoPlayStart = 0

function drawSide(ctx, W, H, time, open, side) {
  const half = W / 2
  const w = half * (1 - open * 0.86) + 3
  const dir = side === 0 ? 1 : -1
  const x0 = side === 0 ? 0 : W
  const inner = x0 + dir * w
  const flare = open * half * 0.1
  const a = side === 0 ? 0 : W - w
  const folds = 9, N = folds * 8
  const g = ctx.createLinearGradient(a, 0, a + w, 0)
  for (let i = 0; i <= N; i++) {
    const t = i / N
    const sway = Math.sin(time * 0.9 + t * 5 + side) * 0.22 * (1 - open * 0.6)
    const s = Math.sin(t * folds * Math.PI * 2 + sway + (side ? 1.7 : 0))
    const k = Math.pow(s * 0.5 + 0.5, 1.6)
    g.addColorStop(t, `hsl(350, ${72 + k * 16}%, ${5 + k * 34}%)`)
  }
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.moveTo(x0, 0)
  ctx.lineTo(inner, 0)
  ctx.bezierCurveTo(inner, H * 0.4, inner - dir * flare * 0.2, H * 0.7, inner + dir * flare, H)
  ctx.lineTo(x0, H)
  ctx.closePath()
  ctx.fill()
  // gold braid on leading edge
  ctx.strokeStyle = '#d9a93a'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(inner, 0)
  ctx.bezierCurveTo(inner, H * 0.4, inner - dir * flare * 0.2, H * 0.7, inner + dir * flare, H)
  ctx.stroke()
}

function drawCurtain(ctx, W, H, time, e) {
  const open = Math.pow(e, 0.86)
  drawSide(ctx, W, H, time, open, 0)
  drawSide(ctx, W, H, time, open, 1)

  // scalloped pelmet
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

  // theatrical spot glow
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

/* ---------- gold dust ---------- */
const dust = Array.from({ length: 70 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: Math.random() * 1.6 + 0.5,
  v: Math.random() * 0.00005 + 0.00002,
  a: Math.random() * 6.28,
}))
function drawDust(now) {
  const c = dustRef.value
  if (!c) return
  const d = dpr(), W = innerWidth, H = innerHeight
  const ctx = c.getContext('2d')
  ctx.setTransform(d, 0, 0, d, 0, 0)
  ctx.clearRect(0, 0, W, H)
  ctx.globalCompositeOperation = 'lighter'
  for (const p of dust) {
    p.y -= p.v * 16
    if (p.y < -0.02) { p.y = 1.02; p.x = Math.random() }
    const al = 0.22 + 0.32 * Math.sin(now * 0.002 + p.a)
    const g = ctx.createRadialGradient(p.x * W, p.y * H, 0, p.x * W, p.y * H, p.r * 5)
    g.addColorStop(0, `rgba(255,218,95,${al})`)
    g.addColorStop(1, 'rgba(255,218,95,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(p.x * W, p.y * H, p.r * 5, 0, 6.28)
    ctx.fill()
  }
  ctx.globalCompositeOperation = 'source-over'
}

/* ---------- blueprint sketch (Auto-drawn completely without scrolling) ---------- */
let sk = null, skTotal = 0
function buildSketch() {
  const ns = 'http://www.w3.org/2000/svg'
  sk = VILLA.flatMap(([d, gold]) => d.split('M').filter(Boolean).map((s) => ({ s: 'M' + s, gold })))
    .map(({ s, gold }) => {
      const el = document.createElementNS(ns, 'path')
      el.setAttribute('d', s)
      return { gold, el, p2d: new Path2D(s), len: el.getTotalLength() }
    })
  skTotal = sk.reduce((a, b) => a + b.len, 0)
}

function renderSketch(t, villaReveal, scrollP) {
  const c = sketchRef.value
  if (!c || !sk) return
  const d = dpr(), W = innerWidth, H = innerHeight
  const ctx = c.getContext('2d')
  ctx.setTransform(d, 0, 0, d, 0, 0)
  ctx.clearRect(0, 0, W, H)

  const fade = clamp(t * 6) * (1 - villaReveal * 0.92) * (1 - clamp((scrollP - 0.05) / 0.1))
  if (t < 0.005 || fade < 0.01) return

  ctx.globalAlpha = fade * 0.55
  ctx.fillStyle = '#040508'
  ctx.fillRect(0, 0, W, H)

  ctx.save()
  ctx.globalAlpha = fade
  const s = Math.min(W / 1200, H / 700) * 0.96
  const ox = (W - 1200 * s) / 2
  const oy = (H - 700 * s) / 2
  ctx.translate(ox, oy)
  ctx.scale(s, s)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  let left = t * skTotal
  for (const sp2 of sk) {
    if (left <= 0) break
    const L = Math.min(sp2.len, left)
    left -= L
    ctx.setLineDash([sp2.len + 2, sp2.len + 2])
    ctx.lineDashOffset = sp2.len + 2 - L
    ctx.strokeStyle = sp2.gold ? '#ffd86b' : 'rgba(255,248,228,.92)'
    ctx.lineWidth = sp2.gold ? 2.6 : 1.9
    ctx.shadowColor = 'rgba(255,215,0,.55)'
    ctx.shadowBlur = 8
    ctx.stroke(sp2.p2d)
  }
  ctx.restore()
}

/* ---------- main loop ---------- */
let raf = 0, target = 0, smooth = 0

function onScroll() {
  const el = trackRef.value
  if (!el) return
  const r = el.getBoundingClientRect()
  target = clamp(-r.top / Math.max(1, r.height - innerHeight))
}

function loop(now) {
  if (!curtainGone.value) {
    if (!dragging && drag.value >= 0.88 && drag.value < 1) {
      drag.value = Math.min(1, drag.value + 0.022)
    }
    if (drag.value >= 1) finishCurtain(now)
    de += (drag.value - de) * 0.35

    const c = curtainRef.value
    if (c) {
      const d = dpr(), W = innerWidth, H = innerHeight
      const ctx = c.getContext('2d')
      ctx.setTransform(d, 0, 0, d, 0, 0)
      ctx.clearRect(0, 0, W, H)
      drawCurtain(ctx, W, H, now * 0.001, de)
    }
  }

  /* Automatic timeline after curtain opens:
     0.0s - 1.5s : "The Reality About REAL ESTATE" title holds
     1.5s - 4.7s : Blueprint sketch draws itself completely (0 -> 1)
     4.4s - 6.0s : Real Villa photo fades in over the completed sketch with video-like motion
     6.2s+       : Unlocks scroll so user can explore the remaining slides */
  if (curtainDoneFlag && autoPlayStart > 0) {
    const elapsed = (now - autoPlayStart) / 1000
    autoSketchT.value = clamp((elapsed - 1.5) / 3.2)
    autoVillaT.value = clamp((elapsed - 4.4) / 1.6)
    if (elapsed >= 6.2 && !seqDone.value) {
      seqDone.value = true
    }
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
    if (c) {
      c.width = innerWidth * d
      c.height = innerHeight * d
    }
  })
}

onMounted(() => {
  toggleChrome(true)
  buildSketch()
  resize()
  lock(true)
  onScroll()
  window.addEventListener('resize', resize)
  window.addEventListener('scroll', onScroll, { passive: true })
  raf = requestAnimationFrame(loop)
})

onBeforeUnmount(() => {
  toggleChrome(false)
  lock(false)
  cancelAnimationFrame(raf)
  window.removeEventListener('resize', resize)
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700;900&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Montserrat:wght@400;500;600&display=swap');

.track { position: relative; height: 480vh; background: #050507; color: #f6efe0; font-family: 'Montserrat', sans-serif; margin: 0; padding: 0; }
.stick { position: sticky; top: 0; height: 100vh; height: 100dvh; overflow: hidden; z-index: 50; }
.cv { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }
.void { position: absolute; inset: 0; overflow: hidden; background: radial-gradient(ellipse at 50% 45%, #241907 0%, #0b0905 60%, #030303 100%); }

.blue-grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(255,215,120,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,215,120,.05) 1px, transparent 1px); background-size: 56px 56px; mask-image: radial-gradient(circle, #000 30%, transparent 78%); -webkit-mask-image: radial-gradient(circle, #000 30%, transparent 78%); }
.breath { position: absolute; left: 50%; top: 46%; width: 80vmax; height: 80vmax; transform: translate(-50%, -50%); border-radius: 50%; background: radial-gradient(circle, rgba(255,205,100,.14), transparent 62%); filter: blur(40px); animation: spotPulse 6s ease-in-out infinite alternate; }

/* Curtain + knot */
.curtain { position: fixed; inset: 0; z-index: 9999; overflow: hidden; user-select: none; touch-action: none; }
.curtain.opened { pointer-events: none; transition: opacity .75s ease; opacity: 0; }

.tie-wrap {
  position: fixed;
  top: 50%;
  left: 50%;
  width: min(95vw, 1100px);
  height: 360px;
  z-index: 10001;
  pointer-events: none;
  filter: drop-shadow(0 10px 26px rgba(0, 0, 0, 0.78));
}
.knot-svg { width: 100%; height: 100%; display: block; overflow: visible; }

.knot-hit {
  position: absolute;
  left: 50%;
  top: 38%;
  transform: translate(-50%, -50%);
  width: 180px;
  height: 140px;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: grab;
  pointer-events: auto;
  touch-action: none;
}
.knot-hit:active { cursor: grabbing; }
.knot-hit:focus-visible { outline: 2px solid #ffe08a; outline-offset: 4px; border-radius: 12px; }

.pulse { transform-box: fill-box; transform-origin: center; animation: ring 2.2s ease-out infinite; }
@keyframes ring { from { transform: scale(.7); opacity: .9; } to { transform: scale(1.7); opacity: 0; } }

.hint {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10002;
  font-size: .7rem;
  letter-spacing: .24em;
  text-transform: uppercase;
  color: #f8e9b8;
  text-shadow: 0 2px 14px rgba(0, 0, 0, .95);
  pointer-events: none;
  white-space: nowrap;
}

/* Villa reveal (Video-like cinematic motion) */
.layer { position: absolute; inset: 0; will-change: transform, opacity; transition: transform 1.6s cubic-bezier(.16, 1, .3, 1); }
.villa { z-index: 6; overflow: hidden; }
.villa-motion {
  position: relative;
  width: 100%;
  height: 100%;
  animation: villaCinema 16s cubic-bezier(.25, .1, .25, 1) infinite alternate;
}
.villa-motion img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: brightness(.92) saturate(1.14) contrast(1.06);
}
.light-glide {
  position: absolute;
  inset: 0;
  background: linear-gradient(112deg, transparent 22%, rgba(255, 224, 140, 0.2) 47%, rgba(255, 248, 210, 0.32) 50%, rgba(255, 224, 140, 0.18) 53%, transparent 78%);
  animation: lightSweep 5.5s ease-in-out infinite;
  pointer-events: none;
}
.sun-flare {
  position: absolute;
  top: -15%;
  right: 12%;
  width: 55vmax;
  height: 55vmax;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 232, 165, 0.22), rgba(255, 198, 92, 0.06) 45%, transparent 70%);
  mix-blend-mode: screen;
  animation: flareDrift 8s ease-in-out infinite alternate;
  pointer-events: none;
}
@keyframes villaCinema {
  0% { transform: scale(1.03) translate3d(-1.5%, -0.8%, 0); }
  50% { transform: scale(1.09) translate3d(0.6%, 0.4%, 0); }
  100% { transform: scale(1.13) translate3d(1.6%, -0.6%, 0); }
}
@keyframes lightSweep {
  0% { transform: translateX(-90%); opacity: 0; }
  25% { opacity: 1; }
  75% { opacity: 1; }
  100% { transform: translateX(90%); opacity: 0; }
}
@keyframes flareDrift {
  from { transform: translate(-4%, 2%) scale(0.95); opacity: 0.7; }
  to { transform: translate(5%, -3%) scale(1.08); opacity: 1; }
}
.villa-polish {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 50% 42%, rgba(255, 225, 150, 0.08), transparent 62%),
    linear-gradient(to top, rgba(4, 3, 2, 0.56), transparent 34%, rgba(4, 3, 2, 0.22));
  pointer-events: none;
}
.dust { z-index: 4; }
.sketch { z-index: 7; }
.edge { position: absolute; inset: 0; z-index: 8; pointer-events: none; background: radial-gradient(ellipse at center, transparent 55%, rgba(0, 0, 0, .65) 100%); }

/* ============ BACKGROUNDS FOR SLIDES A, B, C ============ */
.bg { position: absolute; inset: 0; z-index: 1; overflow: hidden; pointer-events: none; }

.bgA { background: radial-gradient(circle at 25% 25%, #2b1e08 0%, #0d0a05 55%, #030303 100%); }
.diag-beam {
  position: absolute;
  inset: -40%;
  background: linear-gradient(125deg, transparent 36%, rgba(242, 198, 75, 0.13) 48%, rgba(255, 236, 175, 0.2) 50%, rgba(242, 198, 75, 0.11) 52%, transparent 64%);
  animation: beamDrift 9s ease-in-out infinite alternate;
}
.gold-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(223, 180, 62, 0.06) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(223, 180, 62, 0.06) 1px, transparent 1px);
  background-size: 72px 72px;
  mask-image: radial-gradient(circle at center, #000 35%, transparent 82%);
  -webkit-mask-image: radial-gradient(circle at center, #000 35%, transparent 82%);
}
.rays {
  position: absolute;
  inset: -60%;
  background: conic-gradient(from 0deg, transparent 0 7%, rgba(255,220,130,.11) 9%, transparent 13% 32%, rgba(255,220,130,.08) 35%, transparent 39% 62%, rgba(255,220,130,.1) 65%, transparent 69%);
  animation: slowSpin2 48s linear infinite;
  mask-image: radial-gradient(circle, #000 20%, transparent 70%);
  -webkit-mask-image: radial-gradient(circle, #000 20%, transparent 70%);
}
@keyframes slowSpin2 { to { transform: rotate(360deg); } }
@keyframes beamDrift {
  from { transform: translate(-6%, -4%) rotate(-2deg); }
  to { transform: translate(6%, 4%) rotate(2deg); }
}

.bgB { background: linear-gradient(160deg, #070605 0%, #1c1407 48%, #090704 100%); }
.bronze-wave {
  position: absolute;
  left: -15%;
  right: -15%;
  bottom: -25%;
  height: 75%;
  border-radius: 45% 55% 0 0;
  background: radial-gradient(ellipse at 50% 0%, rgba(232, 182, 64, 0.22), rgba(145, 102, 22, 0.06) 55%, transparent 75%);
  filter: blur(24px);
  animation: waveSway 7.5s ease-in-out infinite alternate;
}
.bronze-wave.w2 { bottom: -35%; height: 65%; opacity: .7; animation-duration: 11s; animation-direction: alternate-reverse; }
.gold-arc {
  position: absolute;
  left: 50%;
  top: 50%;
  width: min(86vmin, 760px);
  height: min(86vmin, 760px);
  transform: translate(-50%, -50%);
  border-radius: 50%;
  border: 1px dashed rgba(242, 198, 75, 0.24);
  animation: slowSpin 36s linear infinite;
}
.gold-arc.a2 { width: min(62vmin, 540px); height: min(62vmin, 540px); border-style: solid; border-color: rgba(242,198,75,.14); animation-direction: reverse; animation-duration: 52s; }
@keyframes waveSway {
  from { transform: translateX(-3%) scaleY(0.95); }
  to { transform: translateX(3%) scaleY(1.06); }
}
@keyframes slowSpin {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}

.bgC { background: radial-gradient(circle at 75% 22%, #362509 0%, #120d06 52%, #040303 100%); }
.champagne-spot {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 92vmax;
  height: 92vmax;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 222, 118, 0.22), rgba(212, 165, 45, 0.08) 45%, transparent 70%);
  filter: blur(55px);
  animation: spotPulse 5.5s ease-in-out infinite alternate;
}
.gold-frame-pulse {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: min(88vw, 1140px);
  height: min(74vh, 640px);
  border: 1px solid rgba(250, 212, 98, 0.34);
  box-shadow: 0 0 48px rgba(242, 198, 75, 0.14), inset 0 0 36px rgba(242, 198, 75, 0.08);
}
.sweep { position: absolute; top: -20%; bottom: -20%; width: 28%; left: -40%; background: linear-gradient(100deg, transparent, rgba(255,226,140,.14), transparent); transform: skewX(-14deg); animation: sweepX 8s ease-in-out infinite; }
.sweep.s2 { animation-delay: -4s; opacity: .6; }
@keyframes sweepX { from { left: -40%; } to { left: 120%; } }
@keyframes spotPulse {
  from { transform: translate(-50%, -50%) scale(0.94); opacity: 0.78; }
  to { transform: translate(-50%, -50%) scale(1.06); opacity: 1; }
}

/* Floating bokeh */
.bokeh { position: absolute; inset: 0; z-index: 2; pointer-events: none; overflow: hidden; }
.bokeh i { position: absolute; border-radius: 50%; background: radial-gradient(circle, rgba(255,222,130,.20), rgba(255,222,130,0) 70%); filter: blur(2px); animation: floatUp linear infinite; }
@keyframes floatUp {
  0% { transform: translateY(40px) scale(.8); opacity: 0; }
  25% { opacity: 1; }
  100% { transform: translateY(-120px) scale(1.15); opacity: 0; }
}

/* Gold foil + typography */
.gold {
  background: linear-gradient(110deg, #a87618 0%, #e7bc44 22%, #fff8cb 48%, #dfb238 75%, #a87618 100%);
  background-size: 220% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  animation: foil 4.5s linear infinite;
  filter: drop-shadow(0 4px 18px rgba(0, 0, 0, 0.85));
}
@keyframes foil { to { background-position: 220% center; } }

.kicker { display: block; font-size: .72rem; letter-spacing: .34em; text-transform: uppercase; color: #f0ca5d; }
.serif { font: italic 500 clamp(1.15rem, 1.9vw, 1.55rem)/1.55 'Cormorant Garamond', serif; color: #f8eed4; margin: 12px auto 0; max-width: 560px; }
.serif.big { font-size: clamp(1.55rem, 3.1vw, 2.5rem); letter-spacing: .04em; margin-top: 6px; max-width: none; }
.rule { display: block; width: min(240px, 46vw); height: 1.5px; margin: 1.35rem auto 0; background: linear-gradient(90deg, transparent, #f0ca5d, #fff5be, #f0ca5d, transparent); }

/* Scenes */
.sc { position: absolute; inset: 0; z-index: 20; display: flex; flex-direction: column; justify-content: center; padding: 0 6vw; pointer-events: none; }
.sc.center { align-items: center; text-align: center; }
.sc.on { pointer-events: auto; }

.rv { opacity: 0; transform: translateY(18px); transition: opacity .75s ease var(--d, 0s), transform .85s cubic-bezier(.22, 1, .36, 1) var(--d, 0s); }
.sc.on .rv { opacity: 1; transform: none; }
.sc.post .rv { opacity: 0; transform: translateY(-14px); transition: opacity .45s ease, transform .45s ease; }

h1, h2, p, ul { margin: 0; }
.pre { font: italic 600 clamp(1.4rem, 2.8vw, 2.3rem) 'Cormorant Garamond', serif; letter-spacing: .14em; padding: .1em .25em; }
.main { font: 900 clamp(2.4rem, 6.6vw, 5.6rem) 'Cinzel', serif; line-height: 1.06; letter-spacing: .12em; padding: 0 .2em; }
.huge { font: 900 clamp(2.2rem, 5.5vw, 4.7rem) 'Cinzel', serif; line-height: 1.08; letter-spacing: .08em; padding: .05em .2em; text-transform: uppercase; }
.mid { font: 700 clamp(1.55rem, 3.3vw, 2.7rem) 'Cinzel', serif; letter-spacing: .06em; padding: .1em .2em; margin: 10px 0 28px; max-width: 820px; }

.why { max-width: 1040px; margin: 0 auto; }
.why ul { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(2, 1fr); gap: 22px 44px; }
.why li {
  border-left: 2px solid #e7bc44;
  padding: 14px 18px;
  background: linear-gradient(135deg, rgba(28, 21, 9, 0.78), rgba(10, 8, 5, 0.65));
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
}
.why b { display: block; font: 700 1.1rem 'Cinzel', serif; color: #f6d36b; margin-bottom: 5px; }
.why li span { font: 500 1.15rem/1.5 'Cormorant Garamond', serif; color: #f7edd4; }

.ctas { display: flex; gap: 14px; flex-wrap: wrap; justify-content: center; margin-top: 28px; }
.cta {
  display: inline-block;
  padding: 14px 30px;
  border-radius: 999px;
  font: 700 .75rem 'Montserrat', sans-serif;
  letter-spacing: .16em;
  text-transform: uppercase;
  text-decoration: none;
  color: #181104;
  background: linear-gradient(110deg, #c99624, #f9dc7a, #fff3be, #c99624);
  background-size: 200% auto;
  animation: foil 3.8s linear infinite;
  box-shadow: 0 6px 24px rgba(231, 188, 68, 0.25);
  transition: transform .25s ease;
}
.cta:hover { transform: translateY(-2px); }
.cta:focus-visible { outline: 2px solid #fff3be; outline-offset: 3px; }
.cta.alt {
  background: rgba(18, 14, 7, 0.82);
  color: #f6d36b;
  border: 1px solid rgba(231, 188, 68, 0.65);
  animation: none;
}

/* Cue & progress */
.cue { position: fixed; bottom: 22px; left: 50%; transform: translateX(-50%) translateY(8px); z-index: 30; display: flex; flex-direction: column; align-items: center; gap: 6px; opacity: 0; pointer-events: none; transition: opacity .45s ease, transform .45s ease; }
.cue.show { opacity: .85; transform: translateX(-50%) translateY(0); }
.cue i { width: 1px; height: 24px; background: linear-gradient(to bottom, #f0ca5d, transparent); }
.cue span { font-size: .6rem; letter-spacing: .28em; text-transform: uppercase; color: #f6d882; }

.prog { position: fixed; top: 0; left: 0; right: 0; height: 2px; z-index: 9998; transform-origin: left center; background: linear-gradient(90deg, #a87618, #f9dc7a); pointer-events: none; }

@media (max-width: 768px) {
  .why ul { grid-template-columns: 1fr; gap: 16px; }
}

@media (prefers-reduced-motion: reduce) {
  .bokeh i, .rays, .sweep, .bronze-wave, .gold-arc, .diag-beam, .light-glide, .sun-flare, .villa-motion, .pulse { animation: none; }
}
</style>

<style>
html.immersive-landing,
body.immersive-landing {
  margin: 0 !important;
  padding: 0 !important;
  background: #050507 !important;
}

/* Completely remove navbar, header, footer & their reserved layout height */
body.immersive-landing header,
body.immersive-landing nav,
body.immersive-landing footer,
body.immersive-landing [class*="navbar"],
body.immersive-landing [class*="header"],
body.immersive-landing [class*="footer"] {
  display: none !important;
  height: 0 !important;
  min-height: 0 !important;
  margin: 0 !important;
  padding: 0 !important;
}

/* Remove any top/bottom spacing left by layout wrappers */
body.immersive-landing main,
body.immersive-landing #__nuxt,
body.immersive-landing #app {
  margin: 0 !important;
  padding: 0 !important;
  min-height: 100vh !important;
  background: #050507 !important;
}
</style>
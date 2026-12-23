<template>
  <section ref="track" class="track">
    <div v-if="!gone" class="curtain" :class="{ opened: drag >= 1 }" @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up">
      <canvas ref="curtainRef" class="cv"></canvas>
      <div class="tie-wrap" :style="{ opacity: Math.max(0, 1 - drag * 1.12), transform: `translate(-50%, -50%) translateY(${drag * 30}px)` }">
        <svg class="knot-svg" viewBox="0 0 1100 360" aria-hidden="true">
          <defs>
            <linearGradient id="goldCord" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stop-color="#8b5e14" /><stop offset=".3" stop-color="#e3b84b" /><stop offset=".5" stop-color="#fff4c8" /><stop offset=".75" stop-color="#dfa936" /><stop offset="1" stop-color="#8b5e14" />
            </linearGradient>
            <linearGradient id="cordShadow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#fff6cf" /><stop offset=".5" stop-color="#d4a02e" /><stop offset="1" stop-color="#6f470c" />
            </linearGradient>
            <radialGradient id="beadSphere" cx=".35" cy=".28" r=".7">
              <stop offset="0" stop-color="#fffbe0" /><stop offset=".45" stop-color="#e5b842" /><stop offset=".82" stop-color="#9e6d16" /><stop offset="1" stop-color="#5a3a07" />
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
        <span class="hint"><span class="hint-wide">Drag or scroll to open</span><span class="hint-touch">Tap or swipe to open</span></span>
      </div>
    </div>

    <div class="stick">
      <div class="layer villa" :class="{ live: villaT > 0 }" :style="{ opacity: villaAlpha }" @click="nextVilla">
        <div class="villa-motion">
          <picture
            v-for="(src, i) in VILLA_IMAGES"
            :key="src"
            :class="{
              show: i === villaIdx,
              prev: hasCycled && i === (villaIdx + VILLA_IMAGES.length - 1) % VILLA_IMAGES.length
            }"
          >
            <source media="(max-width: 768px) and (orientation: portrait)" :srcset="`${src}-phone.jpg`" />
            <img
              :src="`${src}.jpg`"
              alt="Luxury farmhouse estate"
              loading="eager"
              decoding="sync"
              fetchpriority="high"
            />
          </picture>
        </div>
      </div>
      <div v-if="villaT > 0.6 && villaAlpha > 0.4" class="villa-steps" aria-hidden="true">
        <i v-for="(src, i) in VILLA_IMAGES" :key="src" :class="{ now: i === villaIdx, done: i < villaIdx }"></i>
      </div>
      <canvas ref="sketchRef" class="cv sketch"></canvas>

      <!-- INTRO: Reality About Real Estate, then the subtitle under it -->
      <div class="sc" :class="intro">
        <h1 class="gold intro-title rv">Reality About Real Estate</h1>
        <span class="pre-title rv" style="transition-delay: .6s">Upgrade Your Real Estate Portfolio<br />with the Finest Farmlands</span>
      </div>

      <!-- FARMLAND (updated copy & scroll reveal) -->
      <div class="sc farm" :class="st(FARM, CARDS)">
        <span class="kicker rv">Verified & Clear Title</span>
        <h2 class="gold huge rv" style="transition-delay: .15s">Farmland</h2>
        <p class="serif big rv" style="transition-delay: .38s">Wellness & Legacy Living <span class="recommended-highlight">Recommended by Doctors</span></p>
        <i class="rule rv" style="transition-delay: .65s"></i>
      </div>

      <!-- DOCTORS RECOMMENDED FARMHOUSES (long stay) -->
      <div class="wc" :class="st(CARDS, MAP)">
        <div class="top">
          <p class="sub">Where Nature Does The Healing</p>
          <h2>Doctors Recommended Farmhouses</h2>
        </div>
        <ul>
          <li v-for="(p, i) in points" :key="p.t" :style="{ '--d': 0.05 + i * 0.08 + 's' }">
            <article>
              <div class="pic">
                <div class="shot" role="img" :aria-label="p.t" :style="{ backgroundImage: `url(${url(p.id)}), url(${p.local})` }"></div>
              </div>
              <div class="txt">
                <b>{{ p.t }}</b>
                <span>{{ p.d }}</span>
              </div>
            </article>
          </li>
        </ul>
      </div>

      <div class="locations" :class="st(MAP, 1.01)">
        <div class="locations-top">
          <span class="kicker">Prime locations</span>
          <h2>Explore Our Locations</h2>
        </div>
        <div class="locations-layout">
          <div class="map-pane">
            <IndiaLocationMap
              :locations="locations"
              :active-loc="activeLocation"
              large
              :visible="st(MAP, 1.01) === 'on'"
              @focus="activeLocation = $event"
            />
          </div>
          <LocationSpotlight class="place-pane" :location="activePlace" />
          <div class="location-badges">
            <button
              v-for="location in locations"
              :key="location.key"
              type="button"
              :class="{ now: location.key === activeLocation }"
              @mouseenter="activeLocation = location.key"
              @focus="activeLocation = location.key"
              @click="activeLocation = location.key"
            >{{ location.name }}</button>
          </div>
          <div class="loc-grid">
            <div
              v-for="(location, i) in locations"
              :key="location.key"
              class="loc-card"
              :class="{ now: location.key === activeLocation }"
              :style="{ '--i': i }"
              tabindex="0"
              role="button"
              :aria-label="`Highlight ${location.name} on the map`"
              @mouseenter="activeLocation = location.key"
              @focusin="activeLocation = location.key"
              @click="activeLocation = location.key"
              @keydown.enter.prevent="activeLocation = location.key"
              @keydown.space.prevent="activeLocation = location.key"
            >
              <img :src="location.img" :alt="`${location.place}, ${location.name}`" loading="eager" decoding="async" draggable="false" />
              <span class="loc-name">{{ location.name }}</span>
            </div>
          </div>
        </div>
        <PhotoCredits class="location-credits" />
      </div>

      <a v-if="seqDone && sp < 0.03" href="#connect" class="cue">Jump to Bottom <span aria-hidden="true">↓</span></a>
      <i class="prog" :style="{ transform: `scaleX(${sp})` }"></i>
    </div>
    <ConsultationTabs :visible="seqDone" />
  </section>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { locations } from '~/data/locations'

// 3:2 evening photos; -phone is the lighter file for phones
const VILLA_IMAGES = [
  '/images/villas/evening-1-terrace',
  '/images/villas/evening-2-farmhouse',
  '/images/villas/evening-3-courtyard',
]
const VILLA_SECONDS = 5
// Unsplash photos; if one fails to load, your local image shows instead
const url = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&crop=entropy&q=75&w=1080&h=1800`
const points = [
  { id: '1762539683985-de22c1e2358f', local: '/images/why1.jpeg', t: 'Clean, oxygen-rich air', d: 'Far from city smoke and traffic, every breath here is fresh.' },
  { id: '1562276400-da9c38382068', local: '/images/why2.jpeg', t: 'Silence that restores', d: 'Birdsong at dawn and starry nights let the mind slow down.' },
  { id: '1560493676-04071c5f467b', local: '/images/why3.jpeg', t: 'Living soil, natural water', d: 'Fertile grounds and clean groundwater, ready for your own harvest.' },
  { id: '1708010395770-f0d0aee784ac', local: '/images/why4.jpeg', t: 'Room to live', d: 'Open spaces and wide skies for morning walks and long weekends.' },
]
const VILLA = [
  ['M100 560H1100', 0], ['M340 462V560M840 450V560M340 560H840', 0],
  ['M440 470V560M540 470V560M640 470V560M740 470V560', 0], ['M560 470H620V560H560Z', 0],
  ['M360 484H420V540H360ZM390 484V540M360 512H420', 0], ['M770 484H830V540H770ZM800 484V540M770 512H830', 0],
  ['M290 436C420 414 700 414 880 436C892 444 888 458 872 460C700 440 430 440 296 462C284 458 282 444 290 436Z', 1],
  ['M410 424V338M800 424V332M500 322V424M590 318V424M680 318V424M740 320V424', 0],
  ['M455 352H520V410H455ZM690 348H780V410H690ZM735 348V410', 0],
  ['M380 330C500 296 700 292 840 316C858 320 858 334 842 336C700 316 500 322 386 350C372 348 370 336 380 330Z', 1],
  ['M860 590H1040L1070 636H830Z', 1],
  ['M230 560C225 520 235 490 230 470M230 470q-40-10-70 20M230 470q40-10 70 20M230 470q-20-35-50-30M230 470q20-35 50-30', 0],
  ['M1010 560C1005 520 1015 490 1010 462M1010 462q-40-10-70 20M1010 462q40-10 70 20M1010 462q-20-35-50-30M1010 462q20-35 50-30', 0],
]

const curtainRef = ref(null), sketchRef = ref(null), track = ref(null)
const drag = ref(0), gone = ref(false), introOn = ref(false), seqDone = ref(false)
const sketchT = ref(0), villaT = ref(0), sp = ref(0), villaIdx = ref(0), hasCycled = ref(false)
const activeLocation = ref(locations[0].key)
const activePlace = computed(() => locations.find((l) => l.key === activeLocation.value))
// Scroll progress at which each section starts. The track is 330vh, so 0.1 is 23vh of scrolling.
// Phones use a shorter 240vh track, so 0.1 is 14vh there and each section changes after a short swipe.
const PHONE = '(max-width: 768px) and (orientation: portrait)'
const phone = ref(false)
const FARM = 0.04
const CARDS = computed(() => (phone.value ? 0.18 : 0.13))
const MAP = computed(() => (phone.value ? 0.46 : 0.43))
// Scrolling through the map section highlights the locations one by one.
// A location picked by hand stays until the scroll reaches the next one.
const mapStep = computed(() => Math.min(locations.length - 1, Math.max(0, Math.floor(((sp.value - MAP.value) / (1 - MAP.value)) * locations.length))))
watch(mapStep, (i) => { activeLocation.value = locations[i].key })
let villaSkip = 0
const nextVilla = () => {
  if (villaT.value < 1 || !opened) return
  const t = (performance.now() - opened) / 1000 - 7.4 + villaSkip
  villaSkip += VILLA_SECONDS - (t % VILLA_SECONDS)
}
const clamp = (v) => Math.min(1, Math.max(0, v))
const st = (a, b) => (!seqDone.value || sp.value < a ? 'pre' : sp.value < b ? 'on' : 'post')
const intro = computed(() => (!introOn.value ? 'pre' : villaT.value < 0.05 && sp.value < 0.03 ? (sketchT.value > 0 ? 'on up' : 'on') : 'post'))
const villaAlpha = computed(() => villaT.value * (1 - clamp((sp.value - 0.015) / 0.04)))
const lock = (on) => [document.documentElement, document.body].forEach((el) => (el.style.overflow = on ? 'hidden' : ''))
const chrome = (on) => [document.documentElement, document.body].forEach((el) => el.classList.toggle('immersive-landing', on))
watch(seqDone, (d) => lock(!d))

let phoneQuery = null
const syncPhone = () => { phone.value = phoneQuery.matches }
let from = null, raf = 0, opened = 0, smooth = 0, sk = [], total = 0
const down = (e) => { from = { x: e.clientX, y: e.clientY, d: drag.value }; e.currentTarget.setPointerCapture(e.pointerId) }
const move = (e) => {
  if (!from) return
  const travel = Math.max(240, Math.min(innerWidth, innerHeight) * 0.48)
  drag.value = clamp(from.d + (Math.abs(e.clientY - from.y) + Math.abs(e.clientX - from.x) * 0.65) / travel)
}
const up = (e) => {
  // a tap opens the curtain too
  if (from && e.type === 'pointerup' && Math.hypot(e.clientX - from.x, e.clientY - from.y) < 8) drag.value = Math.max(drag.value, 0.88)
  from = null
}
const wheel = (e) => { if (!opened) { e.preventDefault(); drag.value = clamp(drag.value + Math.abs(e.deltaY) / 700) } }

function setup(c) {
  const d = Math.min(2, window.devicePixelRatio || 1), W = innerWidth, H = innerHeight
  if (c.width !== Math.round(W * d) || c.height !== Math.round(H * d)) { c.width = W * d; c.height = H * d }
  const ctx = c.getContext('2d')
  ctx.setTransform(d, 0, 0, d, 0, 0)
  ctx.clearRect(0, 0, W, H)
  return ctx
}
let de = 0, jumped = false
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
function renderSketch() {
  const ctx = setup(sketchRef.value), W = innerWidth, H = innerHeight, t = sketchT.value
  const fade = clamp(t * 20) * (1 - villaT.value) * (1 - clamp((sp.value - 0.015) / 0.04))
  if (fade < 0.01) return
  const tall = H > W
  // phones: the drawing is 1000 units wide (100 to 1100), so fit all of it
  const s = tall ? W / 1060 : Math.min(W / 1200, H / 700) * 0.96
  ctx.save()
  ctx.translate(tall ? W / 2 - 600 * s : (W - 1200 * s) / 2, tall ? H * 0.65 - 450 * s : (H - 700 * s) / 2 + H * 0.05)
  ctx.scale(s, s)
  ctx.globalAlpha = fade
  ctx.font = `600 ${tall ? 32 : 20}px Montserrat, sans-serif`
  ctx.textAlign = 'center'
  ctx.fillStyle = '#f0ca5d'
  let left = t * total
  for (const part of sk) {
    if (left <= 0) break
    const L = Math.min(part.len, left)
    left -= L
    ctx.setLineDash([part.len + 2, part.len + 2])
    ctx.lineDashOffset = part.len + 2 - L
    ctx.strokeStyle = part.gold ? '#ffd86b' : '#fff8e4'
    ctx.lineWidth = (part.gold ? 2.6 : 1.9) * (tall ? 1.8 : 1)
    ctx.stroke(part.p2d)
  }
  ctx.restore()
}
function loop(now) {
  if (!gone.value) {
    if (!from && drag.value >= 0.88 && drag.value < 1) drag.value = Math.min(1, drag.value + 0.022)
    if (drag.value >= 1 && !opened) {
      opened = now
      setTimeout(() => (introOn.value = true), 250)
      setTimeout(() => (gone.value = true), 750)
    }
    de += (drag.value - de) * 0.35
    if (curtainRef.value) drawCurtain(setup(curtainRef.value), innerWidth, innerHeight, now * 0.001, de)
  }
  if (opened) {
    const t = (now - opened) / 1000
    sketchT.value = clamp((t - 1.2) / 6)
    villaT.value = clamp((t - 7.4) / 1.2)
    if (t >= 7.4) {
      const nextIdx = Math.floor((t - 7.4 + villaSkip) / VILLA_SECONDS) % VILLA_IMAGES.length
      if (nextIdx !== villaIdx.value) hasCycled.value = true
      villaIdx.value = nextIdx
    }
    if (t >= 8.8) seqDone.value = true
    if (!jumped && t >= 7.4 + VILLA_SECONDS * VILLA_IMAGES.length) {
      jumped = true
      if (sp.value < 0.05) {
        const el = track.value
        window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top + 0.07 * (el.offsetHeight - innerHeight), behavior: 'smooth' })
      }
    }
  }
  let target = 0
  if (seqDone.value) {
    const r = track.value.getBoundingClientRect()
    target = clamp(-r.top / Math.max(1, r.height - innerHeight))
  } else if (window.scrollY) window.scrollTo(0, 0)
  smooth += (target - smooth) * 0.24
  sp.value = smooth
  renderSketch()
  raf = requestAnimationFrame(loop)
}
onMounted(() => {
  phoneQuery = matchMedia(PHONE)
  syncPhone()
  phoneQuery.addEventListener('change', syncPhone)
  chrome(true)
  history.scrollRestoration = 'manual'
  window.scrollTo(0, 0)
  lock(true)
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  sk = VILLA.flatMap(([d, gold]) => d.split('M').filter(Boolean).map((s) => {
    el.setAttribute('d', 'M' + s)
    return { gold, p2d: new Path2D('M' + s), len: el.getTotalLength() }
  }))
  total = sk.reduce((a, b) => a + b.len, 0)
  window.addEventListener('wheel', wheel, { passive: false })
  raf = requestAnimationFrame(loop)
})
onBeforeUnmount(() => {
  chrome(false)
  lock(false)
  cancelAnimationFrame(raf)
  phoneQuery?.removeEventListener('change', syncPhone)
  window.removeEventListener('wheel', wheel)
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@700;900&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,500;1,600&family=Montserrat:wght@500;700&display=swap');
.track { position: relative; height: 330vh; width: 100vw; margin-left: calc(50% - 50vw); background: #050507; color: #f6efe0; font-family: 'Montserrat', sans-serif; }
.stick { position: sticky; top: 0; height: 100vh; height: 100dvh; overflow: hidden; z-index: 50; background: radial-gradient(ellipse at 50% 45%, #2b1e08, #030303 75%); }
.cv, .layer { position: absolute; inset: 0; width: 100%; height: 100%; }
.cv { pointer-events: none; display: block; }
.curtain { position: fixed; inset: 0; z-index: 9999; overflow: hidden; user-select: none; touch-action: none; cursor: grab; }
.curtain.opened { pointer-events: none; transition: opacity .75s ease; opacity: 0; }
.tie-wrap { position: fixed; top: 50%; left: 50%; width: min(95vw, 1100px); height: 360px; z-index: 10001; pointer-events: none; filter: drop-shadow(0 10px 26px rgba(0,0,0,.78)); }
.knot-svg { width: 100%; height: 100%; display: block; overflow: visible; }
.knot-hit { position: absolute; left: 50%; top: 38%; transform: translate(-50%, -50%); width: 180px; height: 140px; padding: 0; border: 0; background: transparent; cursor: grab; pointer-events: auto; touch-action: none; }
.knot-hit:focus-visible { outline: 2px solid #ffe08a; outline-offset: 4px; border-radius: 12px; }
.pulse { transform-box: fill-box; transform-origin: center; animation: ring 2.2s ease-out infinite; }
@keyframes ring { from { transform: scale(.7); opacity: .9; } to { transform: scale(1.7); opacity: 0; } }
.hint { position: absolute; left: 50%; top: calc(180px - min(11.2vw, 130px) - 26px); transform: translateX(-50%); font-size: .7rem; letter-spacing: .2em; text-transform: uppercase; color: #f8e9b8; text-shadow: 0 2px 14px #000; pointer-events: none; white-space: nowrap; }
.villa { z-index: 6; overflow: hidden; }
.villa-motion { position: relative; width: 100%; height: 100%; }
.villa-motion picture { position: absolute; inset: 0; overflow: hidden; opacity: 0; }
.villa-motion img { width: 100%; height: 100%; object-fit: cover; }
.villa-motion .prev { opacity: 1; z-index: 1; }
.villa-motion .show { opacity: 1; z-index: 2; }
/* right to left: the next photo pushes the last one out */
.live .show { animation: slide-in 1.2s cubic-bezier(.65, 0, .2, 1) both; }
.live .prev { animation: slide-out 1.2s cubic-bezier(.65, 0, .2, 1) both; }
.live .show img, .live .prev img { animation: camera 6.4s cubic-bezier(.3, .3, .4, 1) both; }
@keyframes slide-in { from { transform: translateX(100%); } to { transform: none; } }
@keyframes slide-out { from { transform: none; } to { transform: translateX(-100%); } }
/* like a video shot: starts close, then pulls back until the whole farmhouse is in frame */
@keyframes camera { from { transform: translateZ(0) translateX(3%) scale(1.18); } to { transform: none; } }
.sketch { z-index: 7; }
.sc { position: absolute; inset: 0; z-index: 20; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 6vw; pointer-events: none; transition: transform 1s; }
.sc.up { transform: translateY(-33vh) scale(.62); }
.rv { opacity: 0; transform: translateY(18px); transition: opacity .7s, transform .8s; }
.on .rv { opacity: 1; transform: none; }
.sc:not(.on) .rv { transition-delay: 0s !important; }
h1, h2, p { margin: 0; }
h1, h2 { font: 900 clamp(2.1rem, 6vw, 5.2rem)/1.1 'Cinzel', serif; letter-spacing: .08em; text-transform: uppercase; }
.gold { background: linear-gradient(110deg, #a87618, #e7bc44 25%, #fff8cb 50%, #dfb238 75%, #a87618); -webkit-background-clip: text; background-clip: text; color: transparent; }
.pre-title, .serif { font: italic 600 clamp(1.3rem, 2.8vw, 2.3rem) 'Cormorant Garamond', serif; color: #f8eed4; }
.kicker { font-size: .72rem; letter-spacing: .34em; text-transform: uppercase; color: #f0ca5d; }
.prog { position: fixed; top: 0; left: 0; right: 0; height: 2px; z-index: 9998; transform-origin: left; background: #f9dc7a; }
.wc { position: absolute; inset: 0; z-index: 20; box-sizing: border-box; display: flex; flex-direction: column; justify-content: center; gap: 4vh; padding: 5vh 5vw; pointer-events: none; color: #fffaf0; background: radial-gradient(ellipse at 50% 0%, #1d3020, #0a100b 70%); opacity: 0; transition: opacity .6s ease; }
.wc.on { opacity: 1; pointer-events: auto; }
.wc .top { text-align: center; }
.wc .sub { margin: 0; font: italic 600 clamp(1rem, 1.6vw, 1.35rem) 'Cormorant Garamond', serif; color: #ffe2a6; }
.wc h2 { margin: 4px 0 0; font: 600 clamp(1.7rem, 4vw, 3.4rem)/1.1 'Cormorant Garamond', serif; }
.wc ul { list-style: none; margin: 0; padding: 0; flex: 1; min-height: 0; max-height: 540px; width: 100%; max-width: 1280px; align-self: center; display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: 100%; gap: 20px; perspective: 1200px; }
.wc li { min-height: 0; opacity: 0; transform: translateY(70px) rotateX(22deg) scale(.9); transition: opacity .5s ease, transform .5s ease; }
.wc.on li { opacity: 1; transform: none; transition: opacity .45s ease var(--d), transform .6s cubic-bezier(.22, 1, .36, 1) var(--d); }
.wc article { height: 100%; display: flex; flex-direction: column; overflow: hidden; border-radius: 18px; background: #132016; border: 1px solid rgba(242, 199, 102, .3); box-shadow: 0 18px 40px rgba(0, 0, 0, .45); transition: transform .35s ease, border-color .35s ease; }
.wc article:hover, .wc article:active { transform: translateY(-8px); border-color: #f2c766; }
.wc .pic { position: relative; flex: 1; min-height: 0; overflow: hidden; }
.wc .pic .shot { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transform: scale(1.3); transition: transform .9s cubic-bezier(.16, 1, .3, 1); }
.wc.on .pic .shot { transform: none; transition-delay: var(--d); }
.wc.on article:hover .shot { transform: scale(1.08); transition-delay: 0s; }
.wc .pic::after { content: ''; position: absolute; inset: 0; background: linear-gradient(105deg, transparent 35%, rgba(255, 240, 200, .45) 50%, transparent 65%); transform: translateX(-110%); }
.wc.on .pic::after { transform: translateX(110%); transition: transform .8s ease calc(var(--d) + .3s); }
.wc .txt { padding: 14px 16px 18px; }
.wc b { display: block; font: 700 clamp(1.05rem, 1.6vw, 1.45rem)/1.2 'Cormorant Garamond', serif; color: #ffd982; }
.wc span { display: block; margin-top: 6px; font: 500 .85rem/1.5 'Montserrat', sans-serif; color: #e9e4d6; }

.locations {
  position: absolute;
  inset: 0;
  z-index: 20;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: clamp(18px, 3vh, 34px);
  padding: clamp(28px, 5vh, 64px) clamp(24px, 5vw, 72px);
  overflow-y: auto;
  pointer-events: none;
  opacity: 0;
  background: radial-gradient(ellipse at 18% 40%, #243226, #09100c 72%);
  color: #fffaf0;
  transition: opacity .6s ease;
}

.locations.on { opacity: 1; pointer-events: auto; }
.locations-top { text-align: center; }
.locations-top h2 { margin-top: 8px; font: 600 clamp(2rem, 4vw, 3.8rem)/1 'Cormorant Garamond', serif; }
.locations-layout { flex: 1; min-height: 0; width: 100%; max-width: 1240px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); grid-template-rows: minmax(0, 1fr) auto; align-items: center; gap: 18px clamp(20px, 3vw, 48px); }
.place-pane { min-height: 300px; max-height: 620px; }
.location-badges { grid-column: 1 / -1; display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
.location-badges button { min-height: 42px; padding: 10px 20px; border: 1px solid rgba(240,202,93,.5); border-radius: 999px; background: rgba(18,24,18,.8); color: #f8eed4; font: 600 .86rem/1 'Montserrat', sans-serif; cursor: pointer; transition: background .3s ease, color .3s ease, transform .2s ease; }
.location-badges button.now { background: linear-gradient(110deg, #cf9b30, #f3d678); color: #1d1405; }
.location-badges button:active { transform: scale(.95); }
.location-badges button:focus-visible { outline: 2px solid #fff8cb; outline-offset: 3px; }
.map-pane { width: 100%; min-width: 0; justify-self: center; }
.map-pane :deep(.map-legend) { display: none; }
.map-pane :deep(.map-frame.in-view .loc.dim) { opacity: .8; }
.map-pane :deep(.loc.on .pill) { fill: #f0ca5d; }
.map-pane :deep(.loc.on .pill-name) { fill: #1d1405; }
.map-pane :deep(.loc.on .pill-note) { fill: #4a3810; }

@media (min-width: 769px) {
  .wc, .locations { padding-left: max(5vw, 72px); padding-right: max(5vw, 72px); }
}
/* fit map and cards on one screen; the radar sweep must not add an inner scrollbar */
@media (min-width: 769px) and (min-height: 560px) {
  .locations { overflow: hidden; }
  .locations { padding-top: 26px; padding-bottom: 26px; gap: 10px; }
  .locations-top h2 { font-size: clamp(1.9rem, 2.8vw, 2.6rem); }
  .locations-layout { gap: 14px; }
  .map-pane { max-width: calc((100dvh - 200px) * 1.19); }
}
@media (max-width: 768px) {
  .wc { gap: 2vh; padding: calc(80px + env(safe-area-inset-top, 0px)) 12px calc(20px + env(safe-area-inset-bottom, 0px)); }
  .wc ul { max-height: 720px; grid-template-columns: 1fr 1fr; grid-template-rows: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .wc article { border-radius: 14px; }
  .wc .txt { padding: 8px 10px 10px; }
  .wc b { font-size: 1rem; }
  .wc span { font-size: .68rem; line-height: 1.4; margin-top: 3px; }
  .locations { gap: 18px; padding: calc(80px + env(safe-area-inset-top, 0px)) 12px calc(20px + env(safe-area-inset-bottom, 0px)); }
  /* phones: map on top, the city photo under it */
  .locations-layout { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(150px, 1fr) auto; gap: 14px; }
  .map-pane { max-width: 560px; }
  .place-pane { min-height: 150px; max-height: 300px; }
}
@media (max-height: 500px) {
  .wc { gap: 8px; padding: 10px 16px; }
  .wc .sub, .wc span { display: none; }
  .wc h2 { font-size: 1.4rem; }
  .wc ul { grid-template-columns: repeat(4, 1fr); grid-template-rows: 100%; }
}
@media (prefers-reduced-motion: reduce) { .wc li, .wc article, .wc .pic .shot, .wc .pic::after { transition: none !important; transform: none !important; } .wc .pic::after { display: none; } }
@media (prefers-reduced-motion: reduce) { .locations { transition: none; } }
@media (max-width: 768px) and (orientation: portrait) {
  .wc li { transform: translate(-70px, 60px) rotate(-10deg) scale(.8); }
  .wc li:nth-child(even) { transform: translate(70px, 60px) rotate(10deg) scale(.8); }
  .wc.on li { transform: none; }
  .wc.on .pic .shot { animation: drift 6s ease-in-out calc(var(--d) + .9s) infinite alternate; }
}
@keyframes drift { to { transform: scale(1.14); } }
@media (prefers-reduced-motion: reduce) { .wc.on .pic .shot { animation: none !important; } .live .show, .live .prev, .live .show img, .live .prev img { animation: none; } }
.gold { background-size: 220% auto; -webkit-text-fill-color: transparent; animation: foil 4.5s linear infinite; filter: drop-shadow(0 4px 18px rgba(0,0,0,.85)); }
@keyframes foil { to { background-position: 220% center; } }
h2.huge { font-size: clamp(2.2rem, 5.5vw, 4.7rem); line-height: 1.08; padding: .05em .2em; }
.kicker { display: block; }
.serif.big { font-style: italic; font-weight: 500; font-size: clamp(1.55rem, 3.1vw, 2.5rem); letter-spacing: .04em; margin-top: 6px; }
.recommended-highlight { display: inline-block; padding: .08em .18em; border-radius: .22em; background: linear-gradient(110deg, rgba(231,188,68,.18), rgba(255,248,203,.32), rgba(223,178,56,.18)); color: #ffe59a; font-weight: 700; text-shadow: 0 2px 14px rgba(0,0,0,.85); }
.rule { display: block; width: min(240px, 46vw); height: 1.5px; margin: 1.35rem auto 0; background: linear-gradient(90deg, transparent, #f0ca5d, #fff5be, #f0ca5d, transparent); }
.wc .shot { position: absolute; inset: 0; background-size: cover; background-position: center; }
.cue { position: absolute; left: 50%; bottom: 18px; transform: translateX(-50%); z-index: 30; padding: 12px 22px; border: 1px solid rgba(240,202,93,.5); border-radius: 999px; background: rgba(12,14,10,.72); font-size: .72rem; letter-spacing: .2em; text-transform: uppercase; color: #f6d882; text-shadow: 0 2px 8px #000; white-space: nowrap; }
.cue span { display: inline-block; margin-left: 6px; font: 700 1rem/1 Arial, sans-serif; animation: nudge-soft 1.1s ease-in-out infinite alternate; }
h1.intro-title { font-size: clamp(2.2rem, 6.4vw, 5.6rem); line-height: 1.15; max-width: none; margin-bottom: 14px; }
.wc .sub { font-size: clamp(1.25rem, 2.2vw, 1.8rem); }
.villa-steps, .hint-touch { display: none; }

/* ---------- Phones ---------- */
@media (max-width: 768px) and (orientation: portrait) {
  .track { height: 240vh; }
  .hint-wide { display: none; }
  .hint-touch { display: inline-block; padding: 11px 20px; border: 1px solid rgba(248,233,184,.5); border-radius: 999px; background: rgba(20,3,7,.62); animation: nudge-soft 1.3s ease-in-out infinite alternate; }
  .hint { top: auto; bottom: -34px; font-size: .74rem; letter-spacing: .12em; }
  .tie-wrap { width: 190vw; }

  .sc { padding: 0 22px; }
  .sc.up { transform: translateY(-25vh) scale(.94); }
  h1.intro-title { font-size: clamp(2.1rem, 10.4vw, 3rem); letter-spacing: .03em; }
  .pre-title { font-size: 1.4rem; line-height: 1.3; }

  /* full screen photo; the camera travels left to right so the whole house is seen */
  .villa-motion img { width: 150dvh; max-width: none; }
  .live .show img, .live .prev img { animation-name: camera-pan; }
  .villa-steps { position: absolute; z-index: 8; left: 0; right: 0; top: 0; display: flex; gap: 6px; padding: calc(8px + env(safe-area-inset-top, 0px)) 16px 44px; background: linear-gradient(180deg, rgba(0,0,0,.55), transparent); pointer-events: none; }
  .villa-steps i { position: relative; flex: 1; height: 3px; overflow: hidden; border-radius: 3px; background: rgba(255,255,255,.38); }
  .villa-steps i::after { content: ''; position: absolute; inset: 0; background: #fff; transform: scaleX(0); transform-origin: left; }
  .villa-steps i.done::after { transform: none; }
  .villa-steps i.now::after { animation: fill 5s linear both; }

  h2.huge { font-size: clamp(2.9rem, 14.4vw, 4rem); padding: .05em 0; letter-spacing: .04em; }
  .serif.big { font-size: 1.75rem; line-height: 1.35; letter-spacing: .01em; }
  .recommended-highlight { margin-top: 6px; padding: .16em .5em; background: linear-gradient(110deg, #cf9b30, #f3d678 50%, #cf9b30); color: #1d1405; text-shadow: none; }


  .wc { gap: 18px; padding: calc(28px + env(safe-area-inset-top, 0px)) 0 calc(76px + env(safe-area-inset-bottom, 0px)); }
  .wc .top { padding: 0 22px; }
  .wc h2 { font-size: clamp(1.75rem, 8.2vw, 2.3rem); letter-spacing: .02em; text-transform: none; }
  /* 2 on top, 2 below: four equal short cards, as wide as the screen allows (marketing feedback) */
  .wc ul { flex: 0 1 auto; height: 324px; max-height: none; box-sizing: border-box; padding: 0 8px; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); gap: 8px; perspective: none; }
  .wc li, .wc li:nth-child(even) { display: grid; min-width: 0; transform: translateY(28px); }
  .wc.on li, .wc.on li:nth-child(even) { transform: none; }
  .wc article { display: grid; grid-template-rows: minmax(0, 1fr) 82px; min-width: 0; min-height: 0; height: auto; border-radius: 16px; }
  .wc article:active { transform: scale(.97); }
  /* the outer side is padded past the consultation tabs, so they never cover text */
  .wc .txt { padding: 8px 8px 6px 18px; }
  .wc li:nth-child(even) .txt { padding: 8px 18px 6px 12px; }
  .wc b { font-size: min(.98rem, 3.9vw); line-height: 1.15; }
  .wc span { margin-top: 3px; font-size: min(.72rem, 2.85vw); line-height: 1.35; }

  .locations { gap: 8px; padding: calc(24px + env(safe-area-inset-top, 0px)) 14px calc(76px + env(safe-area-inset-bottom, 0px)); overflow: hidden; }
  .locations-top { display: block; padding: 0 22px; }
  .locations-top h2 { margin-top: 6px; font-size: clamp(1.75rem, 8.2vw, 2.3rem); letter-spacing: .02em; text-transform: none; }
  /* map on top, then the moving city badges, then the photo */
  .locations-layout { grid-template-rows: auto auto minmax(0, 1fr); gap: 10px; }
  .map-pane { width: min(100vw, 560px, (100dvh - 372px) * 1.04); max-width: none; margin: 0 -14px; }
  .location-badges { grid-row: 2; flex-wrap: nowrap; justify-content: flex-start; gap: 0; margin: 0 -14px; overflow: hidden; }
  .location-badges button { min-height: 34px; padding: 8px 14px; font-size: .78rem; white-space: nowrap; }
  .place-pane { grid-row: 3; width: auto; height: 100%; min-height: 0; margin: 0 14px; }

  .cue { bottom: 24px; letter-spacing: .1em; }
  .cue:active { filter: brightness(1.2); }
}
/* short phones: keep all four cards readable on one screen */
@media (max-width: 768px) and (max-height: 700px) and (orientation: portrait) {
  .wc { gap: 10px; padding-bottom: calc(72px + env(safe-area-inset-bottom, 0px)); }
  .wc .sub, .locations-top .kicker { display: none; }
  .wc h2 { font-size: 1.35rem; letter-spacing: 0; }
}
/* phones with the browser bar showing: the map gets the height, the photo becomes a small card beside WhatsApp */
@media (max-width: 768px) and (max-height: 779px) and (orientation: portrait) {
  .locations { padding-top: calc(18px + env(safe-area-inset-top, 0px)); padding-bottom: calc(14px + env(safe-area-inset-bottom, 0px)); }
  .locations-top .kicker { display: none; }
  .locations-top h2 { margin-top: 0; }
  .map-pane { width: min(100vw, 560px, (100dvh - 236px) * 1.04); }
  .place-pane { margin: 0 64px 0 0; min-height: 96px; }
}
/* phones held sideways: map and photo side by side, names on the map */
@media (max-height: 500px) {
  .wc { padding: 10px 64px; }
  .locations { gap: 6px; padding: 10px 64px; overflow: hidden; }
  .locations-top .kicker, .location-badges { display: none; }
  .locations-top h2 { margin: 0; font-size: 1.3rem; }
  .locations-layout { grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); }
  .map-pane { max-width: calc(100dvh - 60px); }
  .place-pane { min-height: 0; }
}
@keyframes camera-pan { from { transform: translateX(calc((100vw - 150dvh) * .12)); } to { transform: translateX(calc((100vw - 150dvh) * .88)); } }
@media (max-width: 768px) and (orientation: portrait) and (prefers-reduced-motion: reduce) {
  .location-badges { overflow-x: auto; }
}
@keyframes fill { to { transform: none; } }
@keyframes nudge-soft { to { transform: translateY(-5px); } }
@media (prefers-reduced-motion: reduce) { .hint-touch, .cue span, .villa-steps i.now::after { animation: none; } }

/* ===== Location grid ===== */
.loc-grid { display: none; }
.location-credits { display: none; }

@media (min-width: 769px) and (min-height: 501px) {
  .locations { overflow: hidden; }
  .locations-layout { grid-template-rows: minmax(0, 1fr); }
  .locations-layout > .place-pane,
  .locations-layout > .location-badges { display: none; }
  .map-pane { grid-column: 1; grid-row: 1; max-width: min(100%, calc((100dvh - 200px) * 1.19)); }

  .loc-grid {
    grid-column: 2; grid-row: 1;
    display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: minmax(0, 1fr);
    gap: 14px; width: 100%; height: 100%; min-height: 360px; max-height: 620px;
  }
  .loc-card { position: relative; min-width: 0; min-height: 0; overflow: hidden; border-radius: 18px; border: 2px solid rgba(240,202,93,.3); cursor: pointer; opacity: 0; isolation: isolate; transition: border-color .3s ease, box-shadow .3s ease, translate .3s ease; }
  .loc-card:focus-visible { outline: 2px solid #fff8cb; outline-offset: 3px; }
  .loc-card > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform .65s cubic-bezier(.22,1,.36,1); }
  .loc-card.now, .loc-card:hover { border-color: #f0ca5d; box-shadow: 0 14px 30px rgba(240,202,93,.3); translate: 0 -4px; }
  .loc-card.now > img, .loc-card:hover > img { transform: scale(1.08); }
  .loc-card::after { content: ''; position: absolute; inset: 0; z-index: 2; pointer-events: none; background: linear-gradient(105deg, transparent 35%, rgba(255,255,255,.55) 50%, transparent 65%); transform: translateX(-110%); }
  .loc-card.now::after { animation: loc-shine 1.8s ease-in-out infinite; }
  .loc-name { position: absolute; inset: auto 0 0; z-index: 3; padding: 40px 16px 14px; background: linear-gradient(0deg, rgba(5,7,5,.94), rgba(5,7,5,.5) 58%, transparent); color: #fffaf0; font: 700 clamp(.92rem, 1.35vw, 1.15rem)/1 'Montserrat', sans-serif; letter-spacing: .05em; text-align: left; }
  .locations.on .loc-card { animation: card-in .7s cubic-bezier(.22,1,.36,1) calc(var(--i) * 120ms + 200ms) both; }

  .location-credits { display: block; position: absolute; bottom: 5px; left: 50%; z-index: 5; width: auto; max-width: 90%; margin: 0; transform: translateX(-50%); }
  .location-credits :deep(summary) { padding: 3px 8px; }
  .location-credits :deep(p) { max-width: 820px; margin: 0; }
}

@keyframes card-in { from { opacity: 0; transform: translateY(40px) scale(.85); } to { opacity: 1; transform: none; } }
@keyframes loc-shine { 0% { transform: translateX(-110%); } 60%, 100% { transform: translateX(110%); } }

@media (prefers-reduced-motion: reduce) {
  .locations.on .loc-card,
  .loc-card.now::after { animation: none; }
  .locations.on .loc-card { opacity: 1; }
}

@media (max-width: 768px) and (orientation: portrait) {
  .locations .place-pane,
  .locations .loc-grid { display: none !important; }

  .locations .locations-layout { display: flex !important; flex-direction: column; justify-content: center; gap: 20px; }

  /* map bada aur saaf */
  .locations .map-pane { display: block !important; width: 100% !important; max-width: 560px !important; min-height: 320px; margin: 0 !important; }
  .map-pane :deep(.map-frame),
  .map-pane :deep(svg) { display: block; width: 100%; opacity: 1 !important; visibility: visible !important; }

  /* saare badges ek saath, bina side scroll */
  .locations .location-badges { display: flex !important; flex-wrap: wrap; justify-content: center; gap: 10px; width: 100% !important; margin: 0 !important; padding: 0 26px; box-sizing: border-box; overflow: visible; }
  .locations .location-badges button { flex: 0 0 auto; }
}
</style>

<style>
body.immersive-landing { margin: 0 !important; padding: 0 !important; overflow-x: clip; background: #050507 !important; }
body.immersive-landing :is(header, nav, footer, [class*="navbar"], [class*="header"], [class*="footer"]) { display: none !important; }
@media (max-width: 768px) and (orientation: portrait) {
  body.immersive-landing .whatsapp { right: 14px; bottom: calc(14px + env(safe-area-inset-bottom, 0px)); width: 52px; height: 52px; box-sizing: border-box; }
}
</style>

<template>
  <section ref="track" class="track">
    <div v-if="!gone" class="curtain" :class="{ opened: drag >= 1 }" @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up">
      <canvas ref="curtainRef" class="cv"></canvas>
      <div class="tie" :style="{ opacity: Math.max(0, 1 - drag * 1.12) }">
        <svg viewBox="0 0 400 200" aria-hidden="true">
          <g fill="none" stroke="#e3b84b" stroke-width="7" stroke-linecap="round">
            <path :d="`M-900 70 Q80 130 200 100 Q320 130 1300 70`" />
            <path :d="`M200 100 C${130 - drag * 60} 40 ${80 - drag * 80} 140 200 100 C${320 + drag * 80} 140 ${270 + drag * 60} 40 200 100`" />
            <path :d="`M196 104 Q180 150 ${165 - drag * 60} 185 M204 104 Q220 150 ${235 + drag * 60} 185`" />
          </g>
          <circle cx="200" cy="100" r="15" fill="#d4a02e" stroke="#fff4c8" stroke-width="2" />
        </svg>
        <button type="button" @click="drag = 1">Drag or tap to open</button>
      </div>
    </div>

    <div class="stick">
      <div class="layer villa" :class="{ live: villaT > 0 }" :style="{ opacity: villaAlpha }">
        <div class="villa-motion">
          <img v-for="(src, i) in VILLA_IMAGES" :key="src" :src="src" alt="Farmhouse estate" :class="{ show: i === villaIdx, prev: i === (villaIdx + VILLA_IMAGES.length - 1) % VILLA_IMAGES.length }" />
        </div>
      </div>
      <canvas ref="sketchRef" class="cv sketch"></canvas>

      <div class="sc" :class="intro">
        <span class="pre-title rv">The Reality About</span>
        <h1 class="gold rv">REAL ESTATE</h1>
      </div>
      <div class="sc" :class="st(0.18, 0.45)">
        <span class="kicker rv">The Legal</span>
        <h2 class="gold huge rv" style="transition-delay: .18s">Farmland</h2>
        <p class="serif big rv" style="transition-delay: .45s">Recommended by Doctors</p>
        <i class="rule rv" style="transition-delay: .75s"></i>
      </div>
      <div class="wc" :class="st(0.45, 0.72)">
    <div class="top">
      <p class="sub">Why this farmhouse is best</p>
      <h2>Where nature does the healing</h2>
    </div>
    <ul>
      <li v-for="(p, i) in points" :key="p.t" :style="{ '--d': 0.2 + i * 0.14 + 's' }" :class="{ act: i === cur }">
        <article>
          <div class="pic">
            <img :src="url(p.id)" :alt="p.t" decoding="async" @error="fallback($event, p.local)" />
          </div>
          <div class="txt">
            <b>{{ p.t }}</b>
            <span>{{ p.d }}</span>
          </div>
        </article>
      </li>
    </ul>
    <div class="bars"><i v-for="(p, i) in points" :key="p.t" :class="{ act: i === cur }"></i></div>
  </div>
      <div class="sc center" :class="seqDone && sp >= 0.72 ? 'on' : 'pre'">
        <span class="kicker rv">Signature estate living</span>
        <h2 class="gold rv">Connect With Us</h2>
        <p class="serif rv">Walk the estate, meet the team, and experience it firsthand.</p>
        <div class="ctas rv">
          <a class="cta" :href="CTA_LINK" @click="$emit('cta')">Book a Private Visit</a>
          <a class="cta alt" :href="'tel:' + PHONE.replace(/\s/g, '')">{{ PHONE }}</a>
        </div>
      </div>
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
// Unsplash photos; load na ho to aapki purani local image dikhegi
const url = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&crop=entropy&q=75&w=1080&h=1800`
const fallback = (e, src) => { if (!e.target.src.endsWith(src)) e.target.src = src }
const points = [
  { id: '1762539683985-de22c1e2358f', local: '/images/why1.jpeg', t: 'Clean, oxygen-rich air', d: 'Far from city smoke and traffic, every breath here is fresh.' },
  { id: '1562276400-da9c38382068', local: '/images/why2.jpeg', t: 'Silence that restores', d: 'Birdsong at dawn and starry nights let the mind slow down.' },
  { id: '1523810192022-5a0fb9aa7ff8', local: '/images/why3.jpeg', t: 'Living soil, natural water', d: 'Fertile grounds and clean groundwater, ready for your own harvest.' },
  { id: '1708010395770-f0d0aee784ac', local: '/images/why4.jpeg', t: 'Room to live', d: 'Open spaces and wide skies for morning walks and long weekends.' },
]
const cur = ref(0)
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
const sketchT = ref(0), villaT = ref(0), sp = ref(0), villaIdx = ref(0)
const clamp = (v) => Math.min(1, Math.max(0, v))
const st = (a, b) => (!seqDone.value || sp.value < a ? 'pre' : sp.value < b ? 'on' : 'post')
const intro = computed(() => (!introOn.value ? 'pre' : villaT.value < 0.05 && sp.value < 0.04 ? (sketchT.value > 0 ? 'on up' : 'on') : 'post'))
const villaAlpha = computed(() => villaT.value * (1 - clamp((sp.value - 0.06) / 0.12)))
const lock = (on) => [document.documentElement, document.body].forEach((el) => (el.style.overflow = on ? 'hidden' : ''))
const chrome = (on) => [document.documentElement, document.body].forEach((el) => el.classList.toggle('immersive-landing', on))
watch(seqDone, (d) => lock(!d))
watch(sp, (v) => (cur.value = Math.min(3, Math.max(0, Math.floor(((v - 0.45) / 0.27) * 4)))))

let from = null, raf = 0, opened = 0, smooth = 0, sk = [], total = 0
const down = (e) => { from = { x: e.clientX, y: e.clientY, d: drag.value }; if (e.target.tagName !== 'BUTTON') e.currentTarget.setPointerCapture(e.pointerId) }
const move = (e) => { if (from) drag.value = clamp(from.d + (Math.abs(e.clientY - from.y) + Math.abs(e.clientX - from.x)) / 280) }
const up = () => (from = null)
const wheel = (e) => { if (!opened) { e.preventDefault(); drag.value = clamp(drag.value + Math.abs(e.deltaY) / 700) } }

function setup(c) {
  const d = Math.min(2, window.devicePixelRatio || 1), W = innerWidth, H = innerHeight
  if (c.width !== Math.round(W * d) || c.height !== Math.round(H * d)) { c.width = W * d; c.height = H * d }
  const ctx = c.getContext('2d')
  ctx.setTransform(d, 0, 0, d, 0, 0)
  ctx.clearRect(0, 0, W, H)
  return ctx
}
function drawCurtain(time) {
  const ctx = setup(curtainRef.value), W = innerWidth, H = innerHeight, open = drag.value
  for (const side of [0, 1]) {
    const w = (W / 2) * (1 - open * 0.86) + 3, x = side ? W - w : 0, inner = side ? x : w
    const g = ctx.createLinearGradient(x, 0, x + w, 0)
    for (let i = 0; i <= 72; i++) {
      const t = i / 72
      const k = Math.pow(Math.sin(t * 56 + Math.sin(time + t * 5) * 0.22) * 0.5 + 0.5, 1.6)
      g.addColorStop(t, `hsl(350, ${72 + k * 16}%, ${5 + k * 34}%)`)
    }
    ctx.fillStyle = g
    ctx.fillRect(x, 0, w, H)
    ctx.fillStyle = '#d9a93a'
    ctx.fillRect(inner - 1.5, 0, 3, H)
  }
}
function renderSketch() {
  const ctx = setup(sketchRef.value), W = innerWidth, H = innerHeight, t = sketchT.value
  const fade = clamp(t * 20) * (1 - villaT.value) * (1 - clamp((sp.value - 0.05) / 0.1))
  if (fade < 0.01) return
  const tall = H > W
  const s = tall ? W / 1100 : Math.min(W / 1200, H / 700) * 0.96
  ctx.save()
  ctx.translate(tall ? W / 2 - 585 * s : (W - 1200 * s) / 2, tall ? H / 2 - 450 * s : (H - 700 * s) / 2)
  ctx.scale(s, s)
  ctx.globalAlpha = fade
  ctx.font = `600 ${tall ? 32 : 20}px Montserrat, sans-serif`
  ctx.textAlign = 'center'
  ctx.fillStyle = '#f0ca5d'
  ctx.fillText('Building your home', 590, 262)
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
    if (curtainRef.value) drawCurtain(now / 1000)
  }
  if (opened) {
    const t = (now - opened) / 1000
    sketchT.value = clamp((t - 1.2) / 6)
    villaT.value = clamp((t - 7.4) / 1.2)
    if (t >= 7.4) villaIdx.value = Math.floor((t - 7.4) / 4) % VILLA_IMAGES.length
    if (t >= 8.8) seqDone.value = true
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
  window.removeEventListener('wheel', wheel)
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@700;900&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,500;1,600&family=Montserrat:wght@500;700&display=swap');
.track { position: relative; height: 480vh; width: 100vw; margin-left: calc(50% - 50vw); background: #050507; color: #f6efe0; font-family: 'Montserrat', sans-serif; }
.stick { position: sticky; top: 0; height: 100vh; height: 100dvh; overflow: hidden; z-index: 50; background: radial-gradient(ellipse at 50% 45%, #2b1e08, #030303 75%); }
.cv, .layer { position: absolute; inset: 0; width: 100%; height: 100%; }
.cv { pointer-events: none; display: block; }
.curtain { position: fixed; inset: 0; z-index: 9999; overflow: hidden; touch-action: none; user-select: none; cursor: grab; transition: opacity .75s; }
.curtain.opened { opacity: 0; pointer-events: none; }
.tie { position: absolute; top: 50%; left: 50%; width: min(95vw, 700px); transform: translate(-50%, -50%); text-align: center; }
.tie svg { width: 100%; overflow: visible; filter: drop-shadow(0 10px 20px #000); }
.tie button { background: none; border: 0; color: #f8e9b8; font: 500 .75rem 'Montserrat', sans-serif; letter-spacing: .16em; cursor: pointer; text-shadow: 0 2px 10px #000; }
.villa { z-index: 6; overflow: hidden; }
.villa-motion { position: relative; width: 100%; height: 100%; }
.villa-motion img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; }
.villa-motion img.prev { opacity: 1; z-index: 1; }
.villa-motion img.show { opacity: 1; z-index: 2; }
.live img.prev { animation: pan 8s linear both; }
.live img.show { animation: pan 8s linear both, reveal 1.4s cubic-bezier(.7, 0, .2, 1) both; }
@keyframes reveal { from { clip-path: circle(0% at 50% 60%); } to { clip-path: circle(150% at 50% 60%); } }
@keyframes pan { from { object-position: 15% 50%; transform: scale(1.16); } to { object-position: 85% 50%; transform: scale(1); } }
.sketch { z-index: 7; }
.sc { position: absolute; inset: 0; z-index: 20; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 6vw; pointer-events: none; transition: transform 1s; }
.sc.center.on { pointer-events: auto; }
.sc.up { transform: translateY(-33vh) scale(.62); }
.rv { opacity: 0; transform: translateY(18px); transition: opacity .7s, transform .8s; }
.on .rv { opacity: 1; transform: none; }
h1, h2, p { margin: 0; }
h1, h2 { font: 900 clamp(2.1rem, 6vw, 5.2rem)/1.1 'Cinzel', serif; letter-spacing: .08em; text-transform: uppercase; }
.gold { background: linear-gradient(110deg, #a87618, #e7bc44 25%, #fff8cb 50%, #dfb238 75%, #a87618); -webkit-background-clip: text; background-clip: text; color: transparent; }
.pre-title, .serif { font: italic 600 clamp(1.3rem, 2.8vw, 2.3rem) 'Cormorant Garamond', serif; color: #f8eed4; }
.kicker { font-size: .72rem; letter-spacing: .34em; text-transform: uppercase; color: #f0ca5d; }
.ctas { display: flex; flex-wrap: wrap; gap: 14px; justify-content: center; margin-top: 28px; }
.cta { padding: 14px 30px; border-radius: 999px; font-weight: 700; font-size: .75rem; letter-spacing: .14em; text-transform: uppercase; text-decoration: none; color: #181104; background: linear-gradient(110deg, #c99624, #f9dc7a, #c99624); }
.cta.alt { background: #120e07; color: #f6d36b; border: 1px solid #e7bc44; }
.prog { position: fixed; top: 0; left: 0; right: 0; height: 2px; z-index: 9998; transform-origin: left; background: #f9dc7a; }
.wc { position: absolute; inset: 0; z-index: 20; box-sizing: border-box; display: flex; flex-direction: column; justify-content: center; gap: 4vh; padding: 5vh 5vw; pointer-events: none; color: #fffaf0; background: radial-gradient(ellipse at 50% 0%, #1d3020, #0a100b 70%); opacity: 0; transition: opacity .6s ease; }
.wc.on { opacity: 1; pointer-events: auto; }
.wc .top { text-align: center; }
.wc .sub { margin: 0; font: italic 600 clamp(1rem, 1.6vw, 1.35rem) 'Cormorant Garamond', serif; color: #ffe2a6; }
.wc h2 { margin: 4px 0 0; font: 600 clamp(1.7rem, 4vw, 3.4rem)/1.1 'Cormorant Garamond', serif; }
.wc ul { list-style: none; margin: 0; padding: 0; flex: 1; min-height: 0; max-height: 540px; width: 100%; max-width: 1280px; align-self: center; display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: 100%; gap: 20px; perspective: 1200px; }
.wc li { min-height: 0; opacity: 0; transform: translateY(70px) rotateX(22deg) scale(.9); transition: opacity .5s ease, transform .5s ease; }
.wc.on li { opacity: 1; transform: none; transition: opacity .8s ease var(--d), transform 1s cubic-bezier(.22, 1, .36, 1) var(--d); }
.wc article { height: 100%; display: flex; flex-direction: column; overflow: hidden; border-radius: 18px; background: #132016; border: 1px solid rgba(242, 199, 102, .3); box-shadow: 0 18px 40px rgba(0, 0, 0, .45); transition: transform .35s ease, border-color .35s ease; }
.wc article:hover, .wc article:active { transform: translateY(-8px); border-color: #f2c766; }
.wc .pic { position: relative; flex: 1; min-height: 0; overflow: hidden; }
.wc .pic img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transform: scale(1.3); transition: transform 1.6s cubic-bezier(.16, 1, .3, 1); }
.wc.on .pic img { transform: none; transition-delay: var(--d); }
.wc.on article:hover img { transform: scale(1.08); transition-delay: 0s; }
.wc .pic::after { content: ''; position: absolute; inset: 0; background: linear-gradient(105deg, transparent 35%, rgba(255, 240, 200, .45) 50%, transparent 65%); transform: translateX(-110%); }
.wc.on .pic::after { transform: translateX(110%); transition: transform 1.1s ease calc(var(--d) + .5s); }
.wc .txt { padding: 14px 16px 18px; }
.wc b { display: block; font: 700 clamp(1.05rem, 1.6vw, 1.45rem)/1.2 'Cormorant Garamond', serif; color: #ffd982; }
.wc span { display: block; margin-top: 6px; font: 500 .85rem/1.5 'Montserrat', sans-serif; color: #e9e4d6; }

@media (max-width: 768px) {
  .wc { gap: 2vh; padding: calc(3vh + env(safe-area-inset-top, 0px)) 12px calc(2vh + env(safe-area-inset-bottom, 0px)); }
  .wc ul { max-height: 720px; grid-template-columns: 1fr 1fr; grid-template-rows: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .wc article { border-radius: 14px; }
  .wc .txt { padding: 8px 10px 10px; }
  .wc b { font-size: 1rem; }
  .wc span { font-size: .68rem; line-height: 1.4; margin-top: 3px; }
}
@media (max-height: 500px) {
  .wc { gap: 8px; padding: 10px 16px; }
  .wc .sub, .wc span { display: none; }
  .wc h2 { font-size: 1.4rem; }
  .wc ul { grid-template-columns: repeat(4, 1fr); grid-template-rows: 100%; }
}
@media (prefers-reduced-motion: reduce) { .wc li, .wc article, .wc .pic img, .wc .pic::after { transition: none !important; transform: none !important; } .wc .pic::after { display: none; } }
.wc .bars { display: none; }
@media (max-width: 768px) and (orientation: portrait) {
  .wc { padding: 0; }
  .wc .top { position: absolute; z-index: 3; left: 0; right: 0; top: calc(22px + env(safe-area-inset-top, 0px)); padding: 0 18px; text-shadow: 0 2px 14px #000; pointer-events: none; }
  .wc ul { position: absolute; inset: 0; display: block; max-height: none; }
  .wc li, .wc.on li { position: absolute; inset: 0; opacity: 0; transform: none; pointer-events: none; transition: opacity .9s; }
  .wc.on li.act { opacity: 1; z-index: 1; pointer-events: auto; }
  .wc article, .wc article:hover, .wc article:active { position: relative; border: 0; border-radius: 0; transform: none; }
  .wc .pic { position: absolute; inset: 0; }
  .wc.on .pic img { transform: scale(1.18); transition: transform 1s; }
  .wc.on li.act .pic img { transform: scale(1); transition: transform 3.4s ease-out; }
  .wc .txt { position: absolute; left: 0; right: 0; bottom: 0; padding: 90px 22px calc(52px + env(safe-area-inset-bottom, 0px)); background: linear-gradient(transparent, rgba(5, 10, 6, .92)); transform: translateY(30px); transition: transform .8s .2s; }
  .wc li.act .txt { transform: none; }
  .wc b { font-size: 1.9rem; }
  .wc span { font-size: .95rem; line-height: 1.55; }
  .wc .bars { display: flex; gap: 6px; position: absolute; z-index: 3; left: 22px; right: 22px; bottom: calc(24px + env(safe-area-inset-bottom, 0px)); }
  .bars i { flex: 1; height: 3px; border-radius: 3px; background: rgba(255, 255, 255, .3); }
  .bars i.act { background: #f2c766; }
}
@media (prefers-reduced-motion: reduce) { .live img.show, .live img.prev { animation: none; } }
.gold { background-size: 220% auto; -webkit-text-fill-color: transparent; animation: foil 4.5s linear infinite; filter: drop-shadow(0 4px 18px rgba(0,0,0,.85)); }
@keyframes foil { to { background-position: 220% center; } }
h2.huge { font-size: clamp(2.2rem, 5.5vw, 4.7rem); line-height: 1.08; padding: .05em .2em; }
.kicker { display: block; }
.serif.big { font-style: italic; font-weight: 500; font-size: clamp(1.55rem, 3.1vw, 2.5rem); letter-spacing: .04em; margin-top: 6px; }
.rule { display: block; width: min(240px, 46vw); height: 1.5px; margin: 1.35rem auto 0; background: linear-gradient(90deg, transparent, #f0ca5d, #fff5be, #f0ca5d, transparent); }
@media (max-width: 768px) { .track { height: 640vh; } }
</style>

<style>
body.immersive-landing { margin: 0 !important; padding: 0 !important; overflow-x: clip; background: #050507 !important; }
body.immersive-landing :is(header, nav, footer, [class*="navbar"], [class*="header"], [class*="footer"]) { display: none !important; }
</style>
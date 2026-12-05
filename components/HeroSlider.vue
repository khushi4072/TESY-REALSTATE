<template>
  <section id="home" class="hero" :class="{ opened: isOpened, reduced }" aria-label="Vanchers luxury real estate">
    <div class="stage-wrapper">
      <div class="stage-card">
        <div class="blueprint-grid"></div>
        <div class="sketch-layer"></div>

        <div class="arch-annotations" aria-hidden="true">
          <span class="anno top-left">Scale 1:100, masterplan</span>
          <span class="anno top-right">Estate series 01</span>
          <span class="anno bottom-left">Plot area 4.5 acres</span>
          <span class="anno bottom-right">Clear title, verified</span>
        </div>

        <svg class="arch-lines" viewBox="0 0 1200 700" preserveAspectRatio="none" aria-hidden="true">
          <path class="stroke-path" pathLength="1" d="M 60 525 L 1140 525" />
          <path class="stroke-path thin" d="M 120 140 L 120 560" />
          <path class="stroke-path thin" d="M 1080 140 L 1080 560" />
          <path class="stroke-path" pathLength="1" d="M 220 525 L 220 310 L 600 170 L 980 310 L 980 525" />
          <path class="stroke-path" pathLength="1" d="M 175 322 L 600 148 L 1025 322" />
          <path class="stroke-path" pathLength="1" d="M 310 365 H 515 V 525 H 310 Z" />
          <path class="stroke-path" pathLength="1" d="M 685 365 H 890 V 525 H 685 Z" />
          <path class="stroke-path" pathLength="1" d="M 550 385 H 650 V 525 H 550 Z" />
        </svg>

        <div class="estate-photo" aria-hidden="true">
          <span class="band-wrap b1"><span class="band"></span></span>
          <span class="band-wrap b2"><span class="band"></span></span>
          <span class="band-wrap b3"><span class="band"></span></span>
        </div>
        <div class="light-sweep"></div>
        <div class="scrim"></div>
        <div class="inner-frame"></div>

        <!-- Real hand: put a transparent PNG at public/hand-brush.png (brush tip at the exact top-left corner).
             Until that file exists, the SVG hand below is shown automatically. -->
        <div class="sketch-hand" aria-hidden="true">
          <img v-if="!handFailed" :src="handSrc" alt="" @error="handFailed = true" />
          <svg v-else viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="skin" x1="90" y1="90" x2="250" y2="260" gradientUnits="userSpaceOnUse">
                <stop offset="0" stop-color="#f3c9ab"/><stop offset="0.55" stop-color="#e0a583"/><stop offset="1" stop-color="#b9774f"/>
              </linearGradient>
              <linearGradient id="skinLite" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#f8d9c0"/><stop offset="1" stop-color="#dba07c"/>
              </linearGradient>
              <linearGradient id="handle" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#3a2a22"/><stop offset="0.5" stop-color="#17110e"/><stop offset="1" stop-color="#050404"/>
              </linearGradient>
              <linearGradient id="ferrule" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stop-color="#8f7a3a"/><stop offset="0.4" stop-color="#f4e6a8"/><stop offset="1" stop-color="#8f7a3a"/>
              </linearGradient>
              <linearGradient id="sleeve" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#2b3140"/><stop offset="1" stop-color="#12151d"/>
              </linearGradient>
            </defs>
            <path d="M 196 236 L 262 196 L 600 534 L 540 580 Z" fill="url(#sleeve)"/>
            <path d="M 196 236 L 232 214 L 280 278 L 246 300 Z" fill="#f6f3ee"/>
            <path d="M 196 236 L 206 230 L 256 296 L 246 300 Z" fill="#d9d4c9"/>
            <circle cx="243" cy="258" r="6" fill="#d4af37" stroke="#8c6a1c" stroke-width="1"/>
            <path d="M 62 62 L 235 235" stroke="url(#handle)" stroke-width="11" stroke-linecap="round"/>
            <path d="M 150 150 L 175 175" stroke="#d4af37" stroke-width="12" stroke-linecap="butt" opacity="0.9"/>
            <path d="M 40 40 L 66 66" stroke="url(#ferrule)" stroke-width="10" stroke-linecap="butt"/>
            <path d="M 10 10 C 14 22, 24 30, 40 34 L 34 40 C 30 24, 18 18, 10 10 Z" fill="#6b3f22"/>
            <path d="M 10 10 C 11 16, 16 22, 24 26 L 22 28 C 16 22, 12 16, 10 10 Z" fill="#b8892f"/>
            <path d="M 112 118 C 146 96, 206 122, 236 166 C 262 206, 252 248, 224 264 L 168 240 C 136 222, 98 168, 112 118 Z" fill="url(#skin)"/>
            <path d="M 130 128 C 160 114, 196 136, 216 164" stroke="#fff" stroke-opacity="0.22" stroke-width="6" stroke-linecap="round"/>
            <path d="M 160 166 C 176 176, 192 196, 204 220" stroke="#b9774f" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round"/>
            <path d="M 150 156 C 166 164, 182 180, 194 204" stroke="#b9774f" stroke-opacity="0.35" stroke-width="2" stroke-linecap="round"/>
            <path d="M 178 132 C 150 104, 118 88, 96 84 C 84 83, 80 98, 92 106 C 118 120, 148 144, 166 162 Z" fill="url(#skinLite)" stroke="#b9774f" stroke-opacity="0.55" stroke-width="1"/>
            <path d="M 100 90 C 92 90, 90 100, 98 104 C 104 106, 108 98, 100 90 Z" fill="#f9e3d6" stroke="#c98a66" stroke-width="0.8"/>
            <path d="M 140 118 C 148 120, 156 126, 160 132" stroke="#b9774f" stroke-opacity="0.5" stroke-width="1.5" stroke-linecap="round"/>
            <path d="M 150 188 C 124 170, 100 144, 92 128 C 86 116, 100 108, 108 116 C 128 136, 154 156, 166 170 Z" fill="url(#skinLite)" stroke="#b9774f" stroke-opacity="0.55" stroke-width="1"/>
            <path d="M 96 120 C 92 126, 100 132, 106 126 C 108 120, 102 114, 96 120 Z" fill="#f9e3d6" stroke="#c98a66" stroke-width="0.8"/>
            <path d="M 178 198 C 198 190, 226 200, 232 216 C 234 226, 220 230, 208 222 C 196 214, 186 208, 178 198 Z" fill="#cf9570"/>
            <path d="M 196 214 C 214 206, 236 216, 238 230 C 238 240, 224 242, 214 234 Z" fill="#c4875f"/>
            <path d="M 118 118 L 176 176" stroke="#000" stroke-opacity="0.14" stroke-width="5" stroke-linecap="round"/>
          </svg>
        </div>

        <div class="sparkles" aria-hidden="true">
          <span v-for="(s, idx) in sparkles" :key="idx" :style="s"></span>
        </div>
      </div>
    </div>

    <div class="content-overlay">
      <header class="brand-header">
        <span class="brand-badge">Vanchers Private Estates</span>
        <h1 class="hero-title">
          <span class="title-line lead"><span class="l1">The Reality of</span></span>
          <span class="title-line main"><span class="w w1">Real</span><span class="w w2">Estate</span></span>
        </h1>
        <div class="title-divider"></div>
      </header>

      <div class="bottom-cta">
        <p>Handpicked farmhouses, countryside villas and gated estates, each with a verified clear title.</p>
        <div class="btn-group">
          <a href="#projects" class="btn btn-primary">Explore farmhouses</a>
          <a href="#consultation" class="btn btn-glass">Book a private viewing</a>
        </div>
      </div>
    </div>

    <div
      v-if="!curtainRemoved"
      class="gate-stage"
      role="button"
      tabindex="0"
      aria-label="Enter Vanchers"
      @click="openCurtain"
      @keydown.enter.prevent="openCurtain"
    >
      <div class="gate-panel gp-top"></div>
      <div class="gate-panel gp-bottom"></div>
      <div class="ribbon ribbon-l"></div>
      <div class="ribbon ribbon-r"></div>
      <div class="gate-mark">
        <div class="mono"><span>V</span></div>
        <div class="gate-text">
          <span class="gate-name">Vanchers</span>
          <span class="gate-sub">Private Estates</span>
          <p class="gate-hint">Tap to cut the ribbon</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const isOpened = ref(false);
const curtainRemoved = ref(false);
const reduced = ref(false);
const sparkles = ref([]);
const handFailed = ref(false);
const handSrc = '/hand-brush.png';

let autoOpenTimer = null;
let removeCurtainTimer = null;
let unlockScrollTimer = null;

function openCurtain() {
  if (isOpened.value) return;
  clearTimeout(autoOpenTimer);
  isOpened.value = true;
  unlockScrollTimer = setTimeout(unlockScroll, 1900);
  removeCurtainTimer = setTimeout(() => { curtainRemoved.value = true; }, 1900);
}

function handleScrollTrigger(e) {
  e.preventDefault();
  openCurtain();
}

function handleKey(e) {
  if ([' ', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp'].includes(e.key)) {
    e.preventDefault();
    openCurtain();
  }
}

function lockScroll() {
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
  window.addEventListener('wheel', handleScrollTrigger, { passive: false });
  window.addEventListener('touchmove', handleScrollTrigger, { passive: false });
  window.addEventListener('keydown', handleKey);
}

function unlockScroll() {
  document.documentElement.style.overflow = '';
  document.body.style.overflow = '';
  window.removeEventListener('wheel', handleScrollTrigger);
  window.removeEventListener('touchmove', handleScrollTrigger);
  window.removeEventListener('keydown', handleKey);
}

onMounted(() => {
  reduced.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced.value) {
    isOpened.value = true;
    curtainRemoved.value = true;
    return;
  }

  sparkles.value = Array.from({ length: 22 }, () => {
    const size = `${2 + Math.random() * 2}px`;
    return {
      left: `${Math.random() * 100}%`,
      top: `${15 + Math.random() * 75}%`,
      width: size,
      height: size,
      animationDelay: `${Math.random() * 5}s`,
      animationDuration: `${5 + Math.random() * 5}s`,
    };
  });

  lockScroll();
  autoOpenTimer = setTimeout(openCurtain, 1400);
});

onUnmounted(() => {
  clearTimeout(autoOpenTimer);
  clearTimeout(removeCurtainTimer);
  clearTimeout(unlockScrollTimer);
  unlockScroll();
});
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Jost:wght@400;500&display=swap');

/* Timeline (seconds after open):
   0.3-1.6 gate parts | 1.0-2.2 blueprint draws | 2.3-6.5 brush paints roof, walls, grounds;
   each portion then settles gently into place | 6.0+ heading, divider, CTA */
.hero {
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --gold: #c9a44c;
  --champagne: #f1e3b8;
  --wine: #4a0a14;
  position: relative;
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  background: #f4ecd9;
  font-family: 'Jost', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
}

/* ---------- STAGE ---------- */
.stage-wrapper { position: absolute; inset: 0; z-index: 2; pointer-events: none; }

.stage-card {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #f6f2e9;
}

.blueprint-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(180, 140, 50, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(180, 140, 50, 0.1) 1px, transparent 1px),
    linear-gradient(rgba(180, 140, 50, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(180, 140, 50, 0.04) 1px, transparent 1px);
  background-size: 64px 64px, 64px 64px, 16px 16px, 16px 16px;
}

.arch-annotations { position: absolute; inset: 28px 36px; z-index: 2; opacity: 0; }
.hero.opened .arch-annotations { animation: annoFade 2.8s ease 0.9s forwards; }
.anno {
  position: absolute;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #8f6f22;
}
.anno.top-left { top: 0; left: 0; }
.anno.top-right { top: 0; right: 0; }
.anno.bottom-left { bottom: 0; left: 0; }
.anno.bottom-right { bottom: 0; right: 0; }
@keyframes annoFade {
  0%   { opacity: 0; }
  20%  { opacity: 0.85; }
  75%  { opacity: 0.85; }
  100% { opacity: 0; }
}

.sketch-layer {
  position: absolute;
  inset: 0;
  background: url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2000&q=85') center / cover;
  filter: grayscale(100%) contrast(260%) brightness(125%);
  mix-blend-mode: multiply;
  opacity: 0.24;
}

/* Blueprint lines draw themselves, then dissolve into the photo */
.arch-lines { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 2; }
.stroke-path {
  fill: none;
  stroke: #c59b27;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}
.stroke-path.thin {
  stroke-width: 1;
  stroke-dasharray: 6 6;
  stroke-dashoffset: 0;
  opacity: 0;
}
.hero.opened .stroke-path {
  animation: drawBlueprint 1.4s cubic-bezier(0.45, 0, 0.2, 1) 1s forwards,
             hideBlueprint 0.9s ease 6.2s forwards;
}
.hero.opened .stroke-path.thin {
  animation: showThin 1s ease 1.4s forwards, hideBlueprint 0.9s ease 6.2s forwards;
}
@keyframes drawBlueprint { to { stroke-dashoffset: 0; } }
@keyframes showThin { to { opacity: 0.5; } }
@keyframes hideBlueprint { to { opacity: 0; } }

/* Estate photo: painted in three portions (roof, walls, grounds). The brush wipes a portion
   in left to right; that portion then settles gently into place.
   The photo is shown whole (contain) over a blurred copy, so nothing is cropped or zoomed. */
.estate-photo { position: absolute; inset: 0; z-index: 3; }

.estate-photo::before {
  content: '';
  position: absolute;
  inset: -5%;
  background: url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2000&q=85') center / cover;
  filter: blur(24px) brightness(0.8);
  opacity: 0;
}
.hero.opened .estate-photo::before { animation: fadeIn 1.4s ease 2.3s forwards; }

.band-wrap {
  position: absolute;
  inset: 0;
  transform-origin: 50% var(--o);
  will-change: transform;
}
.band {
  position: absolute;
  inset: 0;
  background: url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2000&q=85') center / min(max(179vh, 96vw), 100vw) auto no-repeat;
  clip-path: inset(var(--t) 100% var(--b) 0);
  will-change: clip-path;
}
.b1 { --t: 0%;    --b: 53.8%; --o: 46%; --k: 0; }
.b2 { --t: 45.8%; --b: 21.8%; --o: 62%; --k: 1; }
.b3 { --t: 77.8%; --b: 0%;    --o: 78%; --k: 2; }

.hero.opened .band-wrap { animation: bandPop 1.4s ease calc(2.3s + var(--k) * 1.4s) both; }
.hero.opened .band { animation: bandPaint 1.4s linear calc(2.3s + var(--k) * 1.4s) both; }
@keyframes bandPaint {
  0%   { clip-path: inset(var(--t) 100% var(--b) 0); filter: sepia(0.65) saturate(0.6) brightness(1.15); }
  55%  { clip-path: inset(var(--t) 0 var(--b) 0); filter: sepia(0.5) saturate(0.7) brightness(1.1); }
  80%  { clip-path: inset(var(--t) 0 var(--b) 0); filter: none; }
  100% { clip-path: inset(var(--t) 0 var(--b) 0); filter: none; }
}
@keyframes bandPop {
  0%, 40% { transform: translateY(18px) scale(1.012); }
  100%    { transform: none; }
}

.light-sweep {
  position: absolute;
  inset: 0;
  z-index: 4;
  background: linear-gradient(115deg, transparent 25%, rgba(255, 232, 165, 0.28) 48%, rgba(255, 255, 255, 0.34) 50%, rgba(255, 232, 165, 0.2) 52%, transparent 75%);
  transform: translateX(-120%);
  pointer-events: none;
}
.hero.opened .light-sweep { animation: sweepLight 2s cubic-bezier(0.25, 1, 0.5, 1) 6.1s forwards; }
@keyframes sweepLight { to { transform: translateX(120%); } }

.scrim {
  position: absolute;
  inset: 0;
  z-index: 5;
  background:
    radial-gradient(circle at 50% 50%, transparent 35%, rgba(0, 0, 0, 0.42) 100%),
    linear-gradient(180deg, rgba(10, 6, 6, 0.6) 0%, rgba(10, 6, 6, 0.06) 45%, rgba(10, 6, 6, 0.78) 100%);
  opacity: 0;
}
.hero.opened .scrim { animation: fadeIn 1.4s ease 6s forwards; }
@keyframes fadeIn { to { opacity: 1; } }

.inner-frame {
  position: absolute;
  inset: 22px;
  border: 1px solid rgba(235, 198, 88, 0.3);
  z-index: 6;
  pointer-events: none;
  opacity: 0;
}
.hero.opened .inner-frame { animation: fadeIn 1.4s ease 6.6s forwards; }

/* ---------- SKETCHING HAND (transform-only, GPU friendly) ---------- */
.sketch-hand {
  position: absolute;
  top: 0;
  left: 0;
  width: 200px;
  height: 200px;
  z-index: 8;
  opacity: 0;
  transform-origin: 7px 7px;
  filter: drop-shadow(0 12px 16px rgba(0, 0, 0, 0.3));
  will-change: transform, opacity;
}
.sketch-hand svg { width: 100%; height: 100%; display: block; overflow: visible; }
.sketch-hand img { width: 100%; height: 100%; object-fit: contain; display: block; }
.hero.opened .sketch-hand { animation: animateHand 4.2s linear 2.3s forwards; }

/* x travels in step with the paint wipe, so the brush tip is always at the paint's edge */
@keyframes animateHand {
  0%   { opacity: 0; transform: translate3d(-8vw, 14vh, 0) rotate(-4deg); }
  1.5% { opacity: 1; transform: translate3d(-4vw, 18vh, 0) rotate(-3deg); }
  4.6% { transform: translate3d(24vw, 15vh, 0) rotate(0deg); }
  9.2% { transform: translate3d(50vw, 27.8vh, 0) rotate(0deg); }
  13.8% { transform: translate3d(76vw, 16.6vh, 0) rotate(0deg); }
  18.3% { transform: translate3d(102vw, 25.4vh, 0) rotate(4deg); }
  24.0% { transform: translate3d(108vw, 9vh, 0) rotate(4deg); }
  33.3% { transform: translate3d(-2vw, 62vh, 0) rotate(-3deg); }
  37.9% { transform: translate3d(24vw, 54vh, 0) rotate(0deg); }
  42.5% { transform: translate3d(50vw, 66.8vh, 0) rotate(0deg); }
  47.1% { transform: translate3d(76vw, 55.6vh, 0) rotate(0deg); }
  51.7% { transform: translate3d(102vw, 64.4vh, 0) rotate(4deg); }
  57.3% { transform: translate3d(108vw, 48vh, 0) rotate(4deg); }
  66.7% { transform: translate3d(-2vw, 89vh, 0) rotate(-3deg); }
  71.2% { transform: translate3d(24vw, 85vh, 0) rotate(0deg); }
  75.8% { transform: translate3d(50vw, 91.4vh, 0) rotate(0deg); }
  80.4% { transform: translate3d(76vw, 85.8vh, 0) rotate(0deg); }
  85.0% { transform: translate3d(102vw, 90.2vh, 0) rotate(4deg); }
  90.7% { transform: translate3d(108vw, 75vh, 0) rotate(4deg); }
  99%  { opacity: 1; }
  100% { opacity: 0; transform: translate3d(112vw, 76vh, 0) rotate(6deg); }
}

/* ---------- SPARKLES ---------- */
.sparkles { position: absolute; inset: 0; z-index: 6; pointer-events: none; }
.sparkles span {
  position: absolute;
  border-radius: 50%;
  background: #ffe89e;
  box-shadow: 0 0 8px #d4af37;
  opacity: 0;
  animation: floatSparkle 7s ease-in-out infinite;
}
@keyframes floatSparkle {
  0%, 100% { opacity: 0; transform: translateY(0) scale(0.6); }
  50%      { opacity: 0.8; transform: translateY(-32px) scale(1.15); }
}

/* ---------- EDITORIAL OVERLAY ---------- */
.content-overlay {
  position: absolute;
  inset: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(24px, 5vh, 44px);
  align-items: center;
  text-align: center;
  padding: clamp(24px, 3vh, 40px) 24px clamp(96px, 18vh, 170px);
  pointer-events: none;
}

.brand-header { display: flex; flex-direction: column; align-items: center; }

.brand-badge {
  padding: 8px 22px;
  border-radius: 999px;
  background: rgba(18, 12, 10, 0.4);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(235, 198, 88, 0.45);
  color: var(--champagne);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  opacity: 0;
  transform: translateY(10px);
}
.hero.opened .brand-badge { animation: riseIn 0.9s var(--ease-out) 6s forwards; }
@keyframes riseIn { to { opacity: 1; transform: translateY(0); } }

/* Headline: small italic lead-in, then a large gold-champagne title.
   Each line rises from behind a mask. */
.hero-title {
  margin: 22px 0 0;
  font-family: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
  font-weight: 400;
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.title-line { display: block; overflow: hidden; padding: 0.08em 0.12em 0.16em; }
.title-line.lead > span { transform: translateY(115%); opacity: 0; }

.title-line.lead {
  font-size: clamp(20px, 2.6vw, 34px);
  font-style: italic;
  letter-spacing: 0.06em;
  color: rgba(255, 255, 255, 0.88);
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.6);
}
.title-line.lead > span { display: flex; align-items: center; gap: 18px; }
.title-line.lead > span::before,
.title-line.lead > span::after {
  content: '';
  width: clamp(28px, 6vw, 72px);
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(235, 208, 122, 0.9));
}
.title-line.lead > span::after { transform: scaleX(-1); }

.title-line.main {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  column-gap: 0.28em;
  font-size: clamp(34px, 8.5vw, 120px);
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0.02em;
  padding: 0.1em 0.3em 0.3em;
  margin: 0 -0.3em;
  filter: drop-shadow(0 6px 18px rgba(0, 0, 0, 0.55));
}
.w {
  display: block;
  transform: translateY(115%);
  opacity: 0;
  background: linear-gradient(180deg, #fffaf0 0%, #f6e3a1 48%, #d4af37 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}
.hero.opened .l1 { animation: lineRise 1.1s var(--ease-out) 6.2s forwards; }
.hero.opened .w1 { animation: lineRise 1.3s var(--ease-out) 6.4s forwards; }
.hero.opened .w2 { animation: lineRise 1.3s var(--ease-out) 6.6s forwards; }
@keyframes lineRise { to { transform: translateY(0); opacity: 1; } }

.title-divider {
  position: relative;
  width: 0;
  height: 1px;
  margin-top: 18px;
  background: linear-gradient(90deg, transparent, #ebd07a, transparent);
}
.title-divider::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  width: 7px;
  height: 7px;
  background: #ebd07a;
  transform: translate(-50%, -50%) rotate(45deg);
  box-shadow: 0 0 10px rgba(235, 208, 122, 0.7);
  opacity: 0;
}
.hero.opened .title-divider::after { animation: fadeIn 0.6s ease 7.6s forwards; }
.hero.opened .title-divider { animation: expandDivider 1.1s var(--ease-out) 7s forwards; }
@keyframes expandDivider { to { width: 160px; } }

.bottom-cta {
  max-width: 560px;
  opacity: 0;
  transform: translateY(18px);
  pointer-events: auto;
}
.hero.opened .bottom-cta { animation: riseIn 1s var(--ease-out) 7.1s forwards; }

.bottom-cta p {
  color: rgba(255, 255, 255, 0.9);
  font-size: clamp(15px, 1.4vw, 17px);
  line-height: 1.7;
  margin: 0 0 26px;
  text-shadow: 0 2px 14px rgba(0, 0, 0, 0.55);
}

.btn-group { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }

.btn {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 15px 32px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  transition: transform 0.3s var(--ease-out), box-shadow 0.3s ease, background 0.3s ease, border-color 0.3s ease;
}
.btn:focus-visible { outline: 2px solid var(--champagne); outline-offset: 3px; }

.btn-primary {
  background: linear-gradient(135deg, #f7ecc8 0%, #d9b45a 100%);
  color: #1a1208;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.32);
}
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 16px 36px rgba(0, 0, 0, 0.42); }

.btn-glass {
  background: rgba(255, 255, 255, 0.1);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.4);
}
.btn-glass:hover { background: rgba(255, 255, 255, 0.2); border-color: rgba(235, 198, 88, 0.7); transform: translateY(-2px); }

/* ---------- RIBBON-CUTTING GATE: ivory doors tied with a navy ribbon.
   On tap the ribbon is cut, its two halves fall away, then the doors part up and down. ---------- */
.gate-stage { position: absolute; inset: 0; z-index: 40; overflow: hidden; cursor: pointer; outline: none; }
.hero.opened .gate-stage { pointer-events: none; }

.gate-panel {
  position: absolute;
  left: 0;
  right: 0;
  height: 50.1%;
  background:
    repeating-linear-gradient(45deg, rgba(184, 146, 58, 0.05) 0 1px, transparent 1px 14px),
    linear-gradient(180deg, #fbf7ee 0%, #f1e8d3 100%);
  will-change: transform;
  transition: transform 1.3s cubic-bezier(0.76, 0, 0.24, 1) 0.6s;
}
.gp-top { top: 0; border-bottom: 1px solid rgba(184, 146, 58, 0.7); box-shadow: 0 16px 40px rgba(70, 50, 15, 0.22); }
.gp-bottom { bottom: 0; border-top: 1px solid rgba(184, 146, 58, 0.7); box-shadow: 0 -16px 40px rgba(70, 50, 15, 0.22); }
.gate-panel::before {
  content: '';
  position: absolute;
  left: 22px;
  right: 22px;
  border: 1px solid rgba(184, 146, 58, 0.45);
}
.gp-top::before { top: 22px; bottom: 0; border-bottom: none; }
.gp-bottom::before { top: 0; bottom: 22px; border-top: none; }
.hero.opened .gp-top { transform: translateY(-101%); }
.hero.opened .gp-bottom { transform: translateY(101%); }

/* the ribbon: navy satin with gold edges, cut in the middle with a V notch */
.ribbon {
  position: absolute;
  top: 50%;
  height: 54px;
  margin-top: -27px;
  width: 50%;
  z-index: 2;
  background:
    linear-gradient(180deg, transparent 0 7px, rgba(217, 180, 90, 0.9) 7px 8px, transparent 8px calc(100% - 8px), rgba(217, 180, 90, 0.9) calc(100% - 8px) calc(100% - 7px), transparent calc(100% - 7px)),
    linear-gradient(180deg, #2d3860 0%, #161c33 50%, #243055 100%);
  border-top: 2px solid #d9b45a;
  border-bottom: 2px solid #d9b45a;
  box-sizing: border-box;
  filter: drop-shadow(0 8px 10px rgba(20, 20, 40, 0.35));
  will-change: transform, opacity;
  transition: transform 1s cubic-bezier(0.5, 0, 0.9, 0.45), opacity 0.9s ease 0.1s;
}
.ribbon-l {
  left: 0;
  transform-origin: 0 50%;
  clip-path: polygon(0 0, 100% 0, calc(100% - 12px) 50%, 100% 100%, 0 100%);
}
.ribbon-r {
  right: 0;
  transform-origin: 100% 50%;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 12px 50%);
}
.hero.opened .ribbon-l { transform: translate(-5vw, 90vh) rotate(-16deg); opacity: 0; }
.hero.opened .ribbon-r { transform: translate(5vw, 90vh) rotate(16deg); opacity: 0; }

.gate-mark {
  position: absolute;
  inset: 0;
  z-index: 3;
  color: #1a2238;
  transition: opacity 0.4s ease, transform 0.6s var(--ease-out);
}
.hero.opened .gate-mark { opacity: 0; transform: scale(1.04); }

/* monogram seal pinned over the cut point */
.mono {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 84px;
  height: 84px;
  margin: -42px 0 0 -42px;
  border-radius: 50%;
  border: 1px solid #d9b45a;
  display: grid;
  place-items: center;
  background: #1a2238;
  color: #f1e3b8;
  box-shadow: 0 0 0 5px #1a2238, 0 0 0 6px #d9b45a, 0 10px 24px rgba(20, 20, 40, 0.35);
}
.mono span { font-family: 'Cormorant Garamond', Georgia, serif; font-size: 42px; font-weight: 400; line-height: 1; }

.gate-text {
  position: absolute;
  left: 0;
  right: 0;
  top: calc(50% + 78px);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.gate-name { font-family: 'Cormorant Garamond', Georgia, serif; font-size: 28px; letter-spacing: 0.42em; padding-left: 0.42em; }
.gate-sub { margin-top: 6px; font-size: 11px; letter-spacing: 0.3em; padding-left: 0.3em; text-transform: uppercase; color: rgba(26, 34, 56, 0.7); }
.gate-hint { margin: 26px 0 0; font-size: 12px; letter-spacing: 0.14em; color: rgba(26, 34, 56, 0.65); animation: pulseHint 2.4s ease-in-out infinite; }
.gate-stage:focus-visible .mono { box-shadow: 0 0 0 5px #1a2238, 0 0 0 8px var(--champagne); }
@keyframes pulseHint { 0%, 100% { opacity: 0.35; } 50% { opacity: 0.9; } }

@media (max-width: 640px) {
  .content-overlay { justify-content: center; gap: clamp(26px, 5vh, 42px); padding: 24px 22px 22vh; }
  .brand-badge { font-size: 10px; padding: 7px 16px; letter-spacing: 0.18em; }
  .hero-title { margin-top: 16px; }
  .title-line.main { flex-direction: column; align-items: center; font-size: clamp(44px, 17vw, 76px); line-height: 1.02; }
  .title-line.lead { font-size: 18px; }
  .title-line.lead > span::before, .title-line.lead > span::after { width: 24px; }
  .title-divider { margin-top: 10px; }
  .bottom-cta { max-width: 320px; }
  .bottom-cta p { font-size: 14px; line-height: 1.6; margin-bottom: 18px; }
  .btn-group { flex-direction: column; gap: 16px; }
  .ribbon { height: 42px; margin-top: -21px; }
  .mono { width: 72px; height: 72px; margin: -36px 0 0 -36px; }
  .gate-text { top: calc(50% + 66px); }
  .btn { width: 100%; padding: 14px 20px; font-size: 12px; }
  .arch-annotations { display: none; }
  .sketch-hand { width: 130px; height: 130px; transform-origin: 4.5px 4.5px; }
  .inner-frame { inset: 12px; }
  .gate-name { font-size: 22px; }
  /* Phone: photo fills the whole screen (slight zoom is fine), no blurred bars */
  .band { background-size: cover; background-position: 58% center; }
  .estate-photo::before { display: none; }
}

/* ---------- REDUCED MOTION: show the final composition, no animation ---------- */
.hero.reduced *,
.hero.reduced *::before,
.hero.reduced *::after { animation: none !important; transition: none !important; }
.hero.reduced .stage-card,
.hero.reduced .estate-photo { transform: none; }
.hero.reduced .estate-photo::before { opacity: 1; }
.hero.reduced .band { clip-path: inset(var(--t) 0 var(--b) 0); }
.hero.reduced .band-wrap { transform: none; }
.hero.reduced .scrim,
.hero.reduced .inner-frame,
.hero.reduced .brand-badge,
.hero.reduced .bottom-cta { opacity: 1; transform: none; }
.hero.reduced .title-line.lead > span,
.hero.reduced .w { opacity: 1; transform: none; }
.hero.reduced .title-divider { width: 160px; }
.hero.reduced .title-divider::after { opacity: 1; }
.hero.reduced .sketch-hand,
.hero.reduced .arch-lines { display: none; }
</style>
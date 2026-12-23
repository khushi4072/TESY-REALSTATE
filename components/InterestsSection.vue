<script setup lang="ts">
withDefaults(defineProps<{ heading?: 'h1' | 'h2' }>(), { heading: 'h2' })

const interests = [
  { label: 'Rental', icon: 'M8 15a4 4 0 1 1 3.5-2L20 21.5M16 17.5l2-2M7 11h.01', detail: 'Explore rental-led property opportunities.' },
  { label: 'Lifestyle', icon: 'M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6', detail: 'Discover farmhouse and legacy living.' },
  { label: 'Investment', icon: 'M3 17l6-6 4 4 8-9M15 6h6v6', detail: 'Find long-term real estate value.' },
  { label: 'Entry & Exit', icon: 'M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4', detail: 'Plan the right entry and exit strategy.' },
  { label: 'Property Portfolio', icon: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16', detail: 'Build a balanced property portfolio.' },
]

const selectedInterest = ref('')
const modalOpen = ref(false)
const root = ref<HTMLElement | null>(null)
// 'wait' hides the cards until the section scrolls into view, then they animate in
const reveal = ref<'' | 'wait' | 'in'>('')
let io: IntersectionObserver | null = null

onMounted(() => {
  if (!root.value) return
  reveal.value = 'wait'
  io = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    reveal.value = 'in'
    io?.disconnect()
  }, { threshold: 0.15 })
  io.observe(root.value)
})
onBeforeUnmount(() => io?.disconnect())

function openInterest(interest: string) {
  selectedInterest.value = interest
  modalOpen.value = true
}
</script>

<template>
  <div ref="root" class="interests-page" :class="[{ compact: heading === 'h2' }, reveal]">
    <section class="interests-hero">
      <div class="glow glow-one" aria-hidden="true"></div>
      <div class="glow glow-two" aria-hidden="true"></div>
      <div class="container interests-content">
        <span class="kicker">Personalised property guidance</span>
        <component :is="heading" class="interests-title">What's Your Interest?</component>
        <p class="intro">Choose the option that best describes your goal. We will open a free consultation form with your selection already attached.</p>

        <div class="interest-grid">
          <button
            v-for="(interest, index) in interests"
            :key="interest.label"
            type="button"
            class="interest-badge"
            :style="{ '--delay': `${index * 90}ms` }"
            @click="openInterest(interest.label)"
          >
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path :d="interest.icon" /></svg>
            <span class="number">0{{ index + 1 }}</span>
            <strong>{{ interest.label }}</strong>
            <small>{{ interest.detail }}</small>
            <span class="arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>

    <HeroConsultationModal
      :open="modalOpen"
      mode="free"
      :initial-interest="selectedInterest"
      @close="modalOpen = false"
    />
  </div>
</template>

<style scoped>
.interests-page {
  min-height: calc(100dvh - 100px);
  background: #0b110d;
  color: #fffaf0;
}

.interests-hero {
  position: relative;
  min-height: calc(100dvh - 100px);
  display: grid;
  place-items: center;
  overflow: hidden;
  padding: 72px 0;
  background:
    radial-gradient(circle at 15% 20%, rgba(197,163,106,.18), transparent 32%),
    radial-gradient(circle at 85% 80%, rgba(39,79,51,.36), transparent 38%),
    linear-gradient(145deg, #08100b, #101710 55%, #070907);
}

/* home page: only as tall as its content, so Connect With Us follows closely */
.compact,
.compact .interests-hero {
  min-height: 0;
}

.compact .interests-hero {
  padding: 72px 0 40px;
}

/* room for the consultation tabs on both sides */
@media (min-width: 769px) {
  .interests-content { padding-inline: 56px; }
}

.interests-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  opacity: .15;
  background-image:
    linear-gradient(rgba(197,163,106,.28) 1px, transparent 1px),
    linear-gradient(90deg, rgba(197,163,106,.28) 1px, transparent 1px);
  background-size: 64px 64px;
  mask-image: radial-gradient(circle at center, #000, transparent 78%);
}

.glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(70px);
  opacity: .24;
  pointer-events: none;
}

.glow-one {
  width: 320px;
  height: 320px;
  left: -90px;
  top: 12%;
  background: #c5a36a;
}

.glow-two {
  width: 380px;
  height: 380px;
  right: -130px;
  bottom: 2%;
  background: #2d6542;
}

.interests-content {
  position: relative;
  z-index: 1;
  text-align: center;
}

.kicker {
  display: block;
  color: #e0bc70;
  font: 700 .74rem/1.2 'Montserrat', sans-serif;
  letter-spacing: .22em;
  text-transform: uppercase;
}

.interests-title {
  margin: 14px auto 18px;
  max-width: 900px;
  font: 600 clamp(2.8rem, 7vw, 6.4rem)/.98 'Cormorant Garamond', serif;
  letter-spacing: -.02em;
}

.intro {
  max-width: 710px;
  margin: 0 auto 42px;
  color: rgba(255,250,240,.72);
  font: 500 clamp(.95rem, 1.5vw, 1.12rem)/1.65 'Montserrat', sans-serif;
}

.interest-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 16px;
  max-width: 900px;
  margin: 0 auto;
}

.interest-badge {
  position: relative;
  grid-column: span 2;
  min-height: 112px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-end;
  overflow: hidden;
  box-sizing: border-box;
  padding: 18px 20px;
  border: 1px solid rgba(224,188,112,.42);
  border-radius: 22px;
  background: linear-gradient(145deg, rgba(255,255,255,.09), rgba(255,255,255,.025));
  color: #fffaf0;
  text-align: left;
  cursor: pointer;
  box-shadow: 0 18px 42px rgba(0,0,0,.24);
  transition: transform .28s ease, border-color .28s ease, background .28s ease;
  animation: badge-in .65s ease both;
  animation-delay: var(--delay);
}

.interest-badge:nth-child(4) {
  grid-column: 2 / span 2;
}

.interest-badge:nth-child(5) {
  grid-column: 4 / span 2;
}

.interest-badge:hover,
.interest-badge:focus-visible {
  transform: translateY(-8px);
  border-color: #e0bc70;
  background: linear-gradient(145deg, rgba(224,188,112,.22), rgba(255,255,255,.045));
  outline: none;
}

.number {
  position: absolute;
  top: 20px;
  right: 22px;
  color: rgba(224,188,112,.55);
  font: 700 .72rem/1 'Montserrat', sans-serif;
  letter-spacing: .12em;
}

.interest-badge strong {
  font: 600 clamp(1.3rem, 1.9vw, 1.6rem)/1.05 'Cormorant Garamond', serif;
}

.interest-badge small {
  margin-top: 6px;
  padding-right: 34px;
  color: rgba(255,250,240,.62);
  font: 500 .78rem/1.45 'Montserrat', sans-serif;
}

.arrow {
  position: absolute;
  right: 22px;
  bottom: 22px;
  color: #e0bc70;
  font-size: 1.25rem;
  transition: transform .25s ease;
}

.interest-badge:hover .arrow,
.interest-badge:focus-visible .arrow {
  transform: translateX(5px);
}

@keyframes badge-in {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 820px) {
  .interests-hero {
    padding: 48px 0;
  }

  .interest-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .interest-badge,
  .interest-badge:nth-child(4),
  .interest-badge:nth-child(5) {
    grid-column: auto;
  }

  .interest-badge:last-child {
    grid-column: span 2;
  }
}

@media (max-width: 520px) {
  .interests-page,
  .interests-hero {
    min-height: auto;
  }

  .interest-grid {
    grid-template-columns: 1fr;
  }

  .interest-badge,
  .interest-badge:last-child {
    grid-column: auto;
    min-height: 150px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .interest-badge {
    animation: none;
  }

  .interest-badge,
  .arrow {
    transition: none;
  }
}
@media (max-width: 768px) { .compact .interests-hero { padding: 56px 0 32px; } }
.icon { display: none; }
.wait .interest-badge { animation: none; opacity: 0; }

@media (max-width: 600px) {
  .interests-hero { padding: 56px 0; }
  .interests-content { padding-inline: 14px; }
  .kicker { letter-spacing: .14em; }
  .interests-title { margin: 10px auto 10px; font-size: clamp(2rem, 9.6vw, 3.1rem); letter-spacing: -.01em; }
  .intro { margin-bottom: 24px; font-size: .95rem; line-height: 1.5; }
  .interest-grid { grid-template-columns: 1fr 1fr; gap: 10px; max-width: 420px; }
  .interest-badge,
  .interest-badge:nth-child(4),
  .interest-badge:nth-child(5) { grid-column: auto; min-height: 104px; justify-content: space-between; padding: 14px; border-radius: 16px; }
  .interest-badge:last-child { grid-column: span 2; }
  .interest-badge strong { font-size: clamp(1.05rem, 5vw, 1.2rem); white-space: nowrap; }
  .interest-badge small, .arrow { display: none; }
  .interest-badge:active { transform: scale(.96); border-color: #e0bc70; background: linear-gradient(145deg, rgba(224,188,112,.34), rgba(255,255,255,.06)); }
  .number { display: none; }
  .icon { display: block; box-sizing: border-box; width: 36px; height: 36px; padding: 8px; border-radius: 10px; background: linear-gradient(135deg, #f3d678, #cf9b30); fill: none; stroke: #1d1405; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
}
@media (prefers-reduced-motion: reduce) { .interest-badge { animation: none; } }
</style>

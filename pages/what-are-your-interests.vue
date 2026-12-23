<script setup lang="ts">
useHead({
  title: 'What Are Your Interests? | VD Vanchers',
  meta: [{ name: 'description', content: 'Choose your property interest and request a free consultation with VD Vanchers.' }],
})

const interests = [
  { label: 'Rental', detail: 'Explore rental-led property opportunities.' },
  { label: 'Lifestyle', detail: 'Discover farmhouse and legacy living.' },
  { label: 'Investment', detail: 'Find long-term real estate value.' },
  { label: 'Entry and Exit', detail: 'Plan the right entry and exit strategy.' },
  { label: 'Property Portfolio', detail: 'Build a balanced property portfolio.' },
]

const selectedInterest = ref('')
const modalOpen = ref(false)

function openInterest(interest: string) {
  selectedInterest.value = interest
  modalOpen.value = true
}
</script>

<template>
  <main class="interests-page">
    <section class="interests-hero">
      <div class="glow glow-one" aria-hidden="true"></div>
      <div class="glow glow-two" aria-hidden="true"></div>
      <div class="container interests-content">
        <span class="kicker">Personalised property guidance</span>
        <h1>What Are Your Interests?</h1>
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
  </main>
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

h1 {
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
  max-width: 1160px;
  margin: 0 auto;
}

.interest-badge {
  position: relative;
  grid-column: span 2;
  min-height: 180px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-end;
  overflow: hidden;
  box-sizing: border-box;
  padding: 24px;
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
  font: 600 clamp(1.45rem, 2.4vw, 2.1rem)/1.05 'Cormorant Garamond', serif;
}

.interest-badge small {
  margin-top: 8px;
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
</style>

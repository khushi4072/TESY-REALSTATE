<script setup lang="ts">
const modalOpen = ref(false)
</script>

<template>
  <section class="connect">
    <div class="connect-content">
      <span class="connect-kicker">Signature estate living</span>
      <h2>Connect With Us</h2>
      <p>Walk the estate, meet the team, and experience it firsthand.</p>
      <button type="button" class="connect-button" @click="modalOpen = true">Book Free Consultation</button>
    </div>
    <HeroConsultationModal :open="modalOpen" mode="free" @close="modalOpen = false" />
  </section>
</template>

<style scoped>
.connect { position: relative; min-height: 100vh; min-height: 100dvh; display: grid; place-items: center; overflow: hidden; isolation: isolate; padding: 72px 20px; background: radial-gradient(ellipse at 50% 40%, #243226, #0b110d 72%); color: #fffaf0; text-align: center; }
.connect-content { max-width: 860px; }
.connect-kicker { display: block; color: #f0ca5d; font: 700 .74rem/1.4 'Montserrat', sans-serif; letter-spacing: .22em; text-transform: uppercase; }
h2 { margin: 16px 0 14px; font: 700 clamp(1.3rem, 7vw, 4.4rem)/1.1 'Cinzel', serif; letter-spacing: .05em; text-transform: uppercase; white-space: nowrap; color: #f3d678; text-shadow: 0 4px 22px rgba(0,0,0,.7); }
p { font: italic 600 clamp(1.25rem, 2.4vw, 1.9rem)/1.35 'Cormorant Garamond', serif; color: #f8eed4; }
.connect-button { margin-top: 26px; min-height: 46px; padding: 12px 26px; border: 1px solid #fff0b8; border-radius: 999px; background: linear-gradient(110deg, #cf9b30, #f3d678 50%, #cf9b30); color: #1d1405; font: 700 .76rem/1.2 'Montserrat', sans-serif; letter-spacing: .1em; text-transform: uppercase; cursor: pointer; box-shadow: 0 14px 36px rgba(0,0,0,.5); transition: transform .25s ease, filter .25s ease; }
.connect-button:hover { transform: translateY(-3px); filter: brightness(1.07); }
.connect-button:focus-visible { outline: 3px solid #fff8cb; outline-offset: 4px; }
@media (prefers-reduced-motion: reduce) { .connect-button { transition: none; } }
@media (max-width: 768px) and (orientation: portrait) {
  .connect { padding: 72px 22px 92px; }
  h2 { font-size: clamp(1.4rem, 8vw, 2.4rem); letter-spacing: .02em; }
  p { font-size: 1.4rem; }
  .connect-button { min-height: 44px; margin-top: 22px; padding: 11px 22px; letter-spacing: .04em; }
  .connect-button:active { transform: scale(.97); }
}
</style>

<script setup lang="ts">
// The Paid and Free consultation forms: tabs on the left and right edges of the screen.
// Fixed, so they stay in reach from the first section to the last.
withDefaults(defineProps<{ visible?: boolean; underHeader?: boolean }>(), { visible: true, underHeader: false })

const open = ref(false)
const mode = ref<'paid' | 'free'>('paid')
function show(next: 'paid' | 'free') {
  mode.value = next
  open.value = true
}
</script>

<template>
  <div class="consultation-tabs" :class="{ visible, 'under-header': underHeader }">
    <button type="button" class="consultation-tab paid" @click="show('paid')">Paid Consultation</button>
    <button type="button" class="consultation-tab free" @click="show('free')">Free Consultation</button>
    <HeroConsultationModal :open="open" :mode="mode" @close="open = false" />
  </div>
</template>

<style scoped>
/* only the buttons take clicks, so the content underneath stays usable */
.consultation-tabs { position: fixed; inset: 0; z-index: 60; pointer-events: none; visibility: hidden; opacity: 0; transition: opacity .45s ease, visibility .45s; }
.consultation-tabs.visible { opacity: 1; visibility: visible; }
.consultation-tabs.under-header { z-index: 45; }
.visible .consultation-tab { pointer-events: auto; }
.consultation-tab { position: absolute; top: 50%; display: flex; align-items: center; justify-content: center; width: 46px; padding: 24px 0; border: 1px solid #fff0b8; border-right: 0; border-radius: 14px 0 0 14px; background: linear-gradient(180deg, #f3d678, #cf9b30); color: #1d1405; font: 700 .74rem/1 'Montserrat', sans-serif; letter-spacing: .12em; text-transform: uppercase; white-space: nowrap; writing-mode: vertical-rl; cursor: pointer; box-shadow: 0 10px 28px rgba(0,0,0,.45); transition: width .25s ease, filter .25s ease; }
.paid { left: 0; transform: translateY(-50%) rotate(180deg); }
.free { right: 0; transform: translateY(-50%); }
.consultation-tab:hover, .consultation-tab:focus-visible { width: 54px; filter: brightness(1.08); }
.consultation-tab:focus-visible { outline: 2px solid #fff8cb; outline-offset: 3px; }

/* phones: the same side tabs, slimmer */
@media (max-width: 768px), (max-height: 500px) {
  .consultation-tab, .consultation-tab:hover, .consultation-tab:focus-visible { width: 24px; }
  .consultation-tab { padding: 10px 0; border-radius: 8px 0 0 8px; font-size: .56rem; letter-spacing: .04em; }
  .consultation-tab:active { filter: brightness(1.2); }
}
/* upright phones: level with the lower farmhouse photos, so the tabs never cover card text */
@media (max-width: 768px) and (orientation: portrait) {
  .consultation-tab { top: 61%; }
}
@media (prefers-reduced-motion: reduce) { .consultation-tabs, .consultation-tab { transition: none; } }
</style>

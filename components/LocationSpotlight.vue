<script setup lang="ts">
import { locations } from '~/data/locations'

defineProps<{ location: (typeof locations)[number] }>()

// Load the other cities' photos up front so a change never slides in an empty frame.
onMounted(() => locations.forEach((l) => { new Image().src = l.img }))
</script>

<template>
  <div class="spotlight" aria-live="polite">
    <Transition name="slide">
      <figure :key="location.key">
        <img :src="location.img" :alt="`${location.place}, ${location.name}`" />
        <figcaption>
          <span class="city">{{ location.name }}</span>
          <strong>{{ location.place }}</strong>
          <p>{{ location.blurb }}</p>
          <ul>
            <li v-for="spot in location.spots" :key="spot">{{ spot }}</li>
          </ul>
          <a :href="location.credit.url" target="_blank" rel="noopener noreferrer">Photo: {{ location.credit.by }}, {{ location.credit.license }}, cropped</a>
        </figcaption>
      </figure>
    </Transition>
  </div>
</template>

<style scoped>
.spotlight { position: relative; width: 100%; height: 100%; overflow: hidden; border: 1px solid rgba(242,199,102,.45); border-radius: 22px; background: #132016; box-shadow: 0 24px 60px rgba(0,0,0,.45); }
figure { position: absolute; inset: 0; margin: 0; }
img { width: 100%; height: 100%; object-fit: cover; }
figcaption { position: absolute; inset: auto 0 0; padding: 90px 26px 20px; background: linear-gradient(0deg, rgba(6,10,7,.95) 30%, rgba(6,10,7,.72) 65%, transparent); color: #fffaf0; font-family: 'Montserrat', sans-serif; }
.city { display: block; color: #f0ca5d; font-size: .72rem; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; }
strong { display: block; margin-top: 4px; font: 600 clamp(1.6rem, 2.6vw, 2.4rem)/1.1 'Cormorant Garamond', serif; }
p { margin: 8px 0 0; color: #e9e4d6; font-size: .86rem; line-height: 1.5; }
ul { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0 0; padding: 0; list-style: none; }
li { padding: 6px 12px; border: 1px solid rgba(240,202,93,.5); border-radius: 999px; color: #f8eed4; font-size: .74rem; }
a { display: inline-block; margin-top: 12px; color: rgba(255,250,240,.66); font-size: .66rem; }
a:hover { text-decoration: underline; }

/* the next city comes in from the right and pushes the last one out to the left */
.slide-enter-active, .slide-leave-active { transition: transform .7s cubic-bezier(.65, 0, .2, 1); }
.slide-enter-from { transform: translateX(100%); }
.slide-leave-to { transform: translateX(-100%); }

@media (max-width: 768px), (max-height: 500px) {
  .spotlight { border-radius: 16px; }
  figcaption { padding: 44px 14px 10px; }
  .city { font-size: .64rem; }
  strong { margin-top: 2px; font-size: 1.35rem; }
  p { display: none; }
  ul { gap: 5px; margin-top: 6px; }
  li { padding: 4px 8px; font-size: .66rem; }
  a { margin-top: 6px; font-size: .6rem; }
}
/* phones with little height: photo on the left, text on the right */
@media (max-width: 768px) and (max-height: 779px) and (orientation: portrait) {
  figure { display: grid; grid-template-columns: 40% minmax(0, 1fr); }
  img { min-height: 0; }
  figcaption { position: static; align-self: center; padding: 8px 12px; background: none; }
  strong { font-size: 1.1rem; }
  ul { display: none; }
}
@media (prefers-reduced-motion: reduce) { .slide-enter-active, .slide-leave-active { transition: none; } }
</style>

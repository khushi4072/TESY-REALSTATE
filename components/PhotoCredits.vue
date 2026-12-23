<script setup lang="ts">
import { locations } from '~/data/locations'
</script>

<template>
  <details class="photo-credits">
    <summary>Photo credits</summary>
    <p>
      <template v-for="(l, i) in locations" :key="l.key">
        <a :href="l.credit.url" target="_blank" rel="noopener noreferrer">{{ l.place }}, {{ l.name }}</a>
        by {{ l.credit.by }} ({{ l.credit.license }}){{ i < locations.length - 1 ? '; ' : '. ' }}
      </template>
      Via Wikimedia Commons, resized or cropped.
    </p>
  </details>
</template>

<style scoped>
.photo-credits { max-width: 760px; margin: 28px auto 0; color: rgba(255,250,240,.62); font: 500 .7rem/1.6 'Montserrat', sans-serif; text-align: center; }
summary { display: inline-block; padding: 8px; cursor: pointer; }
p { margin: 4px 0 0; font: inherit; color: inherit; }
a { text-decoration: underline; }
</style>

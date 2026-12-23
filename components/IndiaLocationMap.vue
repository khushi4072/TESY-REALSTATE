<script setup lang="ts">
import type { Ref } from 'vue'

type Location = {
  key: string
  name: string
  note: string
  lon: number
  lat: number
  side: string
  lx: number
  ly: number
}

const props = withDefaults(defineProps<{
  locations: Location[]
  activeLoc: string | null
  // false holds the draw-in animation until the parent shows the map
  visible?: boolean
  // on phones, use bigger labels with the name only
  large?: boolean
}>(), { visible: true, large: false })

const phone = ref(false)
const zoomed = computed(() => props.large && phone.value)
// upright phones: a taller map, centred on the mainland (the north-east reaches the right edge), with only the active city labelled, so nothing covers the country
const portrait = ref(false)
const tall = computed(() => props.large && portrait.value)
const stretch = computed(() => (tall.value ? 1.1 : 1))

const emit = defineEmits<{
  focus: [key: string]
  clear: []
}>()

const frame = ref<HTMLElement | null>(null)
let observer: IntersectionObserver | null = null

const SCALE = 14
const PILL_W = 140
const PILL_H = 38
const PHONE_PILL_W = 102
// label heights on phones, evenly spaced so each one is easy to tap
const PHONE_LY: Record<string, number> = { delhi: 22, gurugram: 68, noida: 114, faridabad: 160 }

const project = (lon: number, lat: number): [number, number] => [
  +((lon - 68) * SCALE).toFixed(1),
  +((37.5 - lat) * SCALE * stretch.value).toFixed(1),
]

const outline: [number, number][] = [
  [74.3, 37.0], [75.9, 36.6], [77.8, 35.5], [78.9, 34.3], [78.4, 32.6], [79.0, 31.3], [80.2, 30.4],
  [80.1, 28.8], [81.4, 28.2], [82.7, 27.6], [84.1, 27.4], [85.6, 26.8], [87.3, 26.4], [88.1, 26.5],
  [88.2, 27.3], [88.8, 27.9], [89.0, 27.2], [89.8, 26.7], [91.5, 26.8], [92.1, 27.0], [92.5, 27.9],
  [93.8, 28.6], [95.2, 29.3], [96.3, 28.9], [97.3, 28.2], [96.9, 27.2], [96.0, 26.6], [95.2, 26.0],
  [94.6, 25.0], [94.2, 23.8], [93.4, 23.0], [93.1, 22.2], [92.5, 22.9], [92.3, 24.0], [91.6, 24.1],
  [91.2, 25.2], [90.0, 25.2], [89.8, 26.0], [89.0, 26.0], [88.4, 25.3], [88.1, 24.3], [88.7, 23.3],
  [89.0, 22.2], [88.9, 21.6], [87.0, 21.5], [86.9, 20.7], [86.0, 19.9], [85.1, 19.3], [84.0, 18.3],
  [82.3, 16.7], [81.2, 16.0], [80.3, 15.5], [80.2, 13.4], [79.9, 11.9], [79.8, 10.3], [79.3, 9.3],
  [78.2, 8.9], [77.5, 8.1], [76.6, 8.9], [75.8, 11.0], [74.8, 12.9], [74.0, 15.0], [73.4, 16.8],
  [72.8, 19.0], [72.8, 20.5], [72.7, 21.3], [72.2, 21.0], [71.0, 20.7], [70.0, 21.0], [69.0, 22.3],
  [70.0, 22.8], [68.9, 23.4], [68.2, 23.7], [68.7, 24.3], [70.0, 24.2], [71.0, 25.4], [70.2, 26.0],
  [70.0, 27.2], [71.0, 27.9], [72.2, 29.0], [73.4, 29.9], [74.5, 31.0], [74.6, 32.0], [74.0, 32.9],
  [74.6, 33.4], [73.8, 34.5],
]

const indiaPath = computed(
  () => 'M' + outline.map(([lon, lat]) => project(lon, lat).join(',')).join(' L') + ' Z',
)

const markers = computed(() =>
  props.locations.map((location, i) => {
    const [x, y] = project(location.lon, location.lat)
    const w = zoomed.value ? PHONE_PILL_W : PILL_W
    const lx = tall.value ? -56 : zoomed.value ? (location.side === 'left' ? 0 : 274) : location.lx
    const ly = tall.value ? y - PILL_H / 2 : zoomed.value ? PHONE_LY[location.key] ?? location.ly : location.ly
    const ax = !tall.value && location.side === 'right' ? lx : lx + w
    const ay = ly + PILL_H / 2
    return { ...location, x, y, lx, ly, w, ax, ay, i }
  }),
)

const routePath = computed(() => {
  const points = [...markers.value].sort((a, b) => a.y - b.y)
  return points
    .map((point, i) =>
      i === 0
        ? `M${point.x},${point.y}`
        : `Q${((points[i - 1].x + point.x) / 2 + 26).toFixed(1)},${((points[i - 1].y + point.y) / 2).toFixed(1)} ${point.x},${point.y}`,
    )
    .join(' ')
})

function startObserver() {
  if (observer || !frame.value || !props.visible) return
  observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      frame.value?.classList.add('in-view')
      observer?.disconnect()
    }
  }, { threshold: 0.25 })
  observer.observe(frame.value)
}

let queries: [MediaQueryList, Ref<boolean>][] = []
const syncQueries = () => queries.forEach(([query, flag]) => { flag.value = query.matches })

onMounted(() => {
  queries = [
    [matchMedia('(max-width: 768px) and (orientation: portrait), (max-height: 500px)'), phone],
    [matchMedia('(max-width: 768px) and (orientation: portrait)'), portrait],
  ]
  syncQueries()
  queries.forEach(([query]) => query.addEventListener('change', syncQueries))
  startObserver()
})
watch(() => props.visible, startObserver)

onBeforeUnmount(() => {
  observer?.disconnect()
  queries.forEach(([query]) => query.removeEventListener('change', syncQueries))
})
</script>

<template>
  <div ref="frame" class="map-frame" :class="{ zoomed, tall }">
    <div class="radar" aria-hidden="true"></div>

    <svg :viewBox="tall ? '-62 0 474 456' : zoomed ? '-4 0 420 420' : '-50 0 500 420'" class="india-svg" role="img" aria-label="Map of India showing VD Vanchers locations">
      <defs>
        <pattern id="vd-dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="0.9" fill="#c5a36a" />
        </pattern>
        <clipPath id="vd-india">
          <path :d="indiaPath" />
        </clipPath>
        <radialGradient id="vd-glow" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#c5a36a" stop-opacity="0.16" />
          <stop offset="100%" stop-color="#c5a36a" stop-opacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="140" cy="190" rx="220" ry="200" fill="url(#vd-glow)" class="map-glow" />

      <g clip-path="url(#vd-india)">
        <rect x="-50" y="0" width="500" height="462" fill="url(#vd-dots)" class="land-dots" />
      </g>

      <path :d="indiaPath" pathLength="1" class="india-outline" />
      <path :d="routePath" pathLength="1" class="route" />
      <circle r="2.6" class="traveler">
        <animateMotion :path="routePath" dur="5s" repeatCount="indefinite" />
      </circle>

      <g class="leaders">
        <line
          v-for="marker in markers"
          :key="`leader-${marker.key}`"
          :x1="marker.x"
          :y1="marker.y"
          :x2="marker.ax"
          :y2="marker.ay"
          class="leader"
          :class="{ on: activeLoc === marker.key, dim: activeLoc && activeLoc !== marker.key }"
          :style="{ transitionDelay: 1.6 + marker.i * 0.25 + 's' }"
        />
      </g>

      <g
        v-for="marker in markers"
        :key="marker.key"
        class="loc"
        role="button"
        tabindex="0"
        :aria-label="`View ${marker.name} location`"
        :class="{ on: activeLoc === marker.key, dim: activeLoc && activeLoc !== marker.key }"
        :style="{ transitionDelay: 1.4 + marker.i * 0.25 + 's' }"
        @mouseenter="emit('focus', marker.key)"
        @mouseleave="emit('clear')"
        @pointerdown.stop="emit('focus', marker.key)"
        @click.stop="emit('focus', marker.key)"
        @keydown.enter.stop="emit('focus', marker.key)"
        @keydown.space.prevent.stop="emit('focus', marker.key)"
      >
        <circle :cx="marker.x" :cy="marker.y" r="5" class="ring" :style="{ animationDelay: marker.i * 0.5 + 's' }" />
        <circle :cx="marker.x" :cy="marker.y" r="5" class="ring" :style="{ animationDelay: marker.i * 0.5 + 1.3 + 's' }" />
        <circle :cx="marker.x" :cy="marker.y" r="10" class="halo" />
        <circle :cx="marker.x" :cy="marker.y" r="4.5" class="core" />

        <rect :x="marker.lx" :y="marker.ly" :width="marker.w" :height="PILL_H" :rx="zoomed ? 8 : 3" class="pill" />
        <template v-if="!zoomed">
          <text :x="marker.lx + 12" :y="marker.ly + 16" class="pill-name">{{ marker.name }}</text>
          <text :x="marker.lx + 12" :y="marker.ly + 30" class="pill-note">{{ marker.note }}</text>
        </template>
        <text v-else :x="marker.lx + marker.w / 2" :y="marker.ly + 26" class="pill-name zoom-name">{{ marker.name }}</text>
      </g>
    </svg>

    <div class="map-legend">
      <span class="legend-dot"></span> VD Vanchers location
    </div>
  </div>
</template>

<style scoped>
.map-frame { position: relative; width: 100%; }

.radar {
  position: absolute;
  width: 78%;
  aspect-ratio: 1;
  left: 50%;
  top: 44%;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: conic-gradient(from 0deg, rgba(197,163,106,0) 0deg, rgba(197,163,106,0.16) 50deg, rgba(197,163,106,0) 52deg);
  -webkit-mask-image: radial-gradient(circle, #000 25%, transparent 70%);
  mask-image: radial-gradient(circle, #000 25%, transparent 70%);
  opacity: 0;
  transition: opacity 2s ease 1s;
  animation: spinR 9s linear infinite;
  pointer-events: none;
}

.in-view .radar { opacity: 1; }

@keyframes spinR { to { rotate: 360deg; } }

.india-svg { position: relative; width: 100%; height: auto; display: block; overflow: visible; }
.map-glow { transform-box: fill-box; transform-origin: center; animation: glowBreath 8s ease-in-out infinite; }
.land-dots { opacity: 0; transition: opacity 2s ease 0.8s; }
.in-view .land-dots { opacity: 0.38; }

.india-outline {
  fill: rgba(197,163,106,0.03);
  stroke: var(--gold);
  stroke-opacity: 0.55;
  stroke-width: 1.2;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 3.2s cubic-bezier(0.5, 0, 0.2, 1);
}

.in-view .india-outline { stroke-dashoffset: 0; }

.route {
  fill: none;
  stroke: var(--gold);
  stroke-width: 1.2;
  stroke-opacity: 0.7;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 1.6s ease 2.2s;
}

.in-view .route { stroke-dashoffset: 0; }
.traveler { fill: #fff7e0; opacity: 0; filter: drop-shadow(0 0 4px #c5a36a); transition: opacity 0.6s ease 3.2s; }
.in-view .traveler { opacity: 1; }

.leader {
  stroke: var(--gold);
  stroke-opacity: 0;
  stroke-width: 1;
  stroke-dasharray: 3 3;
  transition: stroke-opacity 0.8s ease, stroke-width 0.3s;
}
.in-view .leader { stroke-opacity: 0.5; animation: dashFlow 1.4s linear infinite; }
.in-view .leader.on { stroke-opacity: 1; stroke-width: 1.4; }
.in-view .leader.dim { stroke-opacity: 0.18; }

@keyframes dashFlow { to { stroke-dashoffset: -12; } }

.loc { opacity: 0; transition: opacity 0.9s ease; cursor: pointer; }
.in-view .loc { opacity: 1; }
.in-view .loc.dim { opacity: 0.45; }

.loc .core { fill: var(--gold); stroke: #111; stroke-width: 1.5; }
.loc .halo { fill: rgba(197,163,106,0.16); }

.loc .ring {
  fill: none;
  stroke: var(--gold);
  stroke-width: 1.2;
  transform-box: fill-box;
  transform-origin: center;
  animation: ringPulse 2.6s ease-out infinite;
}

@keyframes ringPulse {
  0% { transform: scale(1); opacity: 0.9; }
  100% { transform: scale(5.5); opacity: 0; }
}

.pill {
  fill: rgba(17,17,17,0.88);
  stroke: rgba(197,163,106,0.35);
  stroke-width: 1;
  transition: stroke 0.3s, fill 0.3s;
}

.loc.on .pill { stroke: var(--gold); fill: #1a1712; }
/* focus shows on the label itself instead of a box around the whole pin */
.loc:focus { outline: none; }
.loc:focus-visible .pill { stroke: #fff8cb; stroke-width: 2; }

.zoomed .loc.on .core { fill: #fff2c4; }

.pill-name { font-size: 12.5px; font-weight: 700; fill: #f4f1ea; letter-spacing: 0.02em; }
.pill-note { font-size: 9.5px; fill: #a8a08f; }
.tall .loc:not(.on) :is(.pill, .pill-name) { display: none; }
.tall .leader:not(.on) { display: none; }
.zoom-name { font-size: 17px; text-anchor: middle; }

.map-legend {
  display: flex;
  align-items: center;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 8px;
  font-size: 12px;
  color: #8f8f8f;
  letter-spacing: 0.04em;
}

.legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--gold);
  box-shadow: 0 0 0 4px rgba(197,163,106,0.18);
}

@keyframes glowBreath {
  0%, 100% { opacity: 0.5; transform: scale(0.86); }
  50% { opacity: 1; transform: scale(1.08); }
}

@media (prefers-reduced-motion: reduce) {
  .radar,
  .map-glow,
  .loc .ring,
  .traveler,
  .leader {
    animation: none;
  }

  .india-outline,
  .route,
  .land-dots,
  .loc,
  .leader,
  .traveler {
    transition: none;
  }

  .india-outline,
  .route {
    stroke-dashoffset: 0;
  }
}
</style>

<script setup lang="ts">
const props = defineProps<{
  open: boolean
  mode: 'paid' | 'free'
  initialInterest?: string
}>()

const emit = defineEmits<{ close: [] }>()

type FormState = {
  name: string
  phone: string
  email: string
  interest: string
  investmentBracket: string
  website: string
}

const blank = (): FormState => ({
  name: '',
  phone: '',
  email: '',
  interest: '',
  investmentBracket: '',
  website: '',
})

const form = reactive<FormState>(blank())
const state = ref<'idle' | 'sending' | 'success' | 'error'>('idle')
const errorMsg = ref('')
let previousOverflow = ''

const isPaid = computed(() => props.mode === 'paid')
const title = computed(() => {
  if (isPaid.value) return 'Paid Consultation'
  // Opened from an interest option: the title follows the chosen interest.
  if (props.initialInterest) return `${form.interest || props.initialInterest} Consultation`
  return 'Free Consultation'
})
const interestOptions = computed(() =>
  isPaid.value
    ? ['Rental', 'Lifestyle', 'Investment', 'Entry', 'Exit', 'Property Portfolio']
    : ['Rental', 'Lifestyle', 'Investment', 'Entry & Exit', 'Property Portfolio'],
)
const investmentOptions = computed(() =>
  isPaid.value
    ? ['5 Crore', '10 Crore', '10 Crore to 25 Crore', '25 Crore Plus']
    : ['1 Crore to 5 Crore', '5 Crore to 10 Crore', '10 Crore to 25 Crore', '25 Crore Plus'],
)

function reset() {
  Object.assign(form, blank())
  if (props.initialInterest) form.interest = props.initialInterest
  state.value = 'idle'
  errorMsg.value = ''
}

function close() {
  emit('close')
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') close()
}

async function submit() {
  state.value = 'sending'
  errorMsg.value = ''
  try {
    await $fetch('/api/consultation', {
      method: 'POST',
      body: { ...form, consultationType: props.mode },
    })
    state.value = 'success'
    Object.assign(form, blank())
  } catch (e: unknown) {
    state.value = 'error'
    const statusMessage = (e as { data?: { statusMessage?: string } })?.data?.statusMessage
    errorMsg.value = statusMessage || 'Something went wrong. Please try again.'
  }
}

watch(
  () => [props.open, props.mode, props.initialInterest],
  ([open]) => {
    if (typeof document === 'undefined') return

    if (open) {
      reset()
      previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      document.addEventListener('keydown', onKeydown)
    } else {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeydown)
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = previousOverflow
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="hero-consultation-overlay" role="presentation" @click.self="close">
      <section class="hero-consultation-modal" role="dialog" aria-modal="true" :aria-labelledby="`consultation-title-${mode}`">
        <button type="button" class="close" aria-label="Close consultation form" @click="close">×</button>
        <span class="eyebrow">{{ isPaid ? 'Private Property Advisory' : 'No-Cost Property Guidance' }}</span>
        <h2 :id="`consultation-title-${mode}`">{{ title }}</h2>
        <p class="intro">
          {{ isPaid ? 'Complete the details below for a focused, one-to-one property consultation.' : 'Share your details and our advisor will help you explore the right option.' }}
        </p>

        <form @submit.prevent="submit">
          <input v-model="form.website" type="text" name="website" class="honeypot" tabindex="-1" autocomplete="off" aria-hidden="true" />

          <div class="field-grid">
            <label>
              Full Name
              <input v-model.trim="form.name" type="text" required maxlength="80" autocomplete="name" placeholder="Your full name" />
            </label>
            <label>
              Phone Number
              <input v-model.trim="form.phone" type="tel" required pattern="[0-9+\-\s]{8,15}" autocomplete="tel" placeholder="+91 98xxxxxxxx" />
            </label>
          </div>

          <label>
            Email ID
            <input v-model.trim="form.email" type="email" required maxlength="120" autocomplete="email" placeholder="you@example.com" />
          </label>

          <fieldset>
            <legend>What is your interest?</legend>
            <div class="badges">
              <label v-for="option in interestOptions" :key="option" class="badge">
                <input v-model="form.interest" type="radio" name="interest" :value="option" required />
                <span>{{ option }}</span>
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend>Investment Bracket</legend>
            <div class="badges">
              <label v-for="option in investmentOptions" :key="option" class="badge">
                <input v-model="form.investmentBracket" type="radio" name="investmentBracket" :value="option" required />
                <span>{{ option }}</span>
              </label>
            </div>
          </fieldset>

          <button type="submit" class="submit" :disabled="state === 'sending'">
            {{ state === 'sending' ? 'Submitting…' : `Request ${title}` }}
          </button>
          <p v-if="state === 'success'" class="message success" role="status">Thank you. Our property advisor will contact you shortly.</p>
          <p v-if="state === 'error'" class="message error" role="alert">{{ errorMsg }}</p>
        </form>
      </section>
    </div>
  </Teleport>
</template>

<style scoped>
.hero-consultation-overlay {
  position: fixed;
  inset: 0;
  z-index: 100000;
  display: grid;
  place-items: safe center;
  box-sizing: border-box;
  height: 100dvh;
  padding: 24px;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: rgba(2, 2, 3, .78);
  backdrop-filter: blur(12px);
}

.hero-consultation-modal {
  position: relative;
  width: min(680px, 100%);
  max-height: calc(100dvh - 48px);
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  box-sizing: border-box;
  padding: 34px;
  border: 1px solid rgba(240, 202, 93, .55);
  border-radius: 24px;
  background: linear-gradient(145deg, #fffaf0, #f2e6cc);
  color: #241d10;
  box-shadow: 0 32px 90px rgba(0, 0, 0, .72);
}

.close {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 38px;
  height: 38px;
  border: 1px solid rgba(36, 29, 16, .22);
  border-radius: 50%;
  background: rgba(255, 255, 255, .66);
  color: #241d10;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
}

.eyebrow {
  display: block;
  margin-bottom: 7px;
  color: #8a6115;
  font: 700 .72rem/1.2 'Montserrat', sans-serif;
  letter-spacing: .18em;
  text-transform: uppercase;
}

h2 {
  margin: 0;
  font: 700 clamp(2rem, 5vw, 3.1rem)/1 'Cormorant Garamond', serif;
  color: #241d10;
}

.intro {
  margin: 10px 0 24px;
  color: #66583e;
  font: 500 .92rem/1.55 'Montserrat', sans-serif;
}

form {
  display: grid;
  gap: 18px;
}

.field-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

label,
legend {
  color: #3f321c;
  font: 700 .72rem/1.35 'Montserrat', sans-serif;
  letter-spacing: .08em;
  text-transform: uppercase;
}

label:not(.badge) {
  display: grid;
  gap: 7px;
}

input[type='text'],
input[type='tel'],
input[type='email'] {
  width: 100%;
  box-sizing: border-box;
  border: 1px solid #cdbf9f;
  border-radius: 10px;
  padding: 12px 13px;
  background: rgba(255, 255, 255, .78);
  color: #241d10;
  font: 500 .92rem 'Montserrat', sans-serif;
  text-transform: none;
  letter-spacing: 0;
}

input:focus {
  outline: none;
  border-color: #b17a1d;
  box-shadow: 0 0 0 3px rgba(177, 122, 29, .16);
}

fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

legend {
  margin-bottom: 10px;
}

.badges {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
}

.badge {
  cursor: pointer;
}

.badge input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.badge span {
  display: inline-block;
  padding: 9px 13px;
  border: 1px solid #b8a678;
  border-radius: 999px;
  background: rgba(255, 255, 255, .56);
  color: #5d4b2b;
  font: 700 .72rem/1 'Montserrat', sans-serif;
  letter-spacing: .04em;
  text-transform: none;
  transition: background .2s, color .2s, border-color .2s;
}

.badge input:checked + span {
  border-color: #b17a1d;
  background: #b17a1d;
  color: #fff8e4;
}

.badge input:focus-visible + span {
  outline: 2px solid #b17a1d;
  outline-offset: 3px;
}

.submit {
  width: 100%;
  border: 0;
  border-radius: 999px;
  padding: 14px 20px;
  background: linear-gradient(110deg, #9a6813, #f0ca5d, #9a6813);
  color: #211706;
  font: 700 .78rem/1 'Montserrat', sans-serif;
  letter-spacing: .12em;
  text-transform: uppercase;
  cursor: pointer;
}

.submit:disabled {
  opacity: .65;
  cursor: wait;
}

.message {
  margin: 0;
  padding: 11px 13px;
  border-radius: 10px;
  font: 600 .82rem/1.45 'Montserrat', sans-serif;
}

.success {
  background: #e1f3e5;
  color: #1f6635;
}

.error {
  background: #fbe6e2;
  color: #8d2c22;
}

.honeypot {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  opacity: 0;
}

@media (max-width: 560px) {
  .hero-consultation-overlay {
    padding: 12px;
  }

  .hero-consultation-modal {
    max-height: calc(100dvh - 24px);
    padding: 28px 18px 22px;
    border-radius: 18px;
  }

  .field-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-height: 700px) {
  .hero-consultation-overlay {
    padding: 12px;
  }

  .hero-consultation-modal {
    max-height: calc(100dvh - 24px);
    padding: 22px 28px;
  }

  .intro {
    margin: 8px 0 16px;
  }

  form {
    gap: 12px;
  }

  .badges {
    gap: 7px;
  }

  .badge span {
    padding: 7px 10px;
  }
}

@media (max-width: 560px) and (max-height: 700px) {
  .hero-consultation-modal {
    padding: 22px 18px 18px;
  }
}
/* phones: a small centred card that fits one screen; 16px inputs stop iOS from zooming in */
@media (max-width: 560px) {
  .hero-consultation-overlay { padding: 14px; animation: fade .25s ease both; }
  .hero-consultation-modal { width: min(350px, 100%); max-height: calc(100dvh - 28px); padding: 18px 16px 16px; border-radius: 20px; animation: sheet .35s cubic-bezier(.2, .9, .25, 1) both; }
  .close { top: 10px; right: 10px; width: 36px; height: 36px; font-size: 22px; }
  .eyebrow, .intro { display: none; }
  h2 { margin-bottom: 14px; padding-right: 40px; font-size: 1.5rem; line-height: 1.15; }
  form { gap: 11px; }
  .field-grid { grid-template-columns: 1fr 1fr; gap: 9px; }
  label, legend { font-size: .64rem; letter-spacing: .04em; }
  label:not(.badge) { gap: 4px; min-width: 0; }
  input[type='text'], input[type='tel'], input[type='email'] { height: 40px; padding: 0 10px; border-radius: 10px; font-size: 16px; }
  input::placeholder { font-size: .8rem; }
  legend { margin-bottom: 6px; }
  .badges { gap: 6px; }
  .badge span { padding: 9px 10px; font-size: .7rem; letter-spacing: 0; }
  .badge:active span { transform: scale(.95); }
  .submit { min-height: 42px; padding: 10px 14px; font-size: .74rem; letter-spacing: .04em; }
}
@keyframes fade { from { opacity: 0; } }
@keyframes sheet { from { opacity: 0; transform: translateY(24px) scale(.97); } }
@media (prefers-reduced-motion: reduce) { .hero-consultation-overlay, .hero-consultation-modal { animation: none; } }
</style>

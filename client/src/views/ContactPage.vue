<template>
  <main id="main-content" class="contact-page" tabindex="-1">
    <PhotoBackdrop src="/photos/5161213323335372151.jpg" strength="medium" page />
    <div class="contact-page__film" aria-hidden="true" />

    <header class="contact-page__intro">
      <p class="contact-page__eyebrow">CONTACT</p>
      <h1>{{ isFrench ? 'Construisons quelque chose.' : "Let's build something." }}</h1>
      <p>
        {{ isFrench ? 'Postes, collaborations ou simplement un bonjour.' : 'Roles, collaborations or just a hello.' }}
      </p>
    </header>

    <form class="contact-page__postcard" @submit.prevent="send">
      <div class="contact-page__photo-column">
        <figure class="contact-page__polaroid">
          <div class="contact-page__portrait">
            <img
              :src="'/photos/5161213323335372158.jpg'"
              :alt="isFrench ? 'Portrait de Tianna-Lee Salmon' : 'Portrait of Tianna-Lee Salmon'"
            />
          </div>
          <figcaption>{{ isFrench ? 'à bientôt ♡' : 'say hello ♡' }}</figcaption>
        </figure>
      </div>

      <div class="contact-page__letter">
        <div class="contact-page__stamp" aria-hidden="true">
          <svg viewBox="0 0 40 40">
            <path d="M19 38 q-2 -14 1 -24 l2 0 q-2 12 -1 24z" />
            <path d="M21 14 q10 -4 17 3 q-9 -3 -17 -1z M21 14 q-10 -5 -18 1 q9 -2 18 1z M21 14 q4 -9 12 -11 q-8 5 -10 11z M21 14 q-3 -9 -11 -12 q6 6 9 12z" />
          </svg>
          <span>AIR MAIL</span>
        </div>

        <div v-if="stamped" class="contact-page__postmark" aria-live="polite">
          {{ isFrench ? 'ENVOYÉ' : 'SENT' }}<br />{{ date }}<br />TORONTO
        </div>

        <p class="contact-page__to">{{ isFrench ? 'À' : 'TO' }}: TIANNA-LEE SALMON</p>
        <div class="contact-page__fields">
          <label>
            {{ isFrench ? 'DE' : 'FROM' }}
            <input v-model="message.name" required :placeholder="isFrench ? 'votre nom' : 'your name'" autocomplete="name" />
          </label>
          <label>
            {{ isFrench ? 'RÉPONDRE À' : 'REPLY TO' }}
            <input v-model="message.from" required type="email" placeholder="you@example.com" autocomplete="email" />
          </label>
        </div>
        <label class="contact-page__body">
          MESSAGE
          <textarea v-model="message.body" required rows="5" :placeholder="isFrench ? 'Bonjour Tianna, …' : 'Hi Tianna, …'" />
        </label>
        <div class="contact-page__actions">
          <span role="status" aria-live="polite">
            {{ statusMessage || (isFrench ? 'ENVOI DIRECT À TIANNA' : 'SENDS DIRECTLY TO TIANNA') }}
          </span>
          <button type="submit">
            {{ sending ? (isFrench ? 'ENVOI…' : 'SENDING…') : (isFrench ? 'ENVOYER' : 'SEND') }} ▸
          </button>
        </div>
      </div>
    </form>

    <div class="contact-page__links">
      <a
        v-for="(link, index) in links"
        :key="link.label"
        :href="link.href"
        :target="link.external ? '_blank' : undefined"
        :rel="link.external ? 'noopener noreferrer' : undefined"
        :class="index % 2 === 0 ? 'contact-page__link--tilt-left' : 'contact-page__link--tilt-right'"
        @mouseenter="playUiNote(523 + index * 90)"
      >
        {{ isFrench ? link.fr : link.label }}
      </a>
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import PhotoBackdrop from '../components/PhotoBackdrop.vue'
import { useLanguage } from '../composables/useLanguage'
import { playUiNote } from '../composables/useGramophone'

const API_URL = import.meta.env.VITE_API_URL
const { isFrench } = useLanguage()
const stamped = ref(false)
const sending = ref(false)
const statusMessage = ref('')
const message = reactive({ name: '', from: '', body: '' })
const date = computed(() => new Intl.DateTimeFormat(isFrench.value ? 'fr-CA' : 'en-CA').format(new Date()))
const links = [
  { label: 'EMAIL', fr: 'COURRIEL', href: 'mailto:tiakristensalmon@gmail.com', external: false },
  { label: 'LINKEDIN', fr: 'LINKEDIN', href: 'https://www.linkedin.com/in/tia-salmon/', external: true },
  { label: 'GITHUB', fr: 'GITHUB', href: 'https://github.com/tia-s', external: true },
  { label: 'NOTES', fr: 'NOTES', href: 'https://leet-notes.netlify.app/', external: true },
]

async function send() {
  if (sending.value) return

  sending.value = true
  statusMessage.value = ''

  try {
    const response = await fetch(`${API_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: message.name,
        email: message.from,
        message: message.body,
      }),
    })

    if (!response.ok) {
      throw new Error(`Contact request failed with status ${response.status}`)
    }

    stamped.value = true
    statusMessage.value = isFrench.value ? 'MESSAGE ENVOYÉ' : 'MESSAGE SENT'
    const successNotes = [523, 659, 784, 1047]
    successNotes.forEach((frequency, index) => {
      window.setTimeout(() => playUiNote(frequency, 0.3), index * 90)
    })
  } catch (error) {
    console.error('Contact message submission failed', error)
    statusMessage.value = isFrench.value
      ? 'ÉCHEC DE L’ENVOI. VEUILLEZ RÉESSAYER.'
      : 'MESSAGE NOT SENT. PLEASE TRY AGAIN.'
  } finally {
    sending.value = false
  }
}
</script>

<style lang="scss" scoped>
.contact-page {
  --contact-paper: oklch(0.92 0.03 85);
  --contact-ink: oklch(0.16 0.01 70);
  --contact-accent-ink: oklch(0.45 0.08 195);
  --contact-card: oklch(0.17 0.004 80);
  --contact-shadow: 0 30px 60px -20px oklch(0 0 0 / .8);
  --font-display: 'Abril Fatface', Georgia, serif;
  --font-serif: 'Cormorant Garamond', Georgia, serif;
  --font-mono: 'Courier Prime', 'Courier New', monospace;

  position: relative;
  isolation: isolate;
  min-height: 100vh;
  padding: 144px 24px 160px;
  color: oklch(0.93 0.02 85);
  animation: contact-page-in 1.4s cubic-bezier(.7, 0, .3, 1) both;

  &__film {
    position: fixed;
    z-index: -1;
    inset: 0;
    background:
      radial-gradient(ellipse at center, oklch(0.6 0.06 70 / .12), oklch(0.1 0.01 60 / .55)),
      radial-gradient(ellipse at center, transparent 45%, oklch(0 0 0 / .75) 100%);
    mix-blend-mode: multiply;
    animation: contact-flicker 3s infinite;
    pointer-events: none;
  }

  &__intro {
    margin: 0 auto;
    text-align: center;

    h1 {
      margin-top: 12px;
      font: 400 48px/1.15 var(--font-display);
    }

    > p:last-child {
      max-width: 576px;
      margin: 16px auto 0;
      color: oklch(0.68 0.015 85);
      font: italic 20px/1.5 var(--font-serif);
    }
  }

  &__eyebrow {
    color: oklch(0.66 0.08 190);
    font: 12px/1.5 var(--font-mono);
    letter-spacing: .5em;
  }

  &__postcard {
    position: relative;
    display: grid;
    width: min(100%, 1024px);
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr);
    gap: 0;
    margin: 56px auto 0;
    border: 10px solid transparent;
    border-image: repeating-linear-gradient(
      45deg,
      var(--contact-accent-ink) 0 14px,
      var(--contact-paper) 14px 24px,
      var(--contact-ink) 24px 38px,
      var(--contact-paper) 38px 48px
    ) 10;
    background: var(--contact-paper);
    box-shadow: var(--contact-shadow);
    color: var(--contact-ink);
  }

  &__photo-column {
    position: relative;
    padding: 24px;
    border-right: 1px dashed color-mix(in oklch, var(--contact-ink) 40%, transparent);
  }

  &__polaroid {
    width: min(100%, 320px);
    margin: 0 auto;
    padding: 14px 14px 58px;
    background: oklch(0.95 0.015 85);
    box-shadow: var(--contact-shadow);
    transform: rotate(-3deg);

    figcaption {
      margin-top: 16px;
      color: color-mix(in oklch, var(--contact-ink) 85%, transparent);
      font: 30px/1.5 'Homemade Apple', cursive;
      letter-spacing: .02em;
      text-align: center;
      transform: rotate(-3deg);
    }
  }

  &__portrait {
    position: relative;
    aspect-ratio: 4 / 5;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top;
      filter: grayscale(1) sepia(.18) contrast(1.05) brightness(1.02);
    }

    &::before,
    &::after {
      position: absolute;
      z-index: 2;
      inset: 0;
      pointer-events: none;
      content: '';
    }

    &::before {
      background: radial-gradient(circle at 85% 10%, oklch(0.9 0.08 60 / .35), transparent 45%);
      mix-blend-mode: screen;
    }

    &::after {
      background:
        url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"),
        radial-gradient(ellipse at center, transparent 50%, rgba(0, 0, 0, .4));
      opacity: .6;
      mix-blend-mode: multiply;
    }
  }

  &__letter {
    position: relative;
    padding: 32px;
  }

  &__stamp {
    position: absolute;
    top: 24px;
    right: 24px;
    display: flex;
    width: 72px;
    height: 80px;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border: 2px dashed color-mix(in oklch, var(--contact-ink) 60%, transparent);
    background: var(--contact-paper);
    text-align: center;

    svg {
      width: 36px;
      height: 36px;
      fill: var(--contact-accent-ink);
    }

    span {
      font: 12px/1.5 var(--font-mono);
      letter-spacing: .1em;
    }
  }

  &__postmark {
    position: absolute;
    z-index: 1;
    top: 40px;
    right: 80px;
    display: grid;
    width: 96px;
    aspect-ratio: 1;
    place-items: center;
    border: 3px double var(--contact-accent-ink);
    border-radius: 50%;
    background: color-mix(in oklch, var(--contact-paper) 90%, transparent);
    color: var(--contact-accent-ink);
    font: 12px/1.35 var(--font-mono);
    letter-spacing: .08em;
    text-align: center;
    animation: contact-postmark .5s cubic-bezier(.3, 1.4, .6, 1) both;
  }

  &__to {
    margin: 0 100px 32px 0;
    font: 12px/1.5 var(--font-mono);
    letter-spacing: .18em;
  }

  &__fields {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;
    padding-right: 64px;
  }

  &__letter label {
    display: grid;
    gap: 8px;
    font: 12px/1.5 var(--font-mono);
    letter-spacing: .18em;
  }

  &__letter input,
  &__letter textarea {
    width: 100%;
    padding: 8px 0;
    border: 0;
    border-bottom: 1px solid color-mix(in oklch, var(--contact-ink) 40%, transparent);
    border-radius: 0;
    outline: none;
    background: transparent;
    color: var(--contact-ink);
    font: 16px/1.5 var(--font-mono);
    min-height: 44px;

    &::placeholder {
      color: color-mix(in oklch, var(--contact-ink) 70%, transparent);
    }

    &:focus-visible {
      border-bottom-color: var(--contact-accent-ink);
    }
  }

  &__body {
    margin-top: 24px;
  }

  &__letter textarea {
    resize: none;
    font: 18px/1.5 var(--font-serif);
  }

  &__actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-top: 32px;

    span {
      color: color-mix(in oklch, var(--contact-ink) 82%, transparent);
      font: 12px/1.5 var(--font-mono);
    }

    button {
      min-height: 44px;
      padding: 12px 24px;
      border: 0;
      background: var(--contact-ink);
      color: var(--contact-paper);
      cursor: pointer;
      font: 12px/1.5 var(--font-mono);
      letter-spacing: .3em;

      &:hover {
        background: var(--contact-accent-ink);
      }

      &:focus-visible {
        outline: 2px solid var(--contact-accent-ink);
        outline-offset: 3px;
      }
    }
  }

  &__links {
    display: flex;
    max-width: 768px;
    flex-wrap: wrap;
    justify-content: center;
    gap: 24px;
    margin: 56px auto 0;

    a {
      display: grid;
      width: 96px;
      height: 80px;
      place-items: center;
      border: 2px dashed oklch(0.66 0.08 190);
      background: var(--contact-card);
      color: oklch(0.66 0.08 190);
      font: 12px/1.5 var(--font-mono);
      letter-spacing: .08em;
      transition: background .2s, color .2s, transform .2s;

      &:hover {
        transform: rotate(0);
        background: oklch(0.66 0.08 190);
        color: oklch(0.13 0.003 80);
        text-decoration: none;
      }
    }
  }

  &__link--tilt-left { transform: rotate(-3deg); }
  &__link--tilt-right { transform: rotate(3deg); }
}

@keyframes contact-flicker {
  0%, 100% { opacity: 1; }
  50% { opacity: .96; }
  52% { opacity: .9; }
  54% { opacity: .98; }
}

@keyframes contact-page-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes contact-postmark {
  0% { opacity: 0; transform: scale(2.4) rotate(-30deg); }
  70% { opacity: 1; transform: scale(.95) rotate(-12deg); }
  100% { opacity: .85; transform: scale(1) rotate(-12deg); }
}

@media (min-width: 768px) {
  .contact-page__intro h1 { font-size: 72px; }
}

@media (max-width: 767px) {
  .contact-page { padding-right: 16px; padding-left: 16px; }
  .contact-page__postcard { grid-template-columns: 1fr; }
  .contact-page__photo-column { border-right: 0; border-bottom: 1px dashed color-mix(in oklch, var(--contact-ink) 40%, transparent); }
}

@media (max-width: 560px) {
  .contact-page__intro h1 { font-size: 40px; }
  .contact-page__fields { grid-template-columns: 1fr; padding-right: 0; }
  .contact-page__actions { align-items: flex-start; flex-direction: column; }
  .contact-page__postmark { right: 76px; }
}

@media (prefers-reduced-motion: reduce) {
  .contact-page,
  .contact-page__film,
  .contact-page__postmark { animation: none; }
}
</style>

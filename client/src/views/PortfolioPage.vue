<template>
  <div class="home-page">
    <Transition name="clapper">
      <ClapperboardIntro v-if="showIntro" @done="finishIntro" />
    </Transition>

    <main id="main-content" tabindex="-1">
      <header class="home-hero">
        <PhotoBackdrop
          src="/photos/5161213323335372124.jpg"
          strength="vintage"
          position="center 30%"
        />
        <div class="home-hero__radial" aria-hidden="true" />
        <div class="home-hero__copy">
          <p class="home-hero__eyebrow">{{ isFrench ? 'INGÉNIEURE LOGICIEL' : 'SOFTWARE ENGINEER' }}</p>
          <h1>Tianna-Lee Salmon</h1>
          <div class="home-hero__ornament" aria-hidden="true">
            <span />
            <span>✦</span>
            <span />
          </div>
          <p class="home-hero__tagline">
            {{ isFrench
              ? 'Je conçois des systèmes, rédige les RFC avant de coder et joue du piano quand le code compile.'
              : 'Systems design, algorithms, and practical problem solving.' }}
          </p>
        </div>
        <div class="home-hero__fade" aria-hidden="true" />
      </header>

      <section class="home-about">
        <PhotoBackdrop src="/photos/5161213323335372133.jpg" strength="vintage" still />
        <div class="home-about__inner">
          <Intertitle :kicker="isFrench ? 'À PROPOS' : 'ABOUT'" :title="isFrench ? 'Quelques mots' : 'A Little About Me'" />
          <p class="home-about__note">
            {{ isFrench
              ? "J'ai grandi en Jamaïque et je vis maintenant à Toronto. J'aime les problèmes concrets — horaires, budgets, conformité, données désordonnées — et concevoir les systèmes discrets qui les résolvent. En dehors du travail, je fais de la musique : piano, transcription et trop de listes de lecture."
              : "I grew up in Jamaica and now live in Toronto. I like problems with real constraints — schedules, budgets, compliance rules, messy data — and building the quiet pieces that make them behave. Outside of work it's music: piano, transcription, and too many playlists." }}
          </p>
          <p class="home-about__summary">
            Software Engineer with 3+ years building modular, resilient systems in Java, TypeScript/Node.js, and Python for correctness-critical environments. I hold B.Sc. and M.Sc. degrees in Computer Science, and my research on constraint optimization is published with IEEE.
          </p>
          <p class="home-about__signature">— Tianna</p>
          <ul class="home-about__facts">
            <li><span>EXPERIENCE</span><br>3+ YEARS</li>
            <li><span>DEGREES</span><br>M.SC. · B.SC.</li>
            <li><span>RESEARCH</span><br>IEEE</li>
            <li><span>BASED IN</span><br>TORONTO, ON</li>
          </ul>
        </div>
      </section>

      <section class="home-island">
        <PhotoBackdrop src="/photos/5161213323335372121.jpg" strength="vintage" still />
        <p>
          {{ isFrench
            ? "J'ai grandi près de l'eau en Jamaïque. La plupart de mes idées commencent encore par une promenade."
            : 'Raised near the water in Jamaica. Most of what I build still starts with a walk outside.' }}
        </p>
      </section>

      <section class="home-projects">
        <PhotoBackdrop src="/photos/5161213323335372139.jpg" strength="heavy" still />
        <Intertitle :kicker="isFrench ? 'PROJETS CHOISIS' : 'SELECTED WORK'" :title="isFrench ? `Deux films à l'affiche` : 'A Double Feature'" />
        <div class="home-projects__grid">
          <button
            v-for="(project, index) in featuredProjects"
            :key="project.title"
            class="home-poster"
            :class="`home-poster--${index + 1}`"
            type="button"
            @click="openFeatures(index)"
          >
            <span class="home-poster__image">
              <img :src="project.image" :alt="`Poster for ${project.title}`" width="768" height="1152" loading="lazy">
              <span class="home-poster__caption">
                <span>{{ project.billing }}</span>
                <strong>{{ project.title }}</strong>
                <em>{{ project.subtitle }}</em>
              </span>
            </span>
            <span class="home-poster__admit">▸ ADMIT ONE</span>
          </button>
        </div>
        <div class="home-projects__all">
          <RouterLink :to="isFrench ? '/fr/features' : '/features'">
            {{ isFrench ? 'TOUS LES PROJETS' : 'ALL FEATURES' }} ▸
          </RouterLink>
        </div>
      </section>

      <section class="home-music">
        <div class="home-music__image">
          <PhotoBackdrop
            src="/photos/music-window-piano.jpg"
            position="center 72%"
            :zoom="1.7"
            strength="light"
          />
        </div>
        <div class="home-music__copy">
          <p>{{ isFrench ? 'EN DEHORS DU TRAVAIL' : 'OFF THE CLOCK' }}</p>
          <h2>{{ isFrench ? 'Musique' : 'Music' }}</h2>
          <div>
            {{ isFrench
              ? "La plupart de mes soirées se terminent au clavier. C'est de là qu'est né Polyphonic : un outil pour transcrire et harmoniser la musique quand la théorie ne suffit plus. Lancez le disque dans le coin pour entendre une petite mélodie originale."
              : "Most evenings end at the keyboard. Put on the record in the corner to hear a little island tune." }}
          </div>
        </div>
      </section>

      <section class="home-console-section">
        <PhotoBackdrop src="/photos/5161213323335372153.jpg" strength="vintage" still blur />
        <Intertitle :kicker="isFrench ? 'POSEZ-MOI UNE QUESTION' : 'ASK ME ANYTHING'" :title="isFrench ? 'La console' : 'The Console'" />
        <HomeConsole />
      </section>

      <section class="home-ending">
        <PhotoBackdrop src="/photos/music-cat-piano.jpg" :zoom="0.85" strength="light" />
        <div class="home-ending__card">
          <p>{{ isFrench ? 'LA FIN… OU PAS ?' : 'THE END… OR IS IT?' }}</p>
          <h2>{{ isFrench ? 'Construisons quelque chose.' : "Let's build something" }}</h2>
          <RouterLink :to="isFrench ? '/fr/telegram' : '/telegram'">
            {{ isFrench ? 'ÉCRIVEZ-MOI' : 'GET IN TOUCH' }} ▸
          </RouterLink>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useLanguage } from '../composables/useLanguage'
import { playUiNote } from '../composables/useGramophone'
import ClapperboardIntro from '../components/ClapperboardIntro.vue'
import HomeConsole from '../components/HomeConsole.vue'
import Intertitle from '../components/Intertitle.vue'
import PhotoBackdrop from '../components/PhotoBackdrop.vue'

const { isFrench } = useLanguage()
const router = useRouter()
const showIntro = ref(false)

const featuredProjects = [
  {
    image: '/posters/caribbean-voices.jpg',
    title: 'Caribbean Voices',
    subtitle: 'an ASR model',
    billing: 'A FINE-TUNED PRODUCTION',
  },
  {
    image: '/posters/resource-allocator.jpg',
    title: 'The Allocator',
    subtitle: 'Campus Connect',
    billing: 'A MATCHMAKING PICTURE',
  },
]

function finishIntro() {
  showIntro.value = false
  window.sessionStorage.setItem('intro-seen', '1')
}

function openFeatures(index: number) {
  playUiNote([523, 587][index] ?? 523)
  void router.push(isFrench.value ? '/fr/features' : '/features')
}

onMounted(() => {
  if (window.sessionStorage.getItem('intro-seen')) return
  showIntro.value = true
})
</script>

<style lang="scss">
.home-page {
  --color-bg: #1d1a16;
  --color-surface: #29241e;
  --color-border: rgba(238, 225, 200, .22);
  --color-text: #eee1c8;
  --color-text-muted: #b8a991;
  --color-accent: #6ca5a0;
  --color-paper-shadow: rgba(0, 0, 0, .8);
  --font-display: 'Abril Fatface', Georgia, serif;
  --font-serif: 'Cormorant Garamond', Georgia, serif;
  --font-mono: 'Courier Prime', 'Courier New', monospace;
  --font-name: 'Bodoni Moda', Georgia, serif;

  min-height: 100vh;
  overflow: clip;
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-serif);

  &::before,
  &::after {
    position: fixed;
    inset: 0;
    pointer-events: none;
  }

  &::before {
    z-index: 60;
    inset: -50%;
    opacity: .16;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    animation: home-grain .6s steps(4) infinite;
    content: '';
  }

  &::after {
    z-index: 61;
    opacity: 0;
    background: var(--color-bg);
    animation: home-projector 9s steps(1) infinite;
    content: '';
  }
}

.clapper-leave-active { transition: opacity .35s ease; }
.clapper-leave-to { opacity: 0; }
@keyframes home-grain {
  0% { transform: translate(0, 0); }
  25% { transform: translate(-3%, 2%); }
  50% { transform: translate(2%, -3%); }
  75% { transform: translate(-2%, -1%); }
  100% { transform: translate(0, 0); }
}
@keyframes home-projector {
  0%, 100% { opacity: 0; }
  91% { opacity: .12; }
  92% { opacity: 0; }
  94% { opacity: .08; }
  95% { opacity: 0; }
}

.home-hero {
  position: relative;
  isolation: isolate;
  display: flex;
  min-height: 115vh;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 128px 24px 192px;
  text-align: center;
  animation: home-iris 1.4s cubic-bezier(.7, 0, .3, 1) both;

  &__radial {
    position: absolute;
    z-index: -1;
    inset: 0;
    background: radial-gradient(ellipse 55% 45% at 50% 50%, var(--color-bg) 0%, transparent 100%);
    opacity: .85;
  }

  &__copy {
    width: min(100%, 1152px);
  }

  &__eyebrow {
    margin: 0;
    color: var(--color-accent);
    font: 400 12px/1.5 var(--font-mono);
    letter-spacing: .25em;
  }

  h1 {
    margin: 20px 0 0;
    font: 600 60px/1 var(--font-name);
    letter-spacing: .06em;
    text-transform: uppercase;
    font-variation-settings: "opsz" 28;
  }

  &__ornament {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 16px;
    margin: 24px 0;
    color: var(--color-text-muted);

    span:first-child,
    span:last-child {
      width: 64px;
      height: 1px;
      background: var(--color-border);
    }
  }

  &__tagline {
    max-width: 640px;
    margin: 0 auto;
    font: italic 20px/1.6 var(--font-serif);
    color: color-mix(in srgb, var(--color-text) 90%, transparent);
  }

  &__fade {
    position: absolute;
    z-index: -1;
    inset: auto 0 0;
    height: 224px;
    background: linear-gradient(to bottom, transparent, var(--color-bg));
  }
}

@keyframes home-iris {
  from { clip-path: circle(0% at 50% 50%); }
  to { clip-path: circle(75% at 50% 50%); }
}

.home-page .intertitle {
  max-width: 512px;
  margin: 0 auto 64px;
  padding: 24px 32px;
  border: 1px solid var(--color-border);
  outline: 1px solid var(--color-border);
  outline-offset: 6px;
  background: transparent;
  text-align: center;

  &__kicker,
  &__ornament {
    color: var(--color-text-muted);
  }

  &__kicker {
    font: 12px/1.5 var(--font-mono);
    letter-spacing: .4em;
  }

  &__title {
    margin-top: 8px;
    font: 36px/1.1 var(--font-display);
  }

  &__ornament {
    gap: 12px;
    margin-top: 12px;
    font-size: 12px;

    &::before,
    &::after {
      width: 40px;
    }
  }
}

.home-about,
.home-island,
.home-projects,
.home-console-section,
.home-ending {
  position: relative;
  isolation: isolate;
}

.home-about {
  padding: 128px 24px;

  &__inner {
    max-width: 768px;
    margin: 0 auto;
  }

  .intertitle {
    background: color-mix(in srgb, var(--color-bg) 88%, transparent);
    backdrop-filter: blur(3px);
  }

  &__note {
    margin: 0;
    font: 20px/1.65 var(--font-serif);

    &::first-letter {
      float: left;
      margin: .05em .12em 0 0;
      color: var(--color-accent);
      font: 76px/.8 var(--font-display);
    }
  }

  &__summary {
    margin: 24px 0 0;
    color: color-mix(in srgb, var(--color-text) 80%, transparent);
    font: 18px/1.65 var(--font-serif);
  }

  &__signature {
    margin: 32px 0 0;
    color: var(--color-accent);
    font: italic 700 36px/1.2 'Playfair Display', Georgia, serif;
  }

  &__facts {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
    margin: 32px 0 0;
    padding: 24px 0 0;
    border-top: 1px solid var(--color-border);
    color: var(--color-text-muted);
    font: 12px/1.7 var(--font-mono);
    letter-spacing: .08em;

    span { color: var(--color-accent); }
  }
}

.home-island {
  display: flex;
  min-height: 80vh;
  align-items: center;
  justify-content: center;
  padding: 112px 24px;

  p {
    max-width: 768px;
    margin: 0;
    text-align: center;
    font: italic 30px/1.25 var(--font-serif);
  }
}

.home-projects {
  padding: 112px 24px;

  .intertitle {
    margin-bottom: 64px;
  }

  &__grid {
    display: grid;
    max-width: 768px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 56px;
    margin: 0 auto;
  }

  &__all {
    margin-top: 56px;
    text-align: center;

    a {
      color: var(--color-accent);
      font: 12px/1.5 var(--font-mono);
      letter-spacing: .4em;
    }
  }
}

.home-poster {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  text-align: left;
  transition: transform .5s, filter .5s;

  &--1 { transform: rotate(-2deg); }
  &--2 { transform: rotate(1deg); }

  &:hover {
    transform: rotate(0) scale(1.02);
    filter: sepia(.6);
  }

  &__image {
    position: relative;
    display: block;
    box-shadow: 0 30px 60px -20px rgba(0, 0, 0, .8);

    img {
      display: block;
      width: 100%;
      height: auto;
      filter: sepia(.25);
    }
  }

  &__caption {
    position: absolute;
    inset: auto 0 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 56px 20px 20px;
    background: linear-gradient(to top, #211d18, rgba(33, 29, 24, .85) 65%, transparent);
    text-align: center;

    span {
      color: rgba(238, 225, 200, .92);
      font: 12px/1.5 var(--font-mono);
      letter-spacing: .12em;
    }

    strong {
      margin-top: 4px;
      color: #eee1c8;
      font: 30px/1.15 var(--font-display);
    }

    em {
      color: rgba(238, 225, 200, .8);
      font: italic 16px/1.4 var(--font-serif);
    }
  }

  &__admit {
    display: block;
    margin-top: 12px;
    color: var(--color-text-muted);
    font: 12px/1.5 var(--font-mono);
    letter-spacing: .12em;
    text-align: center;
  }
}

.home-music {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;

  &__image {
    position: relative;
    isolation: isolate;
    width: 100%;
    aspect-ratio: 4 / 5;
    mask-image: linear-gradient(to right, transparent, #000 6%, #000 90%, transparent);
  }

  &__copy {
    padding: 64px 24px;

    > p {
      margin: 0;
      color: var(--color-accent);
      font: 12px/1.5 var(--font-mono);
      letter-spacing: .25em;
    }

    h2 {
      margin: 12px 0 0;
      font: 48px/1.1 var(--font-display);
    }

    > div {
      margin-top: 20px;
      color: color-mix(in srgb, var(--color-text) 90%, transparent);
      font: 20px/1.6 var(--font-serif);
    }
  }
}

.home-console-section {
  padding: 112px 24px;

  .intertitle {
    margin-bottom: 64px;
  }
}

.home-ending {
  display: grid;
  min-height: 70vh;
  place-items: center;
  padding: 112px 24px;

  &__card {
    padding: 48px 40px;
    outline: 1px solid var(--color-border);
    outline-offset: 6px;
    border: 1px solid var(--color-border);
    background: color-mix(in srgb, var(--color-bg) 85%, transparent);
    text-align: center;

    p {
      margin: 0 0 32px;
      color: var(--color-text-muted);
      font: 12px/1.5 var(--font-mono);
      letter-spacing: .25em;
    }

    h2 {
      margin: 12px 0 32px;
      font: 36px/1.1 var(--font-display);
    }

    a {
      display: inline-block;
      min-height: 44px;
      padding: 12px 24px;
      border: 1px solid var(--color-accent);
      color: var(--color-accent);
      font: 12px/1.5 var(--font-mono);
      letter-spacing: .4em;

      &:hover {
        background: var(--color-accent);
        color: var(--color-bg);
        text-decoration: none;
      }
    }
  }
}

@media (min-width: 768px) {
  .home-hero h1 { font-size: 72px; }
  .home-hero__tagline { font-size: 24px; }

  .home-page .intertitle__title {
    font-size: 48px;
  }

  .home-page .home-ending__card h2 { font-size: 60px; }

  .home-about__facts {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .home-island p {
    font-size: 36px;
  }

  .home-music__image {
    height: 110vh;
    aspect-ratio: auto;
  }

  .home-music__copy {
    padding: 0 64px 0 16px;

    h2 { font-size: 60px; }
  }
}

@media (min-width: 1024px) {
  .home-page .home-hero h1 {
    font-size: 96px;
    white-space: nowrap;
  }

  .home-music__copy {
    padding-right: 96px;
  }
}

@media (max-width: 767px) {
  .home-hero {
    padding: 160px 24px;

    h1 { font-size: clamp(40px, 11vw, 60px); }
  }

  .home-about,
  .home-projects,
  .home-console-section {
    padding-block: 88px;
  }

  .home-about .intertitle,
  .home-projects .intertitle,
  .home-console-section .intertitle {
    margin-bottom: 48px;
  }

  .home-projects__grid {
    grid-template-columns: minmax(0, 1fr);
    max-width: 380px;
    gap: 48px;
  }

  .home-music {
    grid-template-columns: minmax(0, 1fr);

    &__image { aspect-ratio: 4 / 5; }
    &__copy { padding: 48px 32px 72px; }
  }

  .home-ending {
    min-height: 70svh;
    padding: 80px 28px;

    &__card { padding: 36px 24px; }
  }
}

@media (prefers-reduced-motion: reduce) {
  .home-hero,
  .home-page::before,
  .home-page::after {
    animation: none;
  }

}
</style>

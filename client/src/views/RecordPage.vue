<template>
  <main id="main-content" class="record-page" tabindex="-1">
    <PhotoBackdrop src="/photos/5161213323335372135.jpg" strength="vintage" page />
    <div class="record-page__film" aria-hidden="true" />

    <Intertitle
      :kicker="experienceKicker"
      :title="isFrench ? 'Expérience' : 'Experience'"
      heading-level="h1"
    />

    <div class="record-page__experience">
      <article
        v-for="item in experience"
        :key="`${item.reel}-${item.org}`"
        class="record-page__filmstrip"
      >
        <div class="record-page__reel-label">
          <p>{{ item.reel }}</p>
          <span>{{ item.when.toUpperCase() }}</span>
          <span>{{ item.where.toUpperCase() }}</span>
        </div>
        <div class="record-page__role">
          <h2>{{ item.org }}</h2>
          <p class="record-page__role-title">{{ item.role }}</p>
          <ul>
            <li v-for="highlight in item.highlights" :key="highlight">
              <span aria-hidden="true">✦</span>{{ highlight }}
            </li>
          </ul>
        </div>
      </article>
    </div>

    <section class="record-page__section">
      <Intertitle
        :kicker="isFrench ? 'ÉTUDES' : 'STUDIES'"
        :title="isFrench ? 'Formation' : 'Education'"
        heading-level="h2"
      />
      <div class="record-page__education">
        <div
          v-for="(item, index) in education"
          :key="item.school"
          class="record-page__diploma"
          :class="`record-page__diploma--${index}`"
          :style="{ animationDelay: `${index * 150}ms` }"
          @mouseenter="playUiNote(index === 0 ? 587 : 698)"
        >
          <article class="record-page__diploma-paper">
            <p class="record-page__school">{{ item.school.toUpperCase() }}</p>
            <p class="record-page__confers">{{ isFrench ? 'décerne le diplôme de' : 'hereby confers the degree of' }}</p>
            <h2>{{ item.degree }}</h2>
            <p class="record-page__field">{{ isFrench ? 'en' : 'in' }} {{ item.field }}</p>
            <p class="record-page__upon">{{ isFrench ? 'à' : 'upon' }} <strong>Tianna-Lee Salmon</strong></p>
            <p class="record-page__note">{{ item.note }}</p>
            <div class="record-page__diploma-meta">
              <span>{{ item.years }}</span>
              <span>{{ item.honours }}</span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="record-page__section">
      <Intertitle
        :kicker="isFrench ? 'DISTINCTIONS' : 'CREDENTIALS'"
        :title="isFrench ? 'Certifications' : 'Certifications'"
        heading-level="h2"
      />
      <div class="record-page__certifications">
        <article
          v-for="(cert, index) in certifications"
          :key="cert.code"
          class="record-page__cert"
          :style="{ '--cert-tilt': certTilts[index % certTilts.length] }"
          @mouseenter="playUiNote(certificationNote(index))"
        >
          <p>{{ cert.issuer }} · {{ isFrench ? 'APPROUVÉ' : 'APPROVED' }}</p>
          <h2>{{ cert.code }}</h2>
          <span>{{ cert.name }}</span>
        </article>
      </div>
    </section>

    <section class="record-page__section">
      <Intertitle
        :kicker="isFrench ? 'OUTILS' : 'TOOLKIT'"
        :title="isFrench ? 'Compétences & langues' : 'Skills & Languages'"
        heading-level="h2"
      />
      <div class="record-page__skills">
        <div v-for="(items, category) in skills" :key="category">
          <p>{{ category.toUpperCase() }}</p>
          <span>{{ items.join(' · ') }}</span>
        </div>
        <div>
          <p>{{ isFrench ? 'LANGUES PARLÉES' : 'SPOKEN LANGUAGES' }}</p>
          <span>{{ spokenLanguages.map((item) => `${item.lang} (${item.level})`).join(' · ') }}</span>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Intertitle from '../components/Intertitle.vue'
import PhotoBackdrop from '../components/PhotoBackdrop.vue'
import { useLanguage } from '../composables/useLanguage'
import { playUiNote } from '../composables/useGramophone'
import { certifications, education, experience, skills, spokenLanguages } from '../data/portfolioContent'

const { isFrench } = useLanguage()
const certTilts = ['-6deg', '3deg', '-2deg']
const certNotes = [659, 784, 880] as const
const experienceKicker = computed(() =>
  isFrench.value ? 'EXPÉRIENCE PROFESSIONNELLE' : "WHERE I'VE WORKED",
)

function certificationNote(index: number) {
  switch (index % 3) {
    case 0: return certNotes[0]
    case 1: return certNotes[1]
    default: return certNotes[2]
  }
}
</script>

<style lang="scss" scoped>
.record-page {
  --record-accent: oklch(0.66 0.08 190);
  --record-muted: oklch(0.22 0.004 80);
  --record-card: oklch(0.17 0.004 80);
  --record-paper: oklch(0.92 0.03 85);
  --record-ink: oklch(0.16 0.01 70);
  --record-paper-accent: oklch(0.45 0.08 195);
  --font-display: 'Abril Fatface', Georgia, serif;
  --font-serif: 'Cormorant Garamond', Georgia, serif;
  --font-mono: 'Courier Prime', 'Courier New', monospace;

  position: relative;
  isolation: isolate;
  min-height: 100vh;
  padding: 144px 24px 160px;
  color: oklch(0.93 0.02 85);
  animation: record-page-in 1.4s cubic-bezier(.7, 0, .3, 1) both;

  &__film {
    position: fixed;
    z-index: -1;
    inset: 0;
    background:
      radial-gradient(ellipse at center, oklch(0.6 0.06 70 / .12), oklch(0.1 0.01 60 / .55)),
      radial-gradient(ellipse at center, transparent 45%, oklch(0 0 0 / .75) 100%);
    mix-blend-mode: multiply;
    animation: record-flicker 3s infinite;
    pointer-events: none;
  }

  :deep(.intertitle) {
    width: auto;
    max-width: 512px;
    margin: 0 auto 64px;
    padding: 24px 32px;
    border-color: oklch(0.93 0.02 85 / 22%);
    outline: 1px solid oklch(0.93 0.02 85 / 22%);
    outline-offset: 6px;
    background: color-mix(in oklch, oklch(0.13 0.003 80) 88%, transparent);
    backdrop-filter: blur(3px);
    color: oklch(0.93 0.02 85);
  }

  :deep(.intertitle__kicker) {
    color: oklch(0.68 0.015 85);
    font: 400 12px/1.5 var(--font-mono);
    letter-spacing: .2em;
  }

  :deep(.intertitle__title) {
    font: 400 36px/1.2 var(--font-display);
  }

  :deep(.intertitle__ornament) {
    gap: 12px;
    margin-top: 12px;
    color: oklch(0.82 0.015 85);
  }

  :deep(.intertitle__ornament::before),
  :deep(.intertitle__ornament::after) {
    width: 40px;
    background: oklch(0.93 0.02 85 / 22%);
  }

  &__experience {
    width: min(100%, 896px);
    margin: 0 auto;
  }

  &__filmstrip {
    display: grid;
    grid-template-columns: minmax(0, 180px) minmax(0, 1fr);
    gap: 24px;
    margin-bottom: 32px;
    padding: 64px 32px;
    border-block: 1px solid oklch(0.93 0.02 85 / 14%);
    background:
      radial-gradient(circle, oklch(0.93 0.02 85 / 22%) 40%, transparent 46%) top 6px left / 28px 14px repeat-x,
      radial-gradient(circle, oklch(0.93 0.02 85 / 22%) 40%, transparent 46%) bottom 6px left / 28px 14px repeat-x,
      color-mix(in oklab, oklch(0.13 0.003 80) 45%, transparent);
    backdrop-filter: blur(2px);
  }

  &__reel-label > p {
    color: var(--record-accent);
    font: 400 30px/1.1 var(--font-display);
  }

  &__reel-label > span {
    display: block;
    margin-top: 4px;
    color: oklch(0.82 0.015 85);
    font: 12px/1.5 var(--font-mono);
    letter-spacing: .1em;
  }

  &__role h2 {
    font: 400 30px/1.2 var(--font-display);
  }

  &__role-title {
    color: oklch(0.82 0.015 85);
    font: italic 18px/1.5 var(--font-serif);
  }

  &__role ul {
    display: grid;
    gap: 8px;
    margin-top: 16px;
  }

  &__role li {
    display: flex;
    gap: 12px;
    font: 18px/1.55 var(--font-serif);

    span { color: var(--record-accent); }
  }

  &__section {
    margin-top: 112px;
  }

  &__education {
    display: grid;
    width: min(100%, 1024px);
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 40px;
    margin: 0 auto;
  }

  &__diploma {
    padding: 8px;
    border: 10px double var(--record-muted);
    background: var(--record-card);
    box-shadow: 0 30px 60px -20px rgba(0, 0, 0, .8);
    animation: diploma-in .9s ease-out both;
    transition: transform .4s;

    &:hover { transform: rotate(0) scale(1.02); }
    &--0 { transform: rotate(-1deg); }
    &--1 { transform: rotate(1deg); }
  }

  &__diploma-paper {
    min-height: 100%;
    padding: 40px 32px;
    background: var(--record-paper);
    box-shadow: 0 30px 60px -20px oklch(0 0 0 / .8);
    color: var(--record-ink);
    text-align: center;
  }

  &__school,
  &__diploma-meta {
    font: 12px/1.5 var(--font-mono);
    letter-spacing: .18em;
  }

  &__confers {
    margin-top: 16px;
    font: italic 16px/1.5 var(--font-serif);
  }

  &__diploma-paper h2 {
    margin-top: 8px;
    font: 400 36px/1.12 var(--font-display);
  }

  &__field {
    font: italic 20px/1.4 var(--font-serif);
  }

  &__upon {
    margin-top: 16px;
    font: 16px/1.5 var(--font-serif);
  }

  &__note {
    min-height: 42px;
    margin-top: 16px;
    font: italic 14px/1.5 var(--font-serif);
  }

  &__diploma-meta {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    margin-top: 24px;
    padding-top: 12px;
    border-top: 1px solid color-mix(in oklab, var(--record-ink) 35%, transparent);
    text-align: left;

    span:last-child { color: var(--record-paper-accent); }
  }

  &__certifications {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 48px;
  }

  &__cert {
    display: flex;
    width: 224px;
    height: 224px;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 24px;
    border: 4px double var(--record-accent);
    border-radius: 50%;
    color: var(--record-accent);
    text-align: center;
    transform: rotate(var(--cert-tilt));
    transition: transform .35s ease;

    &:hover { transform: rotate(0); }

    p {
      font: 12px/1.5 var(--font-mono);
      letter-spacing: .15em;
    }

    h2 {
      margin: 8px 0;
      font: 400 36px/1.1 var(--font-display);
    }

    span {
      color: oklch(0.93 0.02 85 / 80%);
      font: italic 14px/1.45 var(--font-serif);
    }
  }

  &__skills {
    display: grid;
    width: min(100%, 672px);
    gap: 40px;
    margin: 0 auto;
    text-align: center;

    p {
      color: oklch(0.82 0.015 85);
      font: 12px/1.5 var(--font-mono);
      letter-spacing: .2em;
    }

    span {
      display: block;
      margin-top: 12px;
      font: 24px/1.6 var(--font-serif);
    }
  }
}

@keyframes record-flicker {
  0%, 100% { opacity: 1; }
  50% { opacity: .96; }
  52% { opacity: .9; }
  54% { opacity: .98; }
}

@keyframes record-page-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes diploma-in {
  from { opacity: 0; transform: translateY(40px) rotate(-4deg); }
  to { opacity: 1; }
}

@media (max-width: 700px) {
  .record-page {
    padding-right: 18px;
    padding-left: 18px;

    &__filmstrip {
      grid-template-columns: 1fr;
      gap: 18px;
      padding: 48px 24px;
    }

    &__education { grid-template-columns: 1fr; max-width: 480px; }
    &__certifications { gap: 28px; }
    &__skills span { font-size: 20px; }
  }
}

@media (min-width: 768px) {
  .record-page :deep(.intertitle__title) { font-size: 48px; }
}

@media (prefers-reduced-motion: reduce) {
  .record-page,
  .record-page__film { animation: none; }
  .record-page__diploma { animation: none; transition: none; }
  .record-page__cert { transition: none; }
}
</style>

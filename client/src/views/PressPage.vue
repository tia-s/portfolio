<template>
  <main id="main-content" class="press-page" tabindex="-1">
    <PhotoBackdrop src="/photos/5161213323335372131.jpg" strength="vintage" page />
    <div class="press-page__film" aria-hidden="true" />

    <Intertitle
      :kicker="isFrench ? 'PUBLICATIONS, LIVRES BLANCS & ARTICLES' : 'PUBLICATIONS, WHITEPAPERS & ARTICLES'"
      :title="isFrench ? 'Publications' : 'Press'"
      heading-level="h1"
    />

    <div class="press-page__filters" role="group" :aria-label="isFrench ? 'Filtrer les publications' : 'Filter publications'">
      <button
        v-for="filter in filters"
        :key="filter"
        type="button"
        :aria-pressed="activeFilter === filter"
        :class="{ 'press-page__filter--active': activeFilter === filter }"
        class="press-page__filter"
        @click="activeFilter = filter"
      >
        {{ filterLabel(filter) }}
      </button>
    </div>

    <div class="press-page__grid">
      <div
        v-for="(paper, index) in visiblePublications"
        :key="paper.title"
        class="press-page__tilt"
        :style="{ '--paper-tilt': tilts[index % tilts.length] }"
      >
        <article class="press-page__paper">
          <header class="press-page__header">
            <div class="press-page__topline">
              <span>{{ paper.venue ? `${paper.date} · ${paper.venue}` : paper.date }}</span>
              <span>{{ kindLabel(paper.kind) }}</span>
            </div>
            <div class="press-page__rule" />
            <h2>{{ isFrench ? paper.mastheadFr : paper.masthead }}</h2>
            <div class="press-page__dateline">
              <span>{{ isFrench ? 'VOL. I — Nº 1' : 'VOL. I — NO. 1' }}</span>
            </div>
          </header>

          <div class="press-page__story">
            <div class="press-page__lead">
              <h3>{{ isFrench ? paper.titleFr : paper.title }}</h3>
              <div class="press-page__rule press-page__rule--light" />
              <p class="press-page__dek">{{ isFrench ? paper.dekFr : paper.dek }}</p>
            </div>
            <aside class="press-page__inside" aria-hidden="true">
              <p>{{ isFrench ? 'SOMMAIRE' : 'INSIDE' }}</p>
              <div v-for="line in 3" :key="line" class="press-page__inside-lines">
                <i /><i /><i /><i />
              </div>
            </aside>
          </div>

          <footer class="press-page__footer">
            <a :href="paper.link" target="_blank" rel="noopener noreferrer">{{ isFrench ? 'LIRE' : 'READ IT' }} ▸</a>
          </footer>
        </article>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import Intertitle from '../components/Intertitle.vue'
import PhotoBackdrop from '../components/PhotoBackdrop.vue'
import { useLanguage } from '../composables/useLanguage'
import { publications } from '../data/portfolioContent'

const { isFrench } = useLanguage()
const filters = ['All', 'Research paper', 'Whitepaper', 'Article'] as const
const tilts = ['-1deg', '0.5deg', '0deg', '-0.5deg']
const activeFilter = ref<(typeof filters)[number]>('All')
const visiblePublications = computed(() =>
  publications.filter((paper) => activeFilter.value === 'All' || paper.kind === activeFilter.value),
)

function filterLabel(filter: (typeof filters)[number]) {
  if (!isFrench.value) return filter === 'All' ? 'All' : `${filter}s`
  return {
    All: 'Tout',
    'Research paper': 'Publications scientifiques',
    Whitepaper: 'Livres blancs',
    Article: 'Articles',
  }[filter]
}

function kindLabel(kind: (typeof publications)[number]['kind']) {
  if (!isFrench.value) return kind
  return {
    'Research paper': 'Publication scientifique',
    Whitepaper: 'Livre blanc',
    Article: 'Article',
  }[kind]
}
</script>

<style lang="scss" scoped>
.press-page {
  --font-display: 'Abril Fatface', Georgia, serif;
  --font-serif: 'Cormorant Garamond', Georgia, serif;
  --font-mono: 'Courier Prime', 'Courier New', monospace;

  position: relative;
  isolation: isolate;
  min-height: 100vh;
  padding: 144px 24px 160px;

  &__film {
    position: fixed;
    z-index: -1;
    inset: 0;
    background:
      radial-gradient(ellipse at center, rgba(152, 132, 103, .12), rgba(24, 21, 17, .55)),
      radial-gradient(ellipse at center, transparent 45%, rgba(0, 0, 0, .62) 100%);
    mix-blend-mode: multiply;
    animation: press-flicker 3s infinite;
    pointer-events: none;
  }

  :deep(.intertitle) {
    margin-bottom: 64px;
    outline: 1px solid rgba(241, 228, 203, .45);
    outline-offset: 6px;
    border-color: rgba(241, 228, 203, .45);
    background: color-mix(in srgb, #1d1a16 82%, transparent);
    backdrop-filter: blur(3px);
    color: #f1e4cb;
  }

  :deep(.intertitle__kicker),
  :deep(.intertitle__ornament) {
    color: #d3a97a;
  }

  :deep(.intertitle__ornament::before),
  :deep(.intertitle__ornament::after) {
    background: rgba(241, 228, 203, .45);
  }

  &__filters {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;
    margin-bottom: 48px;
    font: 12px/1.5 var(--font-mono);
    letter-spacing: .15em;
  }

  &__filter {
    min-height: 44px;
    padding: 4px 12px;
    border: 1px solid var(--color-border);
    background: transparent;
    color: var(--color-text-muted);
    cursor: pointer;
    text-transform: uppercase;
    transition: color .18s ease, border-color .18s ease;

    &:hover,
    &--active {
      border-color: var(--color-accent);
      color: var(--color-accent);
    }

    &:focus-visible {
      outline: 2px solid var(--color-accent);
      outline-offset: 3px;
    }
  }

  &__grid {
    display: grid;
    width: min(100%, 1152px);
    grid-template-columns: minmax(0, 1fr);
    grid-auto-rows: 1fr;
    gap: 40px;
    margin: 0 auto;
  }

  &__tilt {
    min-width: 0;
    height: 100%;
    transform: rotate(var(--paper-tilt));
    transition: transform .35s ease;

    &:hover {
      transform: rotate(0);
    }
  }

  &__paper {
    position: relative;
    display: flex;
    height: 460px;
    flex-direction: column;
    padding: 12px 20px 40px;
    border-radius: 1px;
    background:
      radial-gradient(ellipse at center, transparent 60%, rgba(115, 91, 56, .28)),
      url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.4' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .3 0 0 0 0 .25 0 0 0 0 .18 0 0 0 .18 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"),
      #e7dcc2;
    box-shadow:
      -4px 5px 0 -1px #d8cbb1,
      -4px 5px 0 0 rgba(112, 94, 68, .5),
      5px 9px 0 -1px #d4c6aa,
      5px 9px 0 0 rgba(112, 94, 68, .5),
      -2px 13px 0 -1px #ccbea3,
      -2px 13px 0 0 rgba(112, 94, 68, .5),
      0 30px 40px -14px rgba(0, 0, 0, .85);
    color: #30281e;
    text-shadow: 0 0 .5px rgba(51, 41, 28, .6);

    &::before {
      position: absolute;
      z-index: 2;
      inset: 0;
      border-radius: inherit;
      background: linear-gradient(
        to bottom,
        rgba(255, 255, 255, .08),
        transparent 20%,
        transparent 70%,
        rgba(0, 0, 0, .1) 78%,
        rgba(255, 255, 255, .18) 84%,
        rgba(0, 0, 0, .06) 90%,
        rgba(0, 0, 0, .28)
      );
      content: '';
      pointer-events: none;
    }
  }

  &__header {
    position: relative;
    z-index: 1;
    text-align: center;

    h2 {
      padding: 8px 0;
      font: 400 clamp(1.65rem, 3vw, 2rem)/1 var(--font-display);
    }
  }

  &__topline {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 5px;
    font: 700 10px/1.35 var(--font-mono);
    letter-spacing: .12em;
    text-align: left;
    text-transform: uppercase;

    span:last-child {
      flex: 0 0 auto;
      text-align: right;
    }
  }

  &__rule {
    height: 1px;
    background: currentColor;
    opacity: .6;

    &--light {
      margin: 8px 0;
      opacity: .4;
    }
  }

  &__dateline {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 6px;
    padding: 4px 0;
    border-top: 3px double rgba(48, 40, 30, .7);
    border-bottom: 3px double rgba(48, 40, 30, .7);
    font: 12px/1.4 var(--font-mono);
    letter-spacing: .1em;
    text-transform: uppercase;

    span:first-child { text-align: left; }
    span:last-child { text-align: right; }
  }

  &__story {
    position: relative;
    z-index: 1;
    display: flex;
    flex: 1;
    gap: 16px;
    margin-top: 16px;
  }

  &__lead {
    display: flex;
    min-width: 0;
    flex: 1;
    flex-direction: column;
  }

  &__kind {
    font: 700 12px/1.5 var(--font-mono);
    letter-spacing: .2em;
    text-transform: uppercase;
  }

  h3 {
    margin-top: 4px;
    font: 400 21px/1.2 var(--font-display);
  }

  &__dek {
    flex: 1;
    font: 15px/1.4 var(--font-serif);
    text-align: justify;

    &::first-letter {
      float: left;
      margin-right: 4px;
      font: 400 2.5rem/.9 var(--font-display);
    }
  }

  &__inside {
    display: none;
    width: 64px;
    flex: 0 0 64px;
    padding-left: 12px;
    border-left: 1px solid rgba(48, 40, 30, .4);

    > p {
      font: 700 11px/1.5 var(--font-mono);
      letter-spacing: .2em;
    }
  }

  &__inside-lines {
    display: grid;
    gap: 4px;
    margin-top: 8px;
    padding-top: 8px;
    border-top: 1px solid rgba(48, 40, 30, .3);
    opacity: .4;

    i {
      height: 4px;
      background: currentColor;

      &:nth-child(2) { width: 80%; }
      &:nth-child(4) { width: 60%; }
    }
  }

  &__footer {
    position: relative;
    z-index: 1;
    margin-top: 16px;
    padding-top: 12px;
    border-top: 1px solid rgba(48, 40, 30, .4);
    font: 700 12px/1.5 var(--font-mono);
    letter-spacing: .15em;

    a {
      color: inherit;
      text-decoration: underline;
      text-underline-offset: 3px;

      &:hover { color: #79513b; }
    }
  }
}

@keyframes press-flicker {
  0%, 100% { opacity: 1; }
  50% { opacity: .96; }
  52% { opacity: .9; }
  54% { opacity: .98; }
}

@media (min-width: 640px) {
  .press-page__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .press-page__inside { display: block; }
}

@media (min-width: 1024px) {
  .press-page__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

@media (max-width: 580px) {
  .press-page__paper { min-height: 560px; height: auto; }
}

@media (prefers-reduced-motion: reduce) {
  .press-page__film { animation: none; }
  .press-page__tilt { transition: none; }
}
</style>

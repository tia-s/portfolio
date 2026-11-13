<template>
  <main id="main-content" class="features-page" tabindex="-1">
    <PhotoBackdrop src="/photos/5161213323335372139.jpg" strength="vintage" page />

    <Intertitle
      :kicker="isFrench ? 'PROJETS CHOISIS' : 'NOW SHOWING'"
      :title="isFrench ? 'Projets' : 'Feature Presentations'"
      heading-level="h1"
    />

    <div v-if="loading && projects.length === 0" class="features-page__message" role="status">
      {{ t('loading') }}
    </div>
    <div v-else-if="error" class="features-page__error" role="alert">
      <p>{{ error }}<a href="https://github.com/tia-s" target="_blank" rel="noopener noreferrer">{{ t('githubLink') }}</a>{{ t('projectsErrorSuffix') }}</p>
      <button class="features-page__retry" type="button" @click="retry">{{ t('retry') }}</button>
    </div>
    <div v-else class="features-page__grid">
      <ProjectCard
        v-for="({ project, presentation }, index) in presentedProjects"
        :key="project.id"
        :project="project"
        :presentation="presentation"
        :index="index"
        @open="openPresentation(presentation)"
      />
    </div>

    <Teleport to="body">
      <Transition name="features-modal">
        <div
          v-if="selectedPresentation"
          class="features-modal"
          @click.self="closePresentation"
        >
          <div
            ref="modalDialog"
            class="features-modal__dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="features-modal-title"
            tabindex="-1"
            @click.stop
            @keydown="trapModalFocus"
          >
            <div class="features-modal__poster">
              <img
                :src="selectedPresentation.poster"
                :alt="`Poster for ${selectedPresentation.title}`"
                width="768"
                height="1152"
              />
            </div>
            <div class="features-modal__copy">
              <p class="features-modal__billing">{{ selectedPresentation.billing }} · {{ selectedPresentation.year }}</p>
              <h2 id="features-modal-title">{{ selectedPresentation.title }}</h2>
              <p class="features-modal__subtitle">{{ selectedPresentation.subtitle }}</p>
              <p class="features-modal__story">{{ selectedPresentation.story }}</p>
              <p class="features-modal__label">{{ isFrench ? 'LA DISTRIBUTION' : 'THE CAST' }}</p>
              <div class="features-modal__cast">
                <span v-for="member in selectedPresentation.cast" :key="member">{{ member }}</span>
              </div>
              <div class="features-modal__actions">
                <a :href="selectedPresentation.link" target="_blank" rel="noreferrer">
                  {{ isFrench ? 'VOIR LE PROJET' : 'GO TO THE SOURCE' }} ▸
                </a>
                <button type="button" @click="closePresentation">
                  {{ isFrench ? 'FERMER' : 'CLOSE' }} ✕
                </button>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { nextTick } from 'vue'
import Intertitle from '../components/Intertitle.vue'
import PhotoBackdrop from '../components/PhotoBackdrop.vue'
import ProjectCard from '../components/ProjectCard.vue'
import { useLanguage } from '../composables/useLanguage'
import { sortProjects, useProjects } from '../composables/usePortfolioApi'
import { featurePresentations } from '../data/featurePresentations'
import type { FeaturePresentation } from '../data/featurePresentations'
import type { Project } from '../composables/usePortfolioApi'

const { isFrench, t } = useLanguage()
const { projects, loading, error, retry } = useProjects()
const selectedPresentation = ref<FeaturePresentation | null>(null)
const modalDialog = ref<HTMLElement | null>(null)
let previouslyFocused: HTMLElement | null = null
let previousBodyOverflow: string | null = null
const orderedProjects = computed(() => sortProjects(projects.value))
const presentedProjects = computed(() =>
  orderedProjects.value.flatMap((project) => {
    const presentation = featurePresentations.find((item) => item.id === project.id)
    return presentation ? [{ project, presentation }] : []
  }),
)

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && selectedPresentation.value) closePresentation()
}

function openPresentation(presentation: FeaturePresentation) {
  previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
  previousBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  selectedPresentation.value = presentation
  void nextTick(() => modalDialog.value?.querySelector<HTMLElement>('a[href], button:not([disabled])')?.focus())
}

function closePresentation() {
  selectedPresentation.value = null
  if (previousBodyOverflow !== null) {
    document.body.style.overflow = previousBodyOverflow
    previousBodyOverflow = null
  }
  void nextTick(() => previouslyFocused?.focus())
}

function trapModalFocus(event: KeyboardEvent) {
  if (event.key !== 'Tab' || !modalDialog.value) return

  const focusable = [...modalDialog.value.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
  )].filter((element) => element.getClientRects().length > 0)
  const first = focusable[0]
  const last = focusable[focusable.length - 1]

  if (!first || !last) {
    event.preventDefault()
    modalDialog.value.focus()
  } else if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  if (previousBodyOverflow !== null) document.body.style.overflow = previousBodyOverflow
})
</script>

<style lang="scss" scoped>
.features-page {
  position: relative;
  isolation: isolate;
  min-height: 100vh;
  padding: 144px 24px 160px;

  :deep(.intertitle) {
    margin-bottom: 64px;
    padding: 24px 32px;
    outline: 1px solid var(--color-border);
    outline-offset: 6px;
    background: color-mix(in srgb, #1d1a16 82%, transparent);
    backdrop-filter: blur(3px);
  }

  :deep(.intertitle__kicker) {
    color: var(--color-text);
    font: 400 12px/1.5 var(--font-mono);
    letter-spacing: .2em;
  }

  :deep(.intertitle__title) {
    font-size: clamp(2.25rem, 5vw, 3rem);
  }

  &__grid {
    display: grid;
    width: min(100%, 1152px);
    grid-template-columns: minmax(0, 1fr);
    gap: 56px;
    margin: 0 auto;
  }

  &__message,
  &__error {
    min-height: 30vh;
    padding: 40px;
    color: var(--color-text-muted);
    text-align: center;
  }

  &__error p {
    margin-bottom: 16px;
  }

  &__retry {
    min-height: 44px;
    padding: 8px 14px;
    border: 1px solid var(--color-border);
    background: color-mix(in srgb, #1d1a16 88%, transparent);
    color: var(--color-accent);
    cursor: pointer;
    font: 12px/1.5 var(--font-mono);
    letter-spacing: .12em;
    text-transform: uppercase;
  }
}

.features-modal {
  position: fixed;
  z-index: 100;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: rgba(25, 21, 17, .9);
  animation: features-iris-in 250ms ease both;

  &__dialog {
    display: grid;
    width: min(100%, 896px);
    max-height: 90vh;
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
    overflow-y: auto;
    padding: 32px;
    border: 1px solid var(--color-border);
    outline: 1px solid var(--color-border);
    outline-offset: 6px;
    background: var(--color-bg);
    box-shadow: 0 30px 60px -20px rgba(0, 0, 0, .8);
  }

  &__poster {
    width: min(100%, 256px);
    margin: 0 auto;
    box-shadow: 0 30px 60px -20px rgba(0, 0, 0, .8);

    img {
      display: block;
      width: 100%;
      height: auto;
    }
  }

  &__copy {
    min-width: 0;
  }

  &__billing,
  &__label,
  &__actions {
    color: var(--color-accent);
    font-family: var(--font-mono);
    letter-spacing: .3em;
    text-transform: uppercase;
  }

  &__billing {
    font-size: 12px;
  }

  h2 {
    margin-top: 12px;
    font: 400 clamp(2.5rem, 6vw, 3rem)/1.1 var(--font-display);
  }

  &__subtitle {
    color: var(--color-text-muted);
    font: italic 1.25rem/1.4 var(--font-serif);
  }

  &__story {
    margin-top: 24px;
    font: 1.125rem/1.6 var(--font-serif);
  }

  &__label {
    margin-top: 32px;
    color: var(--color-text-muted);
    font-size: 12px;
  }

  &__cast {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 8px;

    span {
      padding: 4px 8px;
      border: 1px solid var(--color-border);
      font: 12px/1.4 var(--font-mono);
    }
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
    margin-top: 32px;
    font-size: 12px;

    a,
    button {
      display: inline-flex;
      min-height: 44px;
      align-items: center;
      padding: 0 8px;
      border: 0;
      background: none;
      color: inherit;
      cursor: pointer;
      font: inherit;
      letter-spacing: inherit;
      text-decoration: none;
    }

    a:hover,
    button:hover {
      color: var(--color-text);
    }
  }
}

.features-modal-enter-active,
.features-modal-leave-active {
  transition: opacity 200ms ease;
}

.features-modal-enter-from,
.features-modal-leave-to {
  opacity: 0;
}

@keyframes features-iris-in {
  from { clip-path: circle(0% at 50% 50%); }
  to { clip-path: circle(75% at 50% 50%); }
}

@media (min-width: 640px) {
  .features-page__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .features-page__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 768px) {
  .features-modal__dialog {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .features-modal {
    animation: none;
  }

  .features-modal-enter-active,
  .features-modal-leave-active {
    transition: none;
  }
}
</style>

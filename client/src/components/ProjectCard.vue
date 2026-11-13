<template>
  <article class="project-card" :style="{ '--card-index': props.index }">
    <button
      class="project-card__button"
      :class="`project-card__button--tilt-${index % 4}`"
      type="button"
      @click="openProject"
    >
      <span class="project-card__image-frame">
        <img
          class="project-card__poster"
          :src="presentation.poster"
          :alt="t('projectPosterAlt', { title: presentation.title })"
          loading="lazy"
          width="768"
          height="1152"
        />
        <span class="project-card__caption">
          <span class="project-card__billing">{{ presentation.billing }}</span>
          <span class="project-card__title">{{ presentation.title }}</span>
          <span class="project-card__subtitle">{{ presentation.subtitle }}</span>
        </span>
      </span>
      <span class="project-card__admit">{{ t('admitOne') }}</span>
    </button>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '../composables/usePortfolioApi'
import { useLanguage } from '../composables/useLanguage'
import { playUiNote } from '../composables/useGramophone'
import { featurePresentations } from '../data/featurePresentations'
import type { FeaturePresentation } from '../data/featurePresentations'

const props = withDefaults(defineProps<{
  project: Project
  presentation?: FeaturePresentation
  index: number
}>(), {
  presentation: undefined,
})

const emit = defineEmits<{
  open: []
}>()

const { t } = useLanguage()
const presentation = computed(() => {
  if (props.presentation) return props.presentation

  const projectPresentation = featurePresentations.find((item) => item.id === props.project.id)
  const title = props.project.title.toLowerCase()
  const poster = projectPresentation?.poster
    ?? (title.includes('campus') ? '/posters/resource-allocator.jpg' : null)
    ?? (title.includes('caribbean') ? '/posters/caribbean-voices.jpg' : null)
    ?? (title.includes('avocado') ? '/posters/avocado-api.jpg' : null)
    ?? (title.includes('polyphonic') ? '/posters/polyphonic-engine.jpg' : null)
    ?? (title.includes('leet notes') ? '/posters/leet-notes.jpg' : '')

  return {
    id: props.project.id,
    title: props.project.title,
    subtitle: props.project.description,
    billing: t('featuredProject'),
    story: props.project.long_description,
    cast: props.project.tech,
    link: props.project.url ?? '',
    year: '',
    poster,
  }
})

function openProject() {
  playUiNote(587 + (props.index % 4) * 70)
  emit('open')
}
</script>

<style lang="scss" scoped>
.project-card {
  min-width: 0;
  animation: card-arrive 450ms ease both;
  animation-delay: calc(var(--card-index, 0) * 55ms);

  &__button {
    display: block;
    width: 100%;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    cursor: pointer;
    text-align: left;
    transition: transform .5s, filter .5s;

    &:hover {
      z-index: 1;
      transform: rotate(0) scale(1.02);
      filter: sepia(.6);
    }

    &:focus-visible {
      outline: 2px solid var(--color-accent);
      outline-offset: 7px;
    }

    &--tilt-0 { transform: rotate(-2deg); }
    &--tilt-1 { transform: rotate(1deg); }
    &--tilt-2 { transform: rotate(-1deg); }
    &--tilt-3 { transform: rotate(2deg); }
  }

  &__image-frame {
    position: relative;
    display: block;
    overflow: hidden;
    box-shadow: 0 30px 60px -20px rgba(0, 0, 0, .8);
  }

  &__poster {
    display: block;
    width: 100%;
    height: auto;
    filter: sepia(.25);
  }

  &__caption {
    position: absolute;
    inset: auto 0 0;
    display: block;
    padding: 56px 20px 20px;
    background: linear-gradient(to top, rgba(24, 21, 17, 1), rgba(24, 21, 17, .85) 65%, transparent);
    color: #f5ecd9;
    text-align: center;
  }

  &__billing {
    display: block;
    color: rgba(245, 236, 217, .7);
    font: 12px/1.5 var(--font-mono);
    letter-spacing: .12em;
  }

  &__title {
    display: block;
    margin-top: 4px;
    font: 400 clamp(1.5rem, 3vw, 2rem)/1.1 var(--font-display);
  }

  &__subtitle {
    display: block;
    color: rgba(245, 236, 217, .8);
    font: italic 1rem/1.4 var(--font-serif);
  }

  &__admit {
    display: block;
    margin-top: 12px;
    color: var(--color-text-muted);
    font: 12px/1.5 var(--font-mono);
    letter-spacing: .12em;
    text-align: center;
    transition: color var(--transition);
  }

  &__button:hover &__admit {
    color: var(--color-accent);
  }
}

@keyframes card-arrive {
  from { opacity: 0; translate: 0 12px; }
  to { opacity: 1; translate: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .project-card,
  .project-card__button {
    animation: none;
    transition: none;
  }
}
</style>
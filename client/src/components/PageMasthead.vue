<template>
  <header class="page-masthead">
    <ScenePlaceholder
      class="page-masthead__scene"
      :scene="scene"
      :label="`${title} — ${isFrench ? 'espace réservé pour une photo' : 'photo placeholder'}`"
    />
    <div class="page-masthead__shade" />
    <div class="page-masthead__copy">
      <p>{{ kicker }}</p>
      <h1>{{ title }}</h1>
      <span class="page-masthead__ornament" aria-hidden="true">✦</span>
      <slot />
    </div>
  </header>
</template>

<script setup lang="ts">
import { useLanguage } from '../composables/useLanguage'
import ScenePlaceholder from './ScenePlaceholder.vue'

defineProps<{
  kicker: string
  title: string
  scene: string
}>()

const { isFrench } = useLanguage()
</script>

<style lang="scss" scoped>
.page-masthead {
  position: relative;
  display: grid;
  min-height: 390px;
  place-items: center;
  overflow: hidden;
  padding: 66px 24px;
  color: #f1e4cb;

  &__scene,
  &__shade {
    position: absolute;
    inset: 0;
    min-height: 100%;
    border: 0;
  }

  &__shade {
    background: radial-gradient(ellipse at center, rgba(20,18,15,.34), rgba(20,18,15,.82));
  }

  &__copy {
    position: relative;
    max-width: 760px;
    text-align: center;
  }

  p {
    margin: 0;
    color: #d3a97a;
    font: 12px/1.5 var(--font-mono);
    letter-spacing: .18em;
    text-transform: uppercase;
  }

  h1 {
    margin: 12px 0;
    font: 500 clamp(3rem, 8vw, 5.5rem)/1.04 var(--font-display);
  }

  &__ornament {
    color: #d3a97a;
    font-size: 15px;
  }

  :deep(.page-masthead__description) {
    max-width: 600px;
    margin: 12px auto 0;
    color: rgba(241,228,203,.88);
    font: italic 16px/1.7 var(--font-serif);
  }
}
</style>

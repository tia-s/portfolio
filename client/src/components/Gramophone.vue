<template>
  <div class="gramophone">
    <span class="gramophone__hint">{{ isPlaying ? labels.stop : labels.play }}</span>
    <button
      class="gramophone__record"
      type="button"
      :aria-label="isPlaying ? labels.stop : labels.play"
      :aria-pressed="isPlaying"
      @click="toggle"
    >
      <span class="gramophone__label" aria-hidden="true">♪</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { useGramophone } from '../composables/useGramophone'
import { useLanguage } from '../composables/useLanguage'

const { isPlaying, toggle } = useGramophone()
const { isFrench } = useLanguage()
const labels = {
  get play() { return isFrench.value ? 'Écouter le disque' : 'Play the record' },
  get stop() { return isFrench.value ? 'Arrêter le disque' : 'Stop the record' },
}
</script>

<style lang="scss" scoped>
.gramophone {
  position: fixed;
  z-index: 45;
  right: 26px;
  bottom: 24px;
  display: flex;
  align-items: center;
  gap: 12px;

  &__hint {
    padding: 5px 8px;
    background: var(--color-text);
    color: var(--color-surface);
    font: 12px/1.4 var(--font-mono);
    opacity: 0;
    transition: opacity var(--transition);
  }

  &:hover &__hint,
  &:focus-within &__hint {
    opacity: 1;
  }

  &__record {
    display: grid;
    width: 62px;
    height: 62px;
    place-items: center;
    border: 2px solid var(--color-border);
    border-radius: 50%;
    background: repeating-radial-gradient(circle, #28231d 0 2px, #393127 3px 4px);
    box-shadow: 0 5px 18px var(--color-paper-shadow);
    cursor: pointer;
    transition: transform 250ms ease;

    &[aria-pressed='true'] {
      animation: spin 4s linear infinite;
    }

    &:hover {
      transform: scale(1.05);
    }

    &:focus-visible {
      outline: 2px solid var(--color-accent);
      outline-offset: 4px;
    }
  }

  &__label {
    display: grid;
    width: 22px;
    height: 22px;
    place-items: center;
    border-radius: 50%;
    background: var(--color-accent);
    color: #f5ecd9;
    font-size: 12px;
  }
}

@keyframes spin {
  to { rotate: 360deg; }
}

@media (prefers-reduced-motion: reduce) {
  .gramophone__record[aria-pressed='true'] {
    animation: none;
  }
}
</style>

<template>
  <div class="intertitle">
    <p class="intertitle__kicker">{{ kicker }}</p>
    <component :is="headingLevel" class="intertitle__title">{{ title }}</component>
    <div class="intertitle__ornament" aria-hidden="true"><span>✦</span></div>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  kicker: string
  title: string
  headingLevel?: 'h1' | 'h2'
}>(), {
  headingLevel: 'h2',
})
</script>

<style lang="scss" scoped>
.intertitle {
  position: relative;
  z-index: 1;
  width: fit-content;
  max-width: 100%;
  margin: 0 auto 46px;
  padding: 18px 30px 20px;
  border: 1px solid var(--color-border);
  background: color-mix(in srgb, var(--color-bg) 88%, transparent);
  backdrop-filter: blur(3px);
  text-align: center;

  &__kicker {
    margin: 0;
    color: var(--color-text-muted);
    font: 600 12px/1.5 var(--font-mono);
    letter-spacing: .2em;
    text-transform: uppercase;
  }

  &__title {
    margin: 8px 0 0;
    font: 500 clamp(2.2rem, 5vw, 3.8rem)/1.08 var(--font-display);
  }

  &__ornament {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    margin-top: 12px;
    color: var(--color-accent);
    font-size: 12px;

    &::before,
    &::after {
      width: 35px;
      height: 1px;
      background: var(--color-border);
      content: '';
    }
  }
}
</style>

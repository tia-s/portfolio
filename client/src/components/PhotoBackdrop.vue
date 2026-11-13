<template>
  <div
    class="photo-backdrop"
    :class="[`photo-backdrop--${strength}`, { 'photo-backdrop--still': still, 'photo-backdrop--blur': blur, 'photo-backdrop--page': page }]"
    aria-hidden="true"
    :style="{
      '--photo-src': `url('${src}')`,
      backgroundPosition: position,
      '--photo-background-size': zoom < 1 ? `${zoom * 100}% auto` : undefined,
    }"
  >
    <span class="photo-backdrop__veil" />
    <span v-if="!page" class="photo-backdrop__fade" />
    <span class="photo-backdrop__grain" />
    <span class="photo-backdrop__grain photo-backdrop__grain--second" />
    <span v-if="strength === 'vintage'" class="photo-backdrop__grain photo-backdrop__grain--vintage" />
    <span class="photo-backdrop__vignette" />
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  src: string
  strength?: 'light' | 'medium' | 'heavy' | 'vintage'
  position?: string
  zoom?: number
  still?: boolean
  blur?: boolean
  page?: boolean
}>(), {
  strength: 'medium',
  position: 'center',
  zoom: 1,
  still: false,
  blur: false,
  page: false,
})
</script>

<style lang="scss" scoped>
.photo-backdrop {
  position: absolute;
  z-index: -1;
  inset: 0;
  overflow: hidden;
  pointer-events: none;

  &--page {
    position: fixed;
  }

  &::before {
    position: absolute;
    inset: 0;
    background-image: var(--photo-src);
    background-position: inherit;
    background-size: var(--photo-background-size, cover);
    content: '';
    filter: grayscale(1) contrast(1.4) brightness(.7) sepia(.22) blur(.6px);
  }

  &--vintage::before {
    filter: grayscale(1) sepia(.35) contrast(1.6) brightness(.55) blur(1.2px);
  }

  &--blur::before {
    filter: grayscale(1) sepia(.35) contrast(1.3) brightness(.4) blur(4px);
  }

  &--still::before {
    @media (min-width: 768px) {
      background-attachment: fixed;
    }
  }

  &__veil,
  &__fade,
  &__grain,
  &__vignette {
    position: absolute;
    z-index: 2;
    inset: 0;
  }

  &__veil {
    background: var(--color-bg);
    opacity: .65;
  }

  &--light &__veil { opacity: .45; }
  &--heavy &__veil { opacity: .8; }
  &--vintage &__veil { opacity: .75; }

  &__fade {
    background: linear-gradient(to bottom, var(--color-bg), transparent 30%, transparent 70%, var(--color-bg));
  }

  &__grain {
    opacity: .9;
    mix-blend-mode: overlay;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  }

  &__grain--second {
    transform: rotate(180deg) scale(1.5);
  }

  &__grain--vintage {
    inset: -50%;
    transform: rotate(-90deg) scale(1.5);
  }

  &__vignette {
    background: radial-gradient(ellipse at center, transparent 45%, rgba(0, 0, 0, .62) 100%);
  }

}
</style>

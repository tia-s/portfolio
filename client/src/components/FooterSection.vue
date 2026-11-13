<template>
  <footer class="footer" :class="{ 'footer--compact': !showContact }">
    <div v-if="showContact" class="footer__contact">
      <p class="footer__eyebrow">{{ t('contactEyebrow') }}</p>
      <h2 class="footer__heading">{{ t('contactHeading') }}</h2>
      <p class="footer__intro">{{ t('contactIntro') }}</p>
      <a class="footer__email" href="mailto:tiakristensalmon@gmail.com">
        tiakristensalmon@gmail.com <span aria-hidden="true">↗</span>
      </a>
      <div class="footer__links">
        <a href="https://github.com/tia-s" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/tia-salmon/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </div>
    <div class="footer__colophon">
      <p>{{ t('builtWith') }}</p>
      <p>{{ t('deployedWith') }}</p>
      <a href="#app">{{ t('backToTop') }} ↑</a>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { useLanguage } from '../composables/useLanguage'

withDefaults(defineProps<{ showContact?: boolean }>(), {
  showContact: true,
})

const { t } = useLanguage()
</script>

<style lang="scss" scoped>
@use '../styles/components/footer';
</style>
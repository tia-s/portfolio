<template>
  <div class="site-controls">
    <button
      class="language-toggle"
      @click="toggleLanguage"
      :aria-label="isFrench ? 'Switch to English' : 'Passer en français'"
      :aria-pressed="isFrench"
    >
      <span :class="{ 'language-toggle__active': !isFrench }">EN</span>
      <span class="language-toggle__separator" aria-hidden="true">/</span>
      <span :class="{ 'language-toggle__active': isFrench }">FR</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { useLanguage } from '../composables/useLanguage'

const { isFrench, toggle: toggleLanguage } = useLanguage()
</script>

<style lang="scss" scoped>
@use '../styles/components/language-toggle';
</style>
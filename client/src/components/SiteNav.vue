<template>
  <header class="site-nav">
    <RouterLink class="site-nav__brand" :to="localized('/')">
      <span class="site-nav__brand-title">VOL. I — No. 1 : T. Salmon</span>
    </RouterLink>
    <nav class="site-nav__links" :aria-label="isFrench ? 'Navigation principale' : 'Main navigation'">
      <RouterLink
        v-for="item in links"
        :key="item.path"
        :to="localized(item.path)"
        :aria-current="route.path.endsWith(item.path) && item.path !== '/' ? 'page' : undefined"
        :class="{ 'site-nav__link--active': route.path.endsWith(item.path) && item.path !== '/' }"
        class="site-nav__link"
      >
        {{ isFrench ? item.fr : item.en }}
      </RouterLink>
    </nav>
    <LanguageToggle />
  </header>
</template>

<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'
import { watch } from 'vue'
import LanguageToggle from './LanguageToggle.vue'
import { useLanguage } from '../composables/useLanguage'
import { playUiNote } from '../composables/useGramophone'

const route = useRoute()
const { isFrench } = useLanguage()
watch(() => route.path, (path, previous) => {
  if (previous && path !== previous) playUiNote(1850, 0.04)
})

const links = [
  { path: '/features', en: 'Features', fr: 'Projets' },
  { path: '/press', en: 'Press', fr: 'Publications' },
  { path: '/record', en: 'Record', fr: 'Parcours' },
  { path: '/telegram', en: 'Telegram', fr: 'Contact' },
]

function localized(path: string) {
  return isFrench.value ? `/fr${path === '/' ? '' : path}` : path
}
</script>

<style lang="scss" scoped>
.site-nav {
  position: absolute;
  z-index: 40;
  top: 0;
  right: 0;
  left: 0;
  display: grid;
  min-height: 0;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 24px;
  padding: 24px clamp(24px, 3vw, 32px);
  border: 0;
  background: transparent;
  backdrop-filter: none;
}

.site-nav__brand {
  display: flex;
  width: fit-content;
  color: rgba(238, 225, 200, .8);
  line-height: 1.25;
}

.site-nav__brand:hover,
.site-nav__link:hover {
  color: var(--color-accent);
  text-decoration: none;
}

.site-nav__brand-title {
  font: 400 13px/1.4 'Courier Prime', 'Courier New', monospace;
  letter-spacing: .2em;
  text-shadow: 0 1px 5px rgba(0, 0, 0, .9);
}

.site-nav__links {
  display: flex;
  justify-content: center;
  gap: 32px;
}

.site-nav__link {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  color: rgba(238, 225, 200, .8);
  font: 12px/1.5 'Courier Prime', 'Courier New', monospace;
  letter-spacing: .18em;
  text-shadow: 0 1px 5px rgba(0, 0, 0, .9);
  text-transform: uppercase;
  transition: color var(--transition);
}

.site-nav__link:hover,
.site-nav__link--active {
  color: var(--color-accent);
}

:deep(.site-controls) {
  position: static;
  justify-self: end;
  gap: 0;
  padding: 0;
  background: transparent;
  box-shadow: none;
  border: 0;
}

:deep(.language-toggle) {
  width: auto;
  min-height: 44px;
  padding-inline: 8px;
  font-size: 12px;
  letter-spacing: .2em;
  color: rgba(238, 225, 200, .8);
}

:deep(.language-toggle__active),
:deep(.language-toggle__separator) {
  color: rgba(238, 225, 200, .8);
  opacity: 1;
}

@media (max-width: 900px) {
  .site-nav {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 0;
    padding: 20px 20px 0;
  }

  .site-nav__links {
    position: absolute;
    top: 100%;
    right: 0;
    left: 0;
    grid-column: 1 / -1;
    gap: clamp(12px, 4vw, 20px);
    padding: 12px 12px 0;
  }

  .site-nav__link {
    min-height: 44px;
    font-size: clamp(10px, 2.8vw, 12px);
    letter-spacing: .1em;
  }

  .site-nav__brand-title {
    font-size: clamp(10px, 3vw, 12px);
    letter-spacing: .1em;
  }
}
</style>

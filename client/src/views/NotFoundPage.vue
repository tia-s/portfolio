<template>
  <main id="main-content" class="not-found" tabindex="-1">
    <div class="not-found__glow" aria-hidden="true" />
    <section class="not-found__content" aria-labelledby="not-found-title">
      <p class="not-found__eyebrow"><span aria-hidden="true" />{{ t('notFoundEyebrow') }}</p>
      <div class="not-found__strip" aria-hidden="true">
        <div
          v-for="(frame, index) in frames"
          :key="frame"
          class="not-found__frame"
          :class="{ 'not-found__frame--gap': index === 2 }"
        >
          <span>{{ frame }}</span>
        </div>
      </div>
      <h1 id="not-found-title">{{ t('notFoundTitle') }}</h1>
      <p class="not-found__description">{{ t('notFoundDescription') }}</p>
      <RouterLink class="not-found__link" :to="isFrench ? '/fr' : '/'">
        <span aria-hidden="true">←</span> {{ t('backToPortfolio') }}
      </RouterLink>
    </section>
  </main>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useLanguage } from '../composables/useLanguage'

const { isFrench, t } = useLanguage()
const frames = ['SC. 01', 'SC. 02', '404', 'SC. 04', 'SC. 05']
</script>

<style lang="scss" scoped>
.not-found {
  position: relative;
  isolation: isolate;
  display: flex;
  min-height: 100svh;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 128px 24px;
  background: var(--color-bg);
  color: var(--color-text);
  text-align: center;
}

.not-found__glow {
  position: absolute;
  z-index: -1;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(
    ellipse at center,
    color-mix(in srgb, var(--color-text) 9%, transparent),
    transparent 60%
  );
  animation: not-found-flicker 3.2s steps(1) infinite;
}

.not-found__content {
  width: 100%;
}

.not-found__eyebrow {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: var(--color-accent);
  font: 12px/1.5 var(--font-mono);
  letter-spacing: .5em;
  text-transform: uppercase;
}

.not-found__eyebrow span {
  display: none;
}

.not-found__strip {
  display: flex;
  width: fit-content;
  max-width: 100%;
  gap: 0;
  margin: 40px auto 0;
  padding: 22px 0;
  transform: rotate(-3deg);
  background:
    radial-gradient(circle, var(--color-bg) 4px, transparent 4.5px) 0 7px / 22px 14px repeat-x,
    radial-gradient(circle, var(--color-bg) 4px, transparent 4.5px) 0 calc(100% - 7px) / 22px 14px repeat-x,
    color-mix(in srgb, var(--color-text) 14%, var(--color-bg));
  box-shadow: 0 30px 50px -20px rgba(0, 0, 0, .8);
}

.not-found__frame {
  display: grid;
  width: clamp(64px, 14vw, 150px);
  aspect-ratio: 4 / 3;
  flex: 0 1 auto;
  place-items: center;
  margin: 0 5px;
  border: 1px solid color-mix(in srgb, var(--color-text) 15%, transparent);
  background: color-mix(in srgb, var(--color-text) 5%, var(--color-bg));
  font: 10px/1.4 var(--font-mono);
  letter-spacing: .3em;
}

.not-found__frame--gap {
  transform: translateY(-14px) rotate(7deg);
  border: 2px dashed var(--color-accent);
  background: transparent;
  color: var(--color-accent);
  animation: not-found-dangle 4s ease-in-out infinite;

  span {
    font: 400 clamp(2.4rem, 7vw, 3.75rem)/1 var(--font-display);
    letter-spacing: 0;
  }
}

.not-found__content h1 {
  margin: 48px 0 0;
  color: var(--color-text);
  font: 500 clamp(2.25rem, 6vw, 3.75rem)/1.15 var(--font-display);
  text-wrap: balance;
}

.not-found__description {
  max-width: 500px;
  margin: 16px auto 0;
  color: color-mix(in srgb, var(--color-text) 82%, transparent);
  font: italic 1.25rem/1.7 var(--font-serif);
}

.not-found__link {
  display: inline-flex;
  min-height: 48px;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 40px;
  padding: 12px 24px;
  border: 1px solid var(--color-accent);
  background: transparent;
  color: var(--color-accent);
  font: 12px/1.5 var(--font-mono);
  letter-spacing: .2em;
  text-transform: uppercase;
  transition: color var(--transition), background-color var(--transition);

  &:hover {
    background: var(--color-accent);
    color: var(--color-bg);
    text-decoration: none;
  }

  &:focus-visible {
    outline: 3px solid var(--color-accent);
    outline-offset: 4px;
  }
}

@keyframes not-found-dangle {
  0%, 100% { transform: translateY(-14px) rotate(7deg); }
  50% { transform: translateY(-6px) rotate(2deg); }
}

@keyframes not-found-flicker {
  0%, 100% { opacity: 1; }
  47% { opacity: .7; }
  49% { opacity: 1; }
  83% { opacity: .85; }
}

@media (max-width: 600px) {
  .not-found {
    padding: 112px 16px 72px;
  }

  .not-found__eyebrow {
    font-size: 10px;
    letter-spacing: .28em;
  }

  .not-found__strip {
    margin-top: 36px;
  }

  .not-found__frame:first-child,
  .not-found__frame:last-child {
    display: none;
  }

  .not-found__content h1 {
    margin-top: 40px;
    font-size: clamp(2rem, 8vw, 3rem);
  }

  .not-found__description {
    font-size: 1.1rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .not-found__glow,
  .not-found__frame--gap {
    animation: none;
  }
}
</style>

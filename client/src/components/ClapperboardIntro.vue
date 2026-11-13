<template>
  <div class="clapper-intro" :class="{ 'clapper-intro--clapped': isClapped }">
    <p class="visually-hidden" role="status">
      {{ isFrench ? 'Ouverture du site de Tianna-Lee Salmon' : "Opening Tianna-Lee Salmon's site" }}
    </p>
    <div class="clapper-intro__vignette" aria-hidden="true" />
    <div class="clapper-board">
      <div class="clapper-board__impact">
        <div class="clapper-board__arm" aria-hidden="true" />
        <div class="clapper-board__slate">
          <p class="clapper-board__name">PROD. TIANNA-LEE SALMON</p>
          <div class="clapper-board__scenes">
            <p>
              <span>BUILD</span>
              <strong>01</strong>
            </p>
            <p>
              <span>TAKE</span>
              <strong>01</strong>
            </p>
            <p>
              <span>LOAD</span>
              <strong>{{ progress }}%</strong>
            </p>
          </div>
          <div class="clapper-board__details">
            <p><span>DATE</span><strong>{{ liveDate }}</strong></p>
            <p><span>{{ isFrench ? 'SON' : 'SOUND' }}</span><strong>SYNC</strong></p>
            <p><span>FORMAT</span><strong>TYPESCRIPT</strong></p>
            <p><span>STACK</span><strong>FULL-STACK</strong></p>
          </div>
          <div
            class="clapper-board__progress"
            role="progressbar"
            :aria-label="isFrench ? 'Chargement des images' : 'Loading site images'"
            aria-valuemin="0"
            aria-valuemax="100"
            :aria-valuenow="progress"
          >
            <span :style="{ width: `${progress}%` }" />
          </div>
          <p class="clapper-board__status" role="status" aria-live="polite">
            {{ isClapped ? (isFrench ? 'ACTION !' : 'ACTION!') : (isFrench ? 'RENDU…' : 'RENDERING…') }}
          </p>
        </div>
      </div>
    </div>
    <button class="clapper-intro__skip" type="button" @click="$emit('done')">
      {{ isFrench ? 'PASSER' : 'SKIP' }} ▸
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useLanguage } from '../composables/useLanguage'
import { playClapperTick } from '../composables/useGramophone'

const emit = defineEmits<{
  done: []
}>()
const { isFrench } = useLanguage()
const progress = ref(0)
const isClapped = ref(false)
const liveDate = computed(() => new Intl.DateTimeFormat(isFrench.value ? 'fr-CA' : 'en-CA', {
  year: 'numeric',
  month: 'short',
  day: '2-digit',
}).format(new Date()).toUpperCase())

const assets = [
  '/photos/5161213323335372124.jpg',
  '/photos/5161213323335372133.jpg',
  '/photos/5161213323335372121.jpg',
  '/photos/5161213323335372139.jpg',
  '/photos/5161213323335372156.jpg',
  '/photos/5161213323335372153.jpg',
  '/photos/5161213323335372136-beach-crop.jpg',
  '/posters/caribbean-voices.jpg',
  '/posters/resource-allocator.jpg',
]
let progressTimer: number | undefined
let completionTimer: number | undefined
let isUnmounted = false

function preload(src: string) {
  return new Promise<void>((resolve) => {
    const image = new Image()
    let settled = false
    const settle = () => {
      if (settled) return
      settled = true
      resolve()
    }

    image.onload = settle
    image.onerror = settle
    image.src = src
    if (image.complete) settle()
  })
}

onMounted(async () => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const progressDuration = reducedMotion ? 700 : 6500
  const startedAt = Date.now()
  let loadedAssets = 0

  const preloadTasks = assets.map((src) =>
    preload(src).then(() => {
      loadedAssets += 1
    }),
  )

  progressTimer = window.setInterval(() => {
    const elapsed = Date.now() - startedAt
    const assetProgress = Math.floor((loadedAssets / assets.length) * 100)
    const timedProgress = Math.min(100, Math.floor((elapsed / progressDuration) * 100))
    progress.value = Math.min(assetProgress, timedProgress)

    if (loadedAssets !== assets.length || elapsed < progressDuration) return

    if (progressTimer !== undefined) window.clearInterval(progressTimer)
    progressTimer = undefined
    progress.value = 100
    isClapped.value = true
    playClapperTick()
    completionTimer = window.setTimeout(() => {
      if (!isUnmounted) emit('done')
    }, reducedMotion ? 0 : 700)
  }, 50)

  await Promise.all(preloadTasks)
})

onUnmounted(() => {
  isUnmounted = true
  if (progressTimer !== undefined) window.clearInterval(progressTimer)
  if (completionTimer !== undefined) window.clearTimeout(completionTimer)
})
</script>

<style lang="scss" scoped>
.clapper-intro {
  position: fixed;
  z-index: 100;
  inset: 0;
  display: grid;
  place-items: center;
  overflow: hidden;
  padding: 24px;
  background: #171510;
  color: #eee1c8;

  &__vignette {
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: radial-gradient(ellipse at center, transparent 45%, rgba(0, 0, 0, .75) 100%);
    animation: clapper-flicker 5s steps(1) infinite;
  }

  &__skip {
    position: absolute;
    z-index: 2;
    bottom: 24px;
    left: 24px;
    min-width: 44px;
    min-height: 44px;
    padding: 8px;
    border: 0;
    background: transparent;
    color: rgba(238, 225, 200, .72);
    cursor: pointer;
    font: 12px/1.5 var(--font-mono);
    letter-spacing: .16em;
    transition: color var(--transition);

    &:hover {
      color: #eee1c8;
    }

    &:focus-visible {
      outline-color: #eee1c8;
    }
  }
}

.clapper-board {
  width: min(82vw, 512px);
  color: #eee1c8;
  filter: drop-shadow(0 24px 32px rgba(0, 0, 0, .55));
  animation: clapper-arrive .9s cubic-bezier(.2, .75, .25, 1) both;

  &__impact {
    transform-origin: center;
  }

  &__arm {
    position: relative;
    z-index: 1;
    width: 100%;
    height: clamp(44px, 8vw, 64px);
    transform: rotate(-18deg);
    transform-origin: 8% 100%;
    border: 1px solid rgba(238, 225, 200, .7);
    background: repeating-linear-gradient(115deg, #eee1c8 0 32px, #1d1a16 32px 64px);
    box-shadow: inset 0 0 0 5px #1d1a16;
    transition: transform .42s cubic-bezier(.2, .8, .25, 1);
  }

  &__slate {
    margin-top: -1px;
    padding: 24px 24px 28px;
    border: 1px solid rgba(238, 225, 200, .7);
    border-top: 9px solid #eee1c8;
    background: linear-gradient(145deg, #29241e, #1d1a16);
    box-shadow: inset 0 0 32px rgba(0, 0, 0, .28);
  }

  &__name {
    color: rgba(238, 225, 200, .88);
    font: 12px/1.5 var(--font-mono);
    letter-spacing: .32em;
    text-align: center;
  }

  &__scenes {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin-top: 24px;
    padding: 18px 0;
    border-block: 1px solid rgba(238, 225, 200, .35);
    font-family: var(--font-mono);
    text-align: center;

    p + p {
      border-left: 1px solid rgba(238, 225, 200, .35);
    }

    span,
    strong {
      display: block;
    }

    span {
      color: rgba(238, 225, 200, .72);
      font-size: 12px;
      letter-spacing: .2em;
    }

    strong {
      margin-top: 4px;
      font-size: 24px;
      font-weight: 400;
      letter-spacing: .15em;
    }
  }

  &__details {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px 24px;
    margin-top: 22px;
    font: 12px/1.6 var(--font-mono);
    letter-spacing: .16em;

    p {
      display: grid;
      gap: 4px;
    }

    span {
      color: rgba(238, 225, 200, .72);
    }

    strong {
      font-weight: 400;
      white-space: nowrap;
    }
  }

  &__progress {
    height: 3px;
    margin-top: 24px;
    overflow: hidden;
    background: rgba(238, 225, 200, .18);

    span {
      display: block;
      height: 100%;
      background: #eee1c8;
      transition: width 80ms linear;
    }
  }

  &__status {
    min-height: 20px;
    margin-top: 12px;
    color: #eee1c8;
    font: 700 12px/1.5 var(--font-mono);
    letter-spacing: .2em;
    text-align: center;
  }
}

.clapper-intro--clapped {
  .clapper-board__arm {
    transform: rotate(0);
  }

  .clapper-board__impact {
    animation: clapper-impact .18s ease-out;
  }
}

.clapper-board__name,
.clapper-board__scenes p,
.clapper-board__details p {
  clip-path: inset(0 100% 0 0);
  animation: clapper-type .65s steps(22, end) forwards;
}

.clapper-board__scenes p:nth-child(2) { animation-delay: .15s; }
.clapper-board__scenes p:nth-child(3) { animation-delay: .3s; }
.clapper-board__details p:nth-child(1) { animation-delay: .45s; }
.clapper-board__details p:nth-child(2) { animation-delay: .6s; }
.clapper-board__details p:nth-child(3) { animation-delay: .75s; }
.clapper-board__details p:nth-child(4) { animation-delay: .9s; }

@keyframes clapper-arrive {
  from { opacity: 0; transform: translateY(28px) rotate(-3deg) scale(.96); }
  to { opacity: 1; transform: translateY(0) rotate(-1deg) scale(1); }
}

@keyframes clapper-type {
  to { clip-path: inset(0); }
}

@keyframes clapper-impact {
  25% { transform: translate(-2px, 2px); }
  65% { transform: translate(2px, -1px); }
}

@keyframes clapper-flicker {
  0%, 100% { opacity: 1; }
  47% { opacity: .97; }
  49% { opacity: .92; }
  51% { opacity: .99; }
}

@media (max-width: 480px) {
  .clapper-board {
    width: min(88vw, 512px);
  }

  .clapper-board__slate {
    padding: 20px 16px 24px;
  }

  .clapper-board__name {
    font-size: 11px;
    letter-spacing: .24em;
  }

  .clapper-board__scenes {
    margin-top: 20px;
    padding-block: 16px;
  }

  .clapper-board__details {
    gap: 14px 12px;
    font-size: 10px;
    letter-spacing: .1em;
  }

  .clapper-board__details strong {
    font-size: 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .clapper-intro__vignette,
  .clapper-board,
  .clapper-board__name,
  .clapper-board__scenes p,
  .clapper-board__details p {
    animation: none;
    clip-path: none;
  }

  .clapper-board__arm,
  .clapper-board__progress span {
    transition: none;
  }
}
</style>

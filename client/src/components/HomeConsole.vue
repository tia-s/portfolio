<template>
  <div ref="consoleRoot" class="home-console">
    <div class="home-console__case">
      <div class="home-console__topline">
        <span>{{ isFrench ? 'POSEZ-MOI UNE QUESTION' : 'ASK ME ANYTHING' }}</span>
        <span class="home-console__status">
          <span :class="{ 'home-console__light--on': on }" />
          {{ on ? (isFrench ? 'EN LIGNE' : 'LIVE') : (isFrench ? 'RÉGLAGE' : 'TUNING') }}
        </span>
      </div>

      <div class="home-console__screen">
        <div class="home-console__scale">
          <span class="home-console__needle" :style="{ left: needle }" />
        </div>
        <div class="home-console__labels">
          <span>WORK</span><span>RESEARCH</span><span>STACK</span><span>MUSIC</span><span>HELLO</span>
        </div>
        <div class="home-console__display">
          <p v-if="mode === 'ask'" class="home-console__output">
            {{ screen }}<span class="home-console__cursor" />
          </p>
          <form v-else class="home-console__message" @submit.prevent="send">
            <p>New message to {{ email }}</p>
            <div class="home-console__fields">
              <input v-model="message.name" required placeholder="Your name" aria-label="Your name">
              <input v-model="message.from" required type="email" placeholder="Your email" aria-label="Your email">
            </div>
            <textarea v-model="message.text" required rows="3" placeholder="What's on your mind?" aria-label="Message" />
            <div class="home-console__message-actions">
              <button type="button" @click="mode = 'ask'">← Back</button>
              <button type="submit">Send →</button>
            </div>
          </form>
        </div>
      </div>

      <form class="home-console__ask" @submit.prevent="submitQuery">
        <span aria-hidden="true">⌕</span>
        <input v-model="query" placeholder="Ask a question, e.g. python" aria-label="Ask a question">
        <button type="submit">Ask ↵</button>
      </form>

      <div class="home-console__keys">
        <button v-for="key in keys" :key="key.query" type="button" @click="ask(key.query)">
          {{ isFrench ? key.fr : key.label }}
        </button>
        <button class="home-console__message-key" type="button" @click="openMessage">
          {{ isFrench ? 'Écrire un message' : 'Send a message' }}
        </button>
      </div>
    </div>

    <div v-if="tape.length" class="home-console__tape">
      <span v-for="(item, index) in tape" :key="`${index}-${item}`" :class="{ 'home-console__tape--old': index > 0 }">
        {{ item.replace(/^>\s*/, '') }}
      </span>
    </div>
    <p class="home-console__disclaimer">
      Answers come from my CV, so it may not get everything exactly right.
    </p>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { playUiNote } from '../composables/useGramophone'
import { useLanguage } from '../composables/useLanguage'

const email = 'tiakristensalmon@gmail.com'
const greeting = "Hi, I'm Tianna. Tap a question below or type your own."
const keys = [
  { label: 'What does she build?', fr: 'Que construit-elle ?', query: 'projects' },
  { label: 'Her research', fr: 'Ses recherches', query: 'press' },
  { label: 'Tech stack', fr: 'Technologies', query: 'skills' },
  { label: 'Music?', fr: 'Musique ?', query: 'music' },
]

const router = useRouter()
const { isFrench } = useLanguage()
const consoleRoot = ref<HTMLElement | null>(null)
const screen = ref('')
const query = ref('')
const tape = ref<string[]>([])
const on = ref(false)
const busy = ref(false)
const mode = ref<'ask' | 'message'>('ask')
const message = reactive({ name: '', from: '', text: '' })
const needle = ref('12%')
let observer: IntersectionObserver | null = null
let generation = 0

async function typeText(text: string) {
  const currentGeneration = ++generation
  busy.value = true
  screen.value = ''
  for (let index = 1; index <= text.length; index++) {
    if (generation !== currentGeneration) return
    screen.value = text.slice(0, index)
    if (index % 3 === 0) playUiNote(880, .04)
    await new Promise(resolve => window.setTimeout(resolve, 14))
  }
  busy.value = false
}

function answer(input: string): { text: string; path?: string } {
  const value = input.trim().toLowerCase()
  if (value === 'help') {
    return { text: 'COMMANDS: whoami · projects · press · record · contact · skills · clear\nOR TYPE ANY WORD TO SEARCH (try: python, node, music)' }
  }
  if (value === 'whoami') {
    return { text: 'TIANNA-LEE SALMON. Software Engineer with 3+ years building modular, resilient systems in Java, TypeScript/Node.js, and Python for correctness-critical environments.' }
  }
  if (value === 'projects' || value === 'features') {
    return { text: '» Caribbean Voices — an ASR model\n» The Allocator — Campus Connect\nROLLING THE FEATURES REEL…', path: '/features' }
  }
  if (value === 'press') {
    return { text: 'HEADLINE: Issue Prioritization in Agile Development through the Lens of Constraint Solving\nOPENING THE ARCHIVE…', path: '/press' }
  }
  if (value === 'record') {
    return { text: 'Reel IV: Software Engineer @ EY (July 2026 — Present)\nReel III: Software Engineer @ Digicel (Symptai) (Oct 2023 — July 2026)\nM.Sc., University of New Brunswick\nB.Sc., University of the West Indies\nCERTS: CPSA-F, CAFCA', path: '/record' }
  }
  if (value === 'contact') {
    return { text: `WIRE ${email.toUpperCase()} OR PRESS "SEND A MESSAGE".`, path: '/telegram' }
  }
  if (value === 'skills' || value.includes('stack') || value.includes('tech')) {
    return { text: 'LANGUAGES: Python, Java, TypeScript, JavaScript\nFRAMEWORKS & TOOLS: Node.js, Django, Celery, RabbitMQ, Lark, pytest, Jest, Vitest, Git, REST APIs, AWS Lambda' }
  }
  if (value.includes('where') || value.includes('from')) {
    return { text: 'BASED IN TORONTO. ROOTS IN JAMAICA. B.SC. AT UWI, M.SC. AT UNB.' }
  }
  if (value.includes('music')) {
    return { text: 'A MUSIC LOVER. SEE "POLYPHONIC": A transcription and synthesis pipeline that generates arpeggios and modal runs, emitting annotated MusicXML.\nPUT ON THE RECORD, BOTTOM RIGHT.' }
  }
  if (['python', 'java', 'typescript', 'javascript', 'node', 'django', 'celery', 'rabbitmq', 'lark', 'pytest', 'jest', 'vitest', 'git', 'aws'].some(word => value.includes(word))) {
    return { text: 'SKILLS: Python, Java, TypeScript, JavaScript, Node.js, Django, Celery, RabbitMQ, Lark, pytest, Jest, Vitest, Git, REST APIs, AWS Lambda' }
  }
  return { text: 'NO WIRE FOUND FOR THAT. TRY ONE OF THE KEYS BELOW, OR TYPE help.' }
}

async function ask(input: string) {
  const trimmed = input.trim()
  if (!trimmed || busy.value) return
  mode.value = 'ask'
  if (trimmed.toLowerCase() === 'clear') {
    generation++
    busy.value = false
    tape.value = []
    screen.value = ''
    return
  }
  tape.value = [`> ${trimmed}`, ...tape.value].slice(0, 6)
  needle.value = `${12 + (tape.value.length * 17) % 76}%`
  const response = answer(trimmed)
  await typeText(response.text)
  if (response.path) {
    const destination = isFrench.value ? `/fr${response.path}` : response.path
    window.setTimeout(() => {
      void router.push(destination)
    }, 1600)
  }
}

function submitQuery() {
  const value = query.value
  query.value = ''
  void ask(value)
}

function openMessage() {
  mode.value = 'message'
  if (!on.value) on.value = true
}

function send() {
  const body = `${message.text}\n\n— ${message.name} (${message.from})`
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Hello from ${message.name}`)}&body=${encodeURIComponent(body)}`
}

onMounted(() => {
  const root = consoleRoot.value
  if (!root) return
  if (typeof IntersectionObserver === 'undefined') {
    on.value = true
    void typeText(greeting)
    return
  }
  observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    on.value = true
    observer?.disconnect()
    window.setTimeout(() => { void typeText(greeting) }, 700)
  }, { threshold: .4 })
  observer.observe(root)
})

onUnmounted(() => {
  observer?.disconnect()
  generation++
})
</script>

<style lang="scss" scoped>
.home-console {
  width: min(100%, 768px);
  margin: 0 auto;

  &__case {
    padding: 20px;
    border: 1px solid rgba(202, 180, 138, .35);
    border-radius: 24px;
    background: linear-gradient(160deg, #29241e, #1d1a16);
    box-shadow: inset 0 1px 0 rgba(255,255,255,.08), 0 30px 60px -20px rgba(0,0,0,.8);
  }

  &__topline {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 0 4px 16px;
    color: rgba(238,225,200,.82);
    font: 12px/1.5 var(--font-mono);
    letter-spacing: .12em;
    text-transform: uppercase;
  }

  &__status {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__status > span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: rgba(238,225,200,.2);
    transition: background .2s, box-shadow .2s;
  }

  &__status > .home-console__light--on {
    background: var(--color-accent);
    box-shadow: 0 0 10px var(--color-accent);
  }

  &__screen {
    overflow: hidden;
    border-radius: 16px;
    background: radial-gradient(ellipse at 50% 0, rgba(145,123,88,.25), #171510);
    box-shadow: inset 0 0 30px rgba(0,0,0,.8), inset 0 0 0 1px rgba(202,180,138,.25);
  }

  &__scale {
    position: relative;
    height: 24px;
    margin: 20px 24px 0;
    background:
      repeating-linear-gradient(90deg, rgba(238,225,200,.55) 0 1px, transparent 1px 12px),
      repeating-linear-gradient(90deg, rgba(238,225,200,.9) 0 1px, transparent 1px 60px);
    background-repeat: no-repeat;
    background-position: bottom;
    background-size: 100% 6px, 100% 12px;
  }

  &__needle {
    position: absolute;
    bottom: 0;
    width: 2px;
    height: 32px;
    border-radius: 2px;
    background: var(--color-accent);
    box-shadow: 0 0 8px var(--color-accent);
    transition: left .5s ease;
  }

  &__labels {
    display: flex;
    justify-content: space-between;
    padding: 6px 24px 0;
    color: rgba(238,225,200,.8);
    font: 12px/1.5 var(--font-mono);
    letter-spacing: .06em;
  }

  &__display {
    min-height: 184px;
    padding: 24px 24px 28px;
  }

  &__output {
    min-height: 128px;
    margin: 0;
    color: #eee1c8;
    font: 18px/1.6 var(--font-serif);
    white-space: pre-line;
  }

  &__cursor {
    display: inline-block;
    width: .55em;
    height: 1.05em;
    margin-left: 2px;
    vertical-align: -.15em;
    background: var(--color-accent);
    animation: console-blink 1s steps(1) infinite;
  }

  &__ask {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 20px;
    padding: 12px 20px;
    border: 1px solid rgba(238,225,200,.2);
    border-radius: 999px;
    color: var(--color-accent);
    font: 15px/1.5 var(--font-serif);
    transition: border-color .2s;

    &:focus-within { border-color: var(--color-accent); }

    input {
      min-width: 0;
      flex: 1;
      border: 0;
      outline: 0;
      background: transparent;
      color: #eee1c8;
      font: 15px/1.5 var(--font-serif);

      &::placeholder { color: rgba(238,225,200,.72); }
    }

    button {
      min-height: 44px;
      border: 0;
      background: transparent;
      color: rgba(238,225,200,.9);
      cursor: pointer;
      font: 12px/1.5 var(--font-mono);
      letter-spacing: .06em;

      &:hover { color: var(--color-accent); }
    }
  }

  &__keys {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
    margin-top: 20px;

    button {
      min-height: 44px;
      padding: 8px 16px;
      border: 1px solid rgba(202,180,138,.35);
      border-radius: 999px;
      background: transparent;
      color: #eee1c8;
      cursor: pointer;
      font: 13px/1.4 var(--font-serif);
      transition: background .2s, border-color .2s;

      &:hover {
        border-color: #c9a767;
        background: rgba(201,167,103,.15);
      }
    }

    .home-console__message-key {
      border-color: var(--color-accent);
      color: var(--color-accent);
    }
  }

  &__message {
    color: rgba(238,225,200,.9);
    font: 12px/1.5 var(--font-mono);
    text-transform: uppercase;
    letter-spacing: .14em;

    > p { margin: 0 0 12px; }

    input,
    textarea {
      width: 100%;
      border: 0;
      border-bottom: 1px solid rgba(238,225,200,.25);
      background: transparent;
      color: #eee1c8;
      outline: 0;
      font: 16px/1.5 var(--font-serif);
      letter-spacing: normal;
      text-transform: none;

      &:focus { border-color: var(--color-accent); }
      &::placeholder { color: rgba(238,225,200,.72); }
    }

    textarea { resize: vertical; }
  }

  &__fields {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
    margin-bottom: 12px;
  }

  &__message-actions {
    display: flex;
    justify-content: space-between;
    margin-top: 12px;

    button {
      min-height: 44px;
      border: 0;
      background: transparent;
      color: rgba(238,225,200,.9);
      cursor: pointer;
      font: 12px/1.5 var(--font-mono);
      letter-spacing: .08em;

      &:last-child {
        padding: 8px 20px;
        border-radius: 999px;
        background: var(--color-accent);
        color: var(--color-bg);
      }
    }
  }

  &__tape {
    display: flex;
    max-width: 640px;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px 16px;
    margin: 12px auto 0;
    color: var(--color-text-muted);
    font: 12px/1.5 var(--font-mono);
  }

  &__tape--old { opacity: .5; }

  &__disclaimer {
    margin: 16px 0 0;
    color: var(--color-text-muted);
    font: italic 14px/1.5 var(--font-serif);
    text-align: center;
  }
}

@keyframes console-blink { 50% { opacity: 0; } }

@media (max-width: 600px) {
  .home-console {
    &__case { padding: 14px; }
    &__topline { font-size: 12px; letter-spacing: .08em; }
    &__labels { padding-inline: 12px; font-size: 12px; }
    &__display { padding-inline: 16px; }
    &__fields { grid-template-columns: 1fr; }
  }
}

@media (prefers-reduced-motion: reduce) {
  .home-console__cursor { animation: none; }
}
</style>

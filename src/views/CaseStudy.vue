<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import ikea from '../data/ikea.js'
import figma from '../data/figma.js'
import StepBlocks from '../components/StepBlocks.vue'
import StickyNotes from '../components/StickyNotes.vue'
import ProcessStrip from '../components/ProcessStrip.vue'
import Shot from '../components/Shot.vue'

const props = defineProps({ slug: { type: String, required: true } })
const router = useRouter()

const studies = [ikea, figma]
const study = computed(function findStudy() {
  return studies.find(function match(s) {
    return s.slug === props.slug
  })
})
const next = computed(function nextStudy() {
  const index = studies.indexOf(study.value)
  return studies[(index + 1) % studies.length]
})

const activeId = ref('')
let ticking = false

// The active step is the last one whose top has passed 40% of the screen
function updateActive() {
  ticking = false
  const line = window.innerHeight * 0.4
  let current = ''
  for (const section of document.querySelectorAll('.step')) {
    if (section.getBoundingClientRect().top <= line) current = section.id
  }
  activeId.value = current
}

function onScroll() {
  if (!ticking) {
    ticking = true
    window.requestAnimationFrame(updateActive)
  }
}

function trackSteps() {
  window.addEventListener('scroll', onScroll, { passive: true })
  updateActive()
}

function jumpTo(id) {
  const target = document.getElementById(id)
  if (!target) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  target.focus({ preventScroll: true })
}

onMounted(async function setup() {
  if (!study.value) {
    router.replace('/')
    return
  }
  await nextTick()
  trackSteps()
})

onBeforeUnmount(function teardown() {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <article v-if="study" class="case">
    <header class="wrap case-head">
      <RouterLink to="/" class="back-link">All projects</RouterLink>
      <h1 class="case-title">{{ study.title }}</h1>
      <p v-if="study.tagline" class="case-tagline">{{ study.tagline }}</p>
    </header>

    <div class="wrap">
      <Shot :src="study.cover" :alt="study.coverAlt" class="case-cover" crop />
    </div>

    <section class="wrap intro" aria-labelledby="goal-heading">
      <div class="intro-main">
        <h2 id="goal-heading" class="intro-heading">The goal</h2>
        <p v-for="(para, i) in study.goal" :key="i" class="intro-text">{{ para }}</p>
        <template v-if="study.userGoals.length">
          <h3 class="intro-subheading">User Goals</h3>
          <p v-if="study.userGoalsIntro" class="intro-text">{{ study.userGoalsIntro }}</p>
        </template>
        <ol v-if="study.userGoals.length" class="user-goals">
          <li v-for="g in study.userGoals" :key="g" class="user-goal">{{ g }}</li>
        </ol>
      </div>
      <div class="intro-side">
        <h2 class="side-heading">My part</h2>
        <p class="side-text">{{ study.role }}</p>
        <h2 class="side-heading">Methods</h2>
        <ul class="method-list">
          <li v-for="m in study.methods" :key="m" class="method">{{ m }}</li>
        </ul>
      </div>
    </section>

    <div class="wrap">
      <ProcessStrip :steps="study.steps" @jump="jumpTo" />
    </div>

    <div class="wrap case-body">
      <nav class="rail" aria-label="Steps in this project">
        <p class="rail-title">The process</p>
        <ol class="rail-list">
          <li v-for="(s, i) in study.steps" :key="s.id" class="rail-item">
            <button
              type="button"
              class="rail-link"
              :class="{ 'rail-link-on': activeId === s.id }"
              :aria-current="activeId === s.id ? 'step' : null"
              @click="jumpTo(s.id)"
            >
              <span class="rail-num">{{ i + 1 }}</span>
              <span class="rail-name">{{ s.title }}</span>
            </button>
          </li>
          <li class="rail-item">
            <button type="button" class="rail-link" @click="jumpTo('reflection')">
              <span class="rail-num"></span>
              <span class="rail-name">Looking back</span>
            </button>
          </li>
        </ol>
      </nav>

      <div class="steps">
        <section v-for="(s, i) in study.steps" :id="s.id" :key="s.id" class="step" tabindex="-1">
          <div class="step-head">
            <p class="step-num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</p>
            <div>
              <p class="step-method">{{ s.method }}</p>
              <h2 class="step-title">{{ s.title }}</h2>
            </div>
          </div>
          <StepBlocks :blocks="s.blocks" />
          <p v-if="s.bridge" class="step-bridge">{{ s.bridge }}</p>
        </section>
      </div>
    </div>

    <div id="reflection" class="wrap" tabindex="-1">
      <StickyNotes :notes="study.reflection" />
    </div>

    <div class="wrap">
      <RouterLink :to="'/work/' + next.slug" class="next">
        <span class="next-label">Next project</span>
        <span class="next-title">{{ next.title }}</span>
        <span v-if="next.tagline" class="next-tagline">{{ next.tagline }}</span>
      </RouterLink>
    </div>
  </article>
</template>

<style scoped>
.case-head {
  padding-top: 56px;
  padding-bottom: 36px;
}

.back-link {
  display: inline-block;
  color: var(--slate);
  font-weight: 700;
  margin-bottom: 28px;
  text-underline-offset: 4px;
}

.case-title {
  font-size: clamp(3rem, 10vw, 7rem);
  letter-spacing: -0.045em;
  line-height: 0.95;
}

.case-tagline {
  font-size: clamp(1.2rem, 2.4vw, 1.6rem);
  color: var(--slate);
  margin: 18px 0 0;
  max-width: 36ch;
  line-height: 1.35;
}

.case-cover :deep(.shot-button) {
  border-radius: 14px;
}

.case-cover {
  margin-top: 0;
}

/* Goal + role */
.intro {
  display: grid;
  gap: 40px;
  padding-top: 40px;
  padding-bottom: 40px;
}

.intro-heading {
  font-size: 2rem;
  margin-bottom: 14px;
}

.intro-subheading {
  font-size: 1.4rem;
  margin: 28px 0 10px;
}

.intro-text {
  font-size: 1.2rem;
  max-width: 58ch;
}

.user-goals {
  margin: 20px 0 0;
  padding: 0;
  list-style: none;
  counter-reset: goal;
  display: grid;
  gap: 10px;
}

.user-goal {
  counter-increment: goal;
  display: flex;
  align-items: baseline;
  gap: 14px;
  font-size: 1.1rem;
}

.user-goal::before {
  content: counter(goal);
  font-family: var(--display);
  font-weight: 700;
  color: var(--white);
  background: var(--ink);
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 0.95rem;
}

.intro-side {
  padding: 24px;
  background: var(--mist);
  border-radius: var(--radius-md);
  align-self: start;
}

.side-heading {
  font-size: 1.1rem;
  margin-bottom: 6px;
}

.side-text {
  margin-bottom: 20px;
}

.method-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.method {
  font-size: 0.88rem;
  background: var(--white);
  padding: 4px 10px;
  border-radius: 999px;
}

/* Body with sticky rail */
.case-body {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
  padding-top: 24px;
}

.rail {
  display: none;
}

.rail-title {
  font-weight: 700;
  margin-bottom: 10px;
}

.rail-list {
  list-style: none;
  padding: 0;
  margin: 0;
  border-left: 2px solid var(--line);
}

.rail-link {
  font: inherit;
  display: flex;
  gap: 10px;
  width: 100%;
  text-align: left;
  background: none;
  border: 0;
  border-left: 2px solid transparent;
  margin-left: -2px;
  padding: 7px 12px;
  color: var(--slate);
  cursor: pointer;
  font-size: 0.94rem;
  line-height: 1.3;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.rail-link:hover {
  color: var(--ink);
}

.rail-link-on {
  color: var(--ink);
  font-weight: 700;
  border-left-color: var(--ink);
}

.rail-num {
  width: 1.2em;
  flex-shrink: 0;
}

.steps {
  min-width: 0;
}

.step {
  padding: 40px 0;
  border-top: 1px solid var(--line);
}

.step:first-child {
  border-top: 0;
  padding-top: 0;
}

.step:focus {
  outline: none;
}

.step-head {
  display: flex;
  gap: 18px;
  align-items: flex-start;
  margin-bottom: 20px;
}

.step-num {
  font-family: var(--display);
  font-weight: 800;
  font-size: 2.6rem;
  line-height: 0.9;
  color: var(--line);
  margin: 0;
  font-variant-numeric: tabular-nums;
}

.step-method {
  color: var(--slate);
  font-size: 0.95rem;
  margin: 0 0 4px;
}

.step-title {
  font-size: clamp(1.7rem, 3.4vw, 2.3rem);
}

.step-bridge {
  color: var(--slate);
  font-size: 0.95rem;
  max-width: var(--measure);
  margin: 28px 0 0;
}

/* Next project */
.next {
  display: block;
  margin-top: 72px;
  padding: 40px clamp(24px, 4vw, 48px);
  background: var(--ink);
  color: var(--white);
  border-radius: 14px;
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.next:hover {
  background: #24365c;
}

.next-label {
  display: block;
  color: var(--note-blue);
  font-weight: 700;
  margin-bottom: 6px;
}

.next-title {
  display: block;
  font-family: var(--display);
  font-weight: 700;
  font-size: clamp(2rem, 6vw, 3.6rem);
  letter-spacing: -0.03em;
  line-height: 1;
}

.next-tagline {
  display: block;
  margin-top: 10px;
  color: var(--mist);
}

@media (min-width: 900px) {
  .intro {
    grid-template-columns: 1fr 340px;
    gap: 64px;
    padding-top: 64px;
  }

  .case-body {
    grid-template-columns: 220px 1fr;
    gap: 64px;
  }

  .rail {
    display: block;
    position: sticky;
    top: 100px;
    align-self: start;
  }
}
</style>

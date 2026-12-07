<script setup>
import Shot from './Shot.vue'
import HeuristicExplorer from './HeuristicExplorer.vue'
import ForresterTable from './ForresterTable.vue'
import SlideCarousel from './SlideCarousel.vue'

defineProps({ blocks: { type: Array, required: true } })
</script>

<template>
  <template v-for="(b, i) in blocks" :key="i">
    <p v-if="b.type === 'p'" class="body-text">{{ b.text }}</p>

    <Shot v-else-if="b.type === 'image'" :src="b.src" :alt="b.alt" :caption="b.caption" :narrow="b.narrow" />

    <div v-else-if="b.type === 'pair'" class="pair">
      <div class="pair-grid">
        <Shot v-for="item in b.items" :key="item.src" :src="item.src" :alt="item.alt" :label="item.label" />
      </div>
      <p v-if="b.caption" class="pair-caption">{{ b.caption }}</p>
    </div>

    <SlideCarousel v-else-if="b.type === 'slides'" :items="b.items" :caption="b.caption" />

    <div v-else-if="b.type === 'copy'" class="copy">
      <p class="copy-label">{{ b.label }}</p>
      <ul class="copy-list">
        <li v-for="c in b.items" :key="c.situation" class="copy-item">
          <p class="copy-situation">{{ c.situation }}</p>
          <p class="copy-text">{{ c.text }}</p>
        </li>
      </ul>
    </div>

    <HeuristicExplorer v-else-if="b.type === 'heuristics'" />

    <ForresterTable v-else-if="b.type === 'forrester'" />

    <ol v-else-if="b.type === 'findings'" class="findings">
      <li v-for="f in b.items" :key="f.title" class="finding">
        <p class="finding-stat">{{ f.stat }}</p>
        <div class="finding-body">
          <h3 class="finding-title">{{ f.title }}</h3>
          <p class="finding-text">{{ f.body }}</p>
          <blockquote v-if="f.quote" class="finding-quote">"{{ f.quote }}"</blockquote>
        </div>
      </li>
    </ol>

    <div v-else-if="b.type === 'compare'" class="compare">
      <div class="compare-card compare-before">
        <p class="compare-label">{{ b.beforeLabel }}</p>
        <p class="compare-text">{{ b.before }}</p>
      </div>
      <div class="compare-card compare-after">
        <p class="compare-label">{{ b.afterLabel }}</p>
        <p class="compare-text">{{ b.after }}</p>
      </div>
    </div>

    <ul v-else-if="b.type === 'stats'" class="stats">
      <li v-for="st in b.items" :key="st.label" class="stat">
        <p class="stat-value">{{ st.value }}</p>
        <p class="stat-label">{{ st.label }}</p>
      </li>
    </ul>

    <ul v-else-if="b.type === 'sensors'" class="sensors">
      <li v-for="s in b.items" :key="s.name" class="sensor">
        <svg class="sensor-icon" viewBox="0 0 48 48" aria-hidden="true">
          <path v-if="s.icon === 'eye'" d="M4 24c5-9 12-14 20-14s15 5 20 14c-5 9-12 14-20 14S9 33 4 24z" />
          <circle v-if="s.icon === 'eye'" cx="24" cy="24" r="6" />
          <path v-if="s.icon === 'pulse'" d="M4 26h9l4-10 7 20 5-14 3 4h12" />
          <circle v-if="s.icon === 'face'" cx="24" cy="24" r="18" />
          <path v-if="s.icon === 'face'" d="M16 31c4-3 12-3 16 0M17 19h3M28 19h3" />
        </svg>
        <h3 class="sensor-name">{{ s.name }}</h3>
        <p class="sensor-what">{{ s.what }}</p>
        <p class="sensor-use">{{ s.use }}</p>
      </li>
    </ul>

    <div v-else-if="b.type === 'codeExample'" class="code-example">
      <p class="code-kind">{{ b.label }}</p>
      <p class="code-quote">"{{ b.quote }}"</p>
      <div class="code-tags">
        <div class="code-tag">
          <p class="code-kind">Descriptive code</p>
          <p class="code-name">{{ b.descriptive }}</p>
          <p class="code-why">What they did</p>
        </div>
        <div class="code-tag code-tag-deep">
          <p class="code-kind">Interpretive code</p>
          <p class="code-name">{{ b.interpretive }}</p>
          <p class="code-why">Why they did it</p>
        </div>
      </div>
    </div>

    <ol v-else-if="b.type === 'recs'" class="recs">
      <li v-for="r in b.items" :key="r.title" class="rec">
        <h3 class="rec-title">{{ r.title }}</h3>
        <p v-if="r.body" class="rec-text">{{ r.body }}</p>
        <p v-if="r.ties" class="rec-ties">{{ r.ties }}</p>
      </li>
    </ol>

    <ul v-else-if="b.type === 'codes'" class="codes">
      <li v-for="c in b.items" :key="c" class="code">{{ c }}</li>
    </ul>

    <ol v-else-if="b.type === 'themes'" class="themes">
      <li v-for="(t, n) in b.items" :key="t.title" class="theme">
        <p class="theme-num">Theme {{ n + 1 }}</p>
        <h3 class="theme-title">{{ t.title }}</h3>
        <p class="theme-text">{{ t.body }}</p>
        <blockquote class="theme-quote">
          <p class="theme-quote-text">"{{ t.quote }}"</p>
          <footer class="theme-who">{{ t.who }}</footer>
        </blockquote>
      </li>
    </ol>
  </template>
</template>

<style scoped>
.body-text {
  max-width: var(--measure);
}

.pair {
  margin: 28px 0;
}

.pair-grid {
  display: grid;
  gap: 20px;
}

.pair-grid :deep(.shot) {
  margin: 0;
}

.pair-caption {
  font-size: 0.92rem;
  color: var(--slate);
  margin-top: 10px;
}

/* Findings */
.findings {
  list-style: none;
  padding: 0;
  margin: 32px 0;
  border-top: 2px solid var(--ink);
}

.finding {
  display: grid;
  grid-template-columns: 1fr;
  gap: 4px 28px;
  padding: 24px 0;
  border-bottom: 1px solid var(--line);
}

.finding-stat {
  font-family: var(--display);
  font-weight: 800;
  font-size: 2.4rem;
  line-height: 1;
  color: var(--slate);
  margin: 0 0 8px;
}

.finding-title {
  font-size: 1.35rem;
  margin-bottom: 8px;
}

.finding-text {
  max-width: 58ch;
}

.finding-quote {
  margin: 0;
  padding: 12px 16px;
  background: var(--note-yellow);
  border-radius: 2px;
  max-width: 52ch;
  font-style: italic;
  box-shadow: 0 8px 16px -12px rgba(27, 42, 74, 0.5);
}

/* Example copy */
.copy {
  margin: 24px 0;
  padding: 22px;
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
}

.copy-label {
  font-weight: 700;
  font-size: 0.88rem;
  color: var(--slate);
  margin-bottom: 4px;
}

.copy-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.copy-item {
  padding: 14px 0;
  border-bottom: 1px solid var(--mist);
}

.copy-item:last-child {
  border-bottom: 0;
  padding-bottom: 0;
}

.copy-situation {
  font-weight: 700;
  margin-bottom: 4px;
}

.copy-text {
  font-family: var(--display);
  font-size: 1.15rem;
  line-height: 1.35;
  margin: 0;
}

/* Recommendations */
.recs {
  list-style: none;
  padding: 0;
  margin: 24px 0;
  border-top: 2px solid var(--ink);
}

.rec {
  padding: 20px 0;
  border-bottom: 1px solid var(--line);
}

.rec-title {
  font-size: 1.35rem;
}

.rec-text {
  max-width: 58ch;
  margin: 8px 0 0;
}

.rec-ties {
  color: var(--slate);
  font-size: 0.92rem;
  margin: 6px 0 0;
}

/* Research questions */
.compare {
  display: grid;
  gap: 14px;
  margin: 28px 0;
}

.compare-card {
  padding: 18px 20px;
  border-radius: var(--radius-md);
}

.compare-before {
  background: var(--white);
  border: 1px dashed var(--slate);
  color: var(--slate);
}

.compare-after {
  background: var(--ink);
  color: var(--white);
}

.compare-label {
  font-weight: 700;
  font-size: 0.88rem;
  margin-bottom: 6px;
}

.compare-text {
  font-family: var(--display);
  font-size: 1.25rem;
  line-height: 1.3;
  margin: 0;
}

/* Codes as little sticky tags */
.codes {
  list-style: none;
  padding: 0;
  margin: 24px 0 32px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.code {
  background: var(--note-pink);
  padding: 10px 14px;
  font-size: 0.95rem;
  line-height: 1.3;
  max-width: 220px;
  border-radius: 2px;
  box-shadow: 0 6px 12px -8px rgba(27, 42, 74, 0.5);
}

.code:nth-child(3n + 2) {
  background: var(--note-orange);
}

/* Themes */
.themes {
  list-style: none;
  padding: 0;
  margin: 20px 0;
  display: grid;
  gap: 20px;
}

.theme {
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  padding: 24px;
}

.theme-num {
  color: var(--slate);
  font-weight: 700;
  font-size: 0.9rem;
  margin-bottom: 4px;
}

.theme-title {
  font-size: 1.45rem;
  margin-bottom: 8px;
}

.theme-quote {
  margin: 16px 0 0;
  padding-left: 16px;
  border-left: 3px solid var(--note-orange);
}

.theme-quote-text {
  font-style: italic;
  margin-bottom: 4px;
}

.theme-who {
  font-size: 0.88rem;
  color: var(--slate);
}

/* Session stats */
.stats {
  list-style: none;
  padding: 0;
  margin: 24px 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.stat {
  background: var(--ink);
  color: var(--white);
  border-radius: var(--radius-md);
  padding: 18px 16px;
}

.stat-value {
  font-family: var(--display);
  font-weight: 800;
  font-size: clamp(1.6rem, 4vw, 2.4rem);
  line-height: 1;
  margin-bottom: 8px;
}

.stat-label {
  margin: 0;
  color: var(--mist);
  font-size: 0.92rem;
  line-height: 1.35;
}

/* Biosensors */
.sensors {
  list-style: none;
  padding: 0;
  margin: 24px 0;
  display: grid;
  gap: 14px;
}

.sensor {
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  padding: 20px;
}

.sensor-icon {
  width: 40px;
  height: 40px;
  fill: none;
  stroke: var(--ink);
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  margin-bottom: 10px;
}

.sensor-name {
  font-size: 1.2rem;
  margin-bottom: 6px;
}

.sensor-what {
  font-weight: 700;
  margin-bottom: 6px;
}

.sensor-use {
  margin: 0;
  color: var(--slate);
}

/* Coding example */
.code-example {
  margin: 24px 0;
  padding: 22px;
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
}

.code-quote {
  font-family: var(--display);
  font-size: 1.35rem;
  line-height: 1.3;
  margin-bottom: 18px;
}

.code-tags {
  display: grid;
  gap: 12px;
}

.code-tag {
  background: var(--note-pink);
  padding: 14px 16px;
  border-radius: 2px;
  box-shadow: 0 8px 14px -10px rgba(27, 42, 74, 0.5);
}

.code-tag-deep {
  background: var(--note-orange);
}

.code-kind {
  font-size: 0.85rem;
  font-weight: 700;
  margin-bottom: 2px;
}

.code-name {
  font-family: var(--display);
  font-weight: 700;
  font-size: 1.15rem;
  margin-bottom: 2px;
}

.code-why {
  font-size: 0.88rem;
  margin: 0;
}

@media (min-width: 700px) {
  .sensors {
    grid-template-columns: repeat(3, 1fr);
  }

  .code-tags {
    grid-template-columns: 1fr 1fr;
  }

  .pair-grid {
    grid-template-columns: 1fr 1fr;
  }

  .finding {
    grid-template-columns: 170px 1fr;
  }

  .compare {
    grid-template-columns: 1fr 1fr;
  }
}
</style>

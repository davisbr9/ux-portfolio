<script setup>
import { computed, ref } from 'vue'
import { heuristics } from '../data/ikea.js'

const active = ref(0)
const current = computed(function currentHeuristic() {
  return heuristics[active.value]
})

function select(index) {
  active.value = index
}

// Arrow keys move between heuristics, like a tab list
function onKey(event) {
  const last = heuristics.length - 1
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
    event.preventDefault()
    active.value = Math.min(last, active.value + 1)
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
    event.preventDefault()
    active.value = Math.max(0, active.value - 1)
  }
}
</script>

<template>
  <div class="explorer">
    <div class="explorer-list" role="tablist" aria-label="Nielsen's 10 heuristics" @keydown="onKey">
      <button
        v-for="(h, i) in heuristics"
        :key="h.name"
        type="button"
        role="tab"
        class="explorer-tab"
        :class="{ 'explorer-tab-on': i === active }"
        :aria-selected="i === active"
        :tabindex="i === active ? 0 : -1"
        @click="select(i)"
      >
        <span class="tab-num">{{ i + 1 }}</span>
        <span class="tab-name">{{ h.name }}</span>
      </button>
    </div>

    <Transition name="swap" mode="out-in">
      <div :key="active" class="explorer-panel" role="tabpanel">
        <p class="panel-count">Heuristic {{ active + 1 }} of 10</p>
        <h3 class="panel-title">{{ current.name }}</h3>
        <p class="panel-goal">User goal: {{ current.goal }}</p>
        <div class="panel-cols">
          <div class="panel-col">
            <p class="panel-head">What I found</p>
            <p class="panel-text">{{ current.issue }}</p>
          </div>
          <div class="panel-col panel-col-fix">
            <p class="panel-head">How I'd fix it</p>
            <p class="panel-text">{{ current.fix }}</p>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.explorer {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  margin: 28px 0;
  padding: 16px;
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
}

.explorer-list {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
}

.explorer-tab {
  font: inherit;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  text-align: left;
  padding: 10px;
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  background: var(--paper);
  color: var(--ink);
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.explorer-tab:hover {
  background: var(--mist);
}

.explorer-tab-on,
.explorer-tab-on:hover {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--white);
}

.tab-num {
  font-family: var(--display);
  font-weight: 700;
  font-size: 1.1rem;
}

.tab-name {
  display: none;
  font-size: 0.88rem;
  line-height: 1.3;
}

.explorer-panel {
  padding: 8px 6px;
}

.panel-count {
  color: var(--slate);
  font-size: 0.9rem;
  margin-bottom: 4px;
}

.panel-title {
  font-size: 1.5rem;
  margin-bottom: 6px;
}

.panel-goal {
  display: inline-block;
  font-size: 0.85rem;
  font-weight: 700;
  background: var(--mist);
  padding: 3px 10px;
  border-radius: 999px;
  margin-bottom: 16px;
}

.panel-cols {
  display: grid;
  gap: 12px;
}

.panel-col {
  padding: 14px 16px;
  border-left: 3px solid var(--note-pink);
  background: var(--paper);
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
}

.panel-col-fix {
  border-left-color: var(--slate);
}

.panel-head {
  font-weight: 700;
  margin-bottom: 4px;
}

.panel-text {
  margin: 0;
}

.swap-enter-active,
.swap-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.swap-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.swap-leave-to {
  opacity: 0;
}

@media (min-width: 760px) {
  .explorer {
    grid-template-columns: 260px 1fr;
    gap: 24px;
    padding: 20px;
  }

  .explorer-list {
    grid-template-columns: 1fr;
    gap: 4px;
  }

  .explorer-tab {
    justify-content: flex-start;
    padding: 8px 10px;
  }

  .tab-num {
    width: 1.6em;
    flex-shrink: 0;
  }

  .tab-name {
    display: block;
  }

}
</style>

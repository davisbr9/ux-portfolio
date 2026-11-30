<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

defineProps({
  notes: { type: Array, required: true },
  heading: { type: String, default: 'Looking back' },
})

const board = ref(null)
const stuck = ref(false)
let observer = null

// The notes "stick" onto the board once, the first time it scrolls into view
onMounted(function watchBoard() {
  if (!('IntersectionObserver' in window)) {
    stuck.value = true
    return
  }
  observer = new IntersectionObserver(
    function onSeen(entries) {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          stuck.value = true
          observer.disconnect()
        }
      }
    },
    { threshold: 0.25 }
  )
  observer.observe(board.value)
})

onBeforeUnmount(function stopWatching() {
  if (observer) observer.disconnect()
})
</script>

<template>
  <section ref="board" class="board" :class="{ 'board-stuck': stuck }" aria-labelledby="reflection-heading">
    <h2 id="reflection-heading" class="board-heading">{{ heading }}</h2>
    <ul class="notes">
      <li v-for="(n, i) in notes" :key="n.label" class="note" :class="'note-' + (i % 4)" :style="{ '--i': i }">
        <p class="note-label">{{ n.label }}</p>
        <p class="note-text">{{ n.text }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.board {
  margin-top: 96px;
  padding: clamp(28px, 5vw, 56px);
  background: var(--white);
  border: 10px solid var(--mist);
  border-radius: var(--radius-md);
  box-shadow: inset 0 0 0 1px var(--line);
}

.board-heading {
  font-size: clamp(2rem, 5vw, 3rem);
  margin-bottom: 32px;
}

.notes {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
}

.note {
  position: relative;
  padding: 26px 22px 22px;
  min-height: 190px;
  border-radius: 2px;
  box-shadow: 0 18px 24px -18px rgba(27, 42, 74, 0.55), 0 2px 0 rgba(27, 42, 74, 0.06);
  transform: rotate(var(--tilt));
  opacity: 0;
  transition: opacity 0.35s ease, transform 0.45s cubic-bezier(0.2, 1.4, 0.4, 1);
  transition-delay: calc(var(--i) * 110ms);
}

.board:not(.board-stuck) .note {
  transform: rotate(var(--tilt)) translateY(-14px) scale(1.06);
}

.board-stuck .note {
  opacity: 1;
}

.note::before {
  content: '';
  position: absolute;
  top: -9px;
  left: 50%;
  width: 70px;
  height: 18px;
  transform: translateX(-50%) rotate(-2deg);
  background: rgba(227, 233, 239, 0.85);
  border-radius: 1px;
}

.note-0 {
  background: var(--note-pink);
  --tilt: -1.6deg;
}

.note-1 {
  background: var(--note-orange);
  --tilt: 1.2deg;
}

.note-2 {
  background: var(--note-yellow);
  --tilt: 0.8deg;
}

.note-3 {
  background: var(--note-blue);
  --tilt: -1deg;
}

.note-label {
  font-family: var(--display);
  font-weight: 700;
  font-size: 1.2rem;
  margin-bottom: 8px;
}

.note-text {
  margin: 0;
  line-height: 1.5;
}

@media (min-width: 640px) {
  .notes {
    grid-template-columns: 1fr 1fr;
  }
}

@media (min-width: 1000px) {
  .notes {
    grid-template-columns: repeat(4, 1fr);
    gap: 22px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .note,
  .board:not(.board-stuck) .note {
    opacity: 1;
    transform: rotate(var(--tilt));
  }
}
</style>

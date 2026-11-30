<script setup>
defineProps({ steps: { type: Array, required: true } })
const emit = defineEmits(['jump'])
</script>

<template>
  <nav class="strip" aria-label="Process overview">
    <ol class="strip-list">
      <li v-for="(s, i) in steps" :key="s.id" class="strip-item">
        <button type="button" class="strip-link" @click="emit('jump', s.id)">
          <span class="strip-num">{{ i + 1 }}</span>
          <span class="strip-name">{{ s.title }}</span>
        </button>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.strip {
  overflow-x: auto;
  padding: 8px 0 12px;
}

.strip-list {
  list-style: none;
  display: flex;
  margin: 0;
  padding: 0;
}

.strip-item {
  position: relative;
  flex: 1 0 104px;
}

/* The thin line joining one number to the next */
.strip-item:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 20px;
  left: 50%;
  width: 100%;
  height: 1px;
  background: var(--line);
}

.strip-link {
  font: inherit;
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 4px 6px;
  background: none;
  border: 0;
  color: var(--slate);
  font-size: 0.88rem;
  line-height: 1.3;
  text-align: center;
  cursor: pointer;
}

.strip-link:hover {
  color: var(--ink);
}

.strip-link:focus-visible {
  outline-offset: -3px;
}

.strip-num {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--display);
  font-weight: 700;
}

.strip-link:hover .strip-num {
  border-color: var(--ink);
}

@media (min-width: 900px) {
  .strip-item {
    flex-basis: 0;
    min-width: 0;
  }
}
</style>

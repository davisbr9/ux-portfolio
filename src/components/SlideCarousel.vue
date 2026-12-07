<script setup>
import { computed, ref } from 'vue'
import Shot from './Shot.vue'

// One slide at a time with previous and next buttons. Clicking a slide opens the lightbox.
const props = defineProps({
  items: { type: Array, required: true },
  caption: { type: String, default: '' },
})

const index = ref(0)
const current = computed(function currentSlide() {
  return props.items[index.value]
})

function go(step) {
  const n = props.items.length
  index.value = (index.value + step + n) % n
}

function onKey(event) {
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    go(1)
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    go(-1)
  }
}
</script>

<template>
  <div class="carousel" role="group" aria-roledescription="carousel" :aria-label="caption || 'Slides'" @keydown="onKey">
    <Shot :key="current.src" :src="current.src" :alt="current.alt" :caption="current.label" class="carousel-shot" />
    <div class="carousel-controls">
      <button type="button" class="carousel-btn" @click="go(-1)">Previous</button>
      <div class="carousel-dots">
        <button
          v-for="(item, i) in items"
          :key="item.src"
          type="button"
          class="carousel-dot"
          :class="{ 'carousel-dot-on': i === index }"
          :aria-label="'Show ' + item.label"
          :aria-current="i === index ? 'true' : null"
          @click="index = i"
        ></button>
      </div>
      <button type="button" class="carousel-btn" @click="go(1)">Next</button>
    </div>
    <p class="carousel-status" aria-live="polite">{{ index + 1 }} of {{ items.length }}: {{ current.label }}</p>
    <p v-if="caption" class="carousel-caption">{{ caption }}</p>
  </div>
</template>

<style scoped>
.carousel {
  margin: 28px 0;
}

.carousel-shot {
  margin: 0;
}

.carousel-shot :deep(.shot-caption) {
  font-weight: 700;
  color: var(--ink);
}

.carousel-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 14px;
}

.carousel-btn {
  font: inherit;
  font-weight: 700;
  font-size: 0.92rem;
  padding: 8px 16px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--white);
  color: var(--ink);
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.carousel-btn:hover {
  background: var(--mist);
}

.carousel-dots {
  display: flex;
  gap: 4px;
}

/* The visible dot is small, but the button around it is a comfortable tap size */
.carousel-dot {
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  display: grid;
  place-items: center;
}

.carousel-dot::before {
  content: '';
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1px solid var(--slate);
}

.carousel-dot-on::before {
  background: var(--ink);
  border-color: var(--ink);
}

.carousel-status {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.carousel-caption {
  font-size: 0.92rem;
  color: var(--slate);
  margin: 6px 0 0;
}
</style>

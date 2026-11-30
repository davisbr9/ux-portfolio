<script setup>
import { inject } from 'vue'
import { img } from '../img.js'
import sizes from '../data/image-sizes.json'

// A clickable image that opens in the lightbox
const props = defineProps({
  src: { type: String, required: true },
  alt: { type: String, required: true },
  caption: { type: String, default: '' },
  label: { type: String, default: '' },
  narrow: { type: Boolean, default: false },
  crop: { type: Boolean, default: false },
})

const openImage = inject('openImage')
// Real dimensions stop the page from jumping while images load
const size = sizes[props.src] || [1600, 900]

function open() {
  openImage({ src: props.src, alt: props.alt, caption: props.caption || props.label })
}
</script>

<template>
  <div class="shot" :class="{ 'shot-narrow': narrow, 'shot-crop': crop }">
    <p v-if="label" class="shot-label">{{ label }}</p>
    <button type="button" class="shot-button" @click="open">
      <img :src="img(src)" :alt="alt" class="shot-img" loading="lazy" :width="size[0]" :height="size[1]" />
      <span class="shot-zoom">View full size</span>
    </button>
    <p v-if="caption" class="shot-caption">{{ caption }}</p>
  </div>
</template>

<style scoped>
.shot {
  margin: 28px 0;
}

.shot-narrow {
  max-width: 460px;
}

.shot-label {
  font-weight: 700;
  font-size: 0.95rem;
  margin-bottom: 8px;
}

.shot-button {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--white);
  cursor: zoom-in;
  box-shadow: 0 1px 0 var(--line), 0 14px 32px -18px rgba(27, 42, 74, 0.35);
}

.shot-img {
  width: 100%;
  height: auto;
  transition: transform 0.4s ease;
}

.shot-zoom {
  position: absolute;
  right: 12px;
  bottom: 12px;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--white);
  background: var(--ink);
  padding: 5px 10px;
  border-radius: 999px;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.shot-button:hover .shot-img {
  transform: scale(1.015);
}

.shot-button:hover .shot-zoom,
.shot-button:focus-visible .shot-zoom {
  opacity: 1;
}

.shot-crop .shot-button {
  aspect-ratio: 16 / 9;
}

.shot-crop .shot-img {
  height: 100%;
  object-fit: cover;
  object-position: center 40%;
}

.shot-caption {
  font-size: 0.92rem;
  color: var(--slate);
  margin: 10px 0 0;
}
</style>

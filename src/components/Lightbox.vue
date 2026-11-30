<script setup>
import { ref, watch } from 'vue'
import { img } from '../img.js'

const props = defineProps({ image: { type: Object, default: null } })
const emit = defineEmits(['close'])
const dialog = ref(null)

watch(
  () => props.image,
  function syncDialog(value) {
    if (!dialog.value) return
    if (value && !dialog.value.open) {
      dialog.value.showModal()
    } else if (!value && dialog.value.open) {
      dialog.value.close()
    }
  }
)

function onBackdropClick(event) {
  if (event.target === dialog.value) emit('close')
}
</script>

<template>
  <dialog ref="dialog" class="lightbox" @close="emit('close')" @click="onBackdropClick">
    <div v-if="image" class="lightbox-inner">
      <button type="button" class="lightbox-close" @click="emit('close')">Close</button>
      <img :src="img(image.src)" :alt="image.alt" class="lightbox-img" />
      <p v-if="image.caption" class="lightbox-caption">{{ image.caption }}</p>
    </div>
  </dialog>
</template>

<style scoped>
.lightbox {
  border: 0;
  padding: 0;
  background: transparent;
  max-width: min(1400px, 94vw);
  max-height: 94vh;
}

.lightbox::backdrop {
  background: rgba(27, 42, 74, 0.88);
}

.lightbox-inner {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
}

.lightbox-img {
  max-height: 82vh;
  width: auto;
  border-radius: var(--radius-sm);
  background: var(--white);
}

.lightbox-caption {
  align-self: flex-start;
  color: var(--mist);
  margin: 0;
}

.lightbox-close {
  font: inherit;
  font-weight: 700;
  color: var(--ink);
  background: var(--white);
  border: 0;
  border-radius: 999px;
  padding: 8px 16px;
  cursor: pointer;
}
</style>

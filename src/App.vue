<script setup>
import { provide, ref } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import Lightbox from './components/Lightbox.vue'
import { img } from './img.js'

// One shared lightbox for every image on the site
const lightboxImage = ref(null)

function openImage(image) {
  lightboxImage.value = image
}

function closeImage() {
  lightboxImage.value = null
}

provide('openImage', openImage)
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <RouterLink to="/" class="brand">
        <img :src="img('logo.jpg')" alt="" class="brand-logo" width="40" height="40" />
        <span class="brand-name">Brendan Davis</span>
      </RouterLink>
      <nav class="site-nav" aria-label="Main">
        <RouterLink to="/work/ikea" class="nav-link">IKEA</RouterLink>
        <RouterLink to="/work/design-platforms" class="nav-link">Design Platforms</RouterLink>
        <RouterLink :to="{ path: '/', query: { s: 'about' } }" class="nav-link" active-class="" exact-active-class="">About</RouterLink>
      </nav>
    </div>
  </header>

  <main id="main">
    <RouterView v-slot="{ Component, route }">
      <Transition name="page" mode="out-in">
        <component :is="Component" :key="route.fullPath" />
      </Transition>
    </RouterView>
  </main>

  <footer class="site-footer">
    <div class="wrap footer-inner">
      <p class="footer-text">Brendan Davis, Miami University. Built for IMS 413, User Experience Research.</p>
      <RouterLink to="/" class="footer-link">Back to all work</RouterLink>
    </div>
  </footer>

  <Lightbox :image="lightboxImage" @close="closeImage" />
</template>

<style scoped>
.skip-link {
  position: absolute;
  left: 12px;
  top: -60px;
  background: var(--ink);
  color: var(--white);
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  z-index: 200;
}

.skip-link:focus {
  top: 12px;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(246, 247, 248, 0.86);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--line);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 68px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}

.brand-logo {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid var(--line);
}

.brand-name {
  font-family: var(--display);
  font-weight: 700;
  font-size: 1.05rem;
  letter-spacing: -0.01em;
}

.site-nav {
  display: flex;
  gap: 4px;
}

.nav-link {
  text-decoration: none;
  font-size: 0.95rem;
  color: var(--slate);
  padding: 8px 12px;
  border-radius: 999px;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.nav-link:hover {
  color: var(--ink);
  background: var(--mist);
}

.nav-link.router-link-active {
  color: var(--white);
  background: var(--ink);
}

.site-footer {
  margin-top: 120px;
  border-top: 1px solid var(--line);
  padding: 36px 0 48px;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  color: var(--slate);
  font-size: 0.95rem;
}

.footer-text {
  margin: 0;
}

.footer-link {
  color: var(--ink);
  font-weight: 700;
}

.page-enter-active,
.page-leave-active {
  transition: opacity 0.25s ease;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
}

@media (max-width: 640px) {
  .brand-name {
    display: none;
  }

  .nav-link {
    padding: 8px 10px;
    font-size: 0.9rem;
  }
}
</style>

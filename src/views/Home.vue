<script setup>
import { nextTick, onMounted, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import ikea from '../data/ikea.js'
import figma from '../data/figma.js'
import { img } from '../img.js'

const route = useRoute()
const projects = [ikea, figma]

// The header's About link sends ?s=about so it works from any page
async function scrollToSection() {
  if (route.query.s !== 'about') return
  await nextTick()
  const about = document.getElementById('about')
  if (about) about.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

onMounted(scrollToSection)
watch(function aboutQuery() {
  return route.query.s
}, scrollToSection)
</script>

<template>
  <div class="home">
    <section class="wrap hero">
      <img :src="img('logo.jpg')" alt="Brendan Davis logo" class="hero-logo" width="120" height="120" />
      <h1 class="hero-name">Brendan Davis</h1>
      <p class="hero-intro">
        I'm a finance major at Miami University who got into UX research this semester. I like figuring out why people
        get stuck on a website and what would make it easier. Here are two projects from IMS 413 that show how I work.
      </p>
    </section>

    <section class="wrap work" aria-labelledby="work-heading">
      <h2 id="work-heading" class="sr-only">Work</h2>
      <RouterLink v-for="p in projects" :key="p.slug" :to="'/work/' + p.slug" class="project">
        <div class="project-image">
          <img :src="img(p.cover)" :alt="p.coverAlt" class="project-img" />
        </div>
        <div class="project-text">
          <h3 class="project-title">{{ p.title }}</h3>
          <p class="project-tagline">{{ p.tagline }}</p>
          <p class="project-summary">{{ p.summary }}</p>
          <p class="project-methods">{{ p.methods.join(', ') }}</p>
          <span class="project-cta">Read the case study</span>
        </div>
      </RouterLink>
    </section>

    <section id="about" class="wrap about" aria-labelledby="about-heading">
      <h2 id="about-heading" class="about-heading">About me</h2>
      <div class="about-cols">
        <p class="about-text">
          I'm usually the one in a group who gets things started. I like breaking a big project into steps and getting
          everyone moving on it. Finance taught me to look at the numbers. UX research taught me to look at the people
          behind them.
        </p>
        <p class="about-text">
          The semester started with a Norman analysis of my air fryer, my kitchen sink, and Home Depot's homepage. That
          was the first time I noticed how much design decides whether something feels easy or annoying. Everything on
          this site came after that.
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  padding-top: clamp(56px, 10vw, 120px);
  padding-bottom: clamp(48px, 8vw, 96px);
}

.hero-logo {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  border: 1px solid var(--line);
  margin-bottom: 28px;
  animation: rise 0.7s ease both;
}

.hero-name {
  font-size: clamp(3.4rem, 13vw, 10rem);
  letter-spacing: -0.055em;
  line-height: 0.88;
  font-weight: 800;
  animation: rise 0.7s 0.08s ease both;
}

.hero-intro {
  font-size: clamp(1.15rem, 2.2vw, 1.45rem);
  line-height: 1.5;
  max-width: 44ch;
  margin-top: 32px;
  color: var(--ink);
  animation: rise 0.7s 0.2s ease both;
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Project rows */
.work {
  display: grid;
  gap: 32px;
}

.project {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  padding: 18px;
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: 16px;
  text-decoration: none;
  transition: border-color 0.2s ease, box-shadow 0.25s ease;
}

.project:hover {
  border-color: var(--slate);
  box-shadow: 0 24px 48px -32px rgba(27, 42, 74, 0.55);
}

.project-image {
  overflow: hidden;
  border-radius: 10px;
  aspect-ratio: 16 / 9;
  background: var(--mist);
}

.project-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 40%;
  transition: transform 0.6s ease;
}

.project:hover .project-img {
  transform: scale(1.03);
}

.project-text {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 4px 8px 8px;
}

.project-title {
  font-size: clamp(2.2rem, 5vw, 3.6rem);
  letter-spacing: -0.035em;
}

.project-tagline {
  font-weight: 700;
  margin: 10px 0 12px;
}

.project-summary {
  color: var(--ink);
  max-width: 48ch;
}

.project-methods {
  color: var(--slate);
  font-size: 0.92rem;
}

.project-cta {
  align-self: flex-start;
  margin-top: 6px;
  font-weight: 700;
  background: var(--ink);
  color: var(--white);
  padding: 10px 18px;
  border-radius: 999px;
  transition: background-color 0.2s ease;
}

.project:hover .project-cta {
  background: var(--slate);
}

/* About */
.about {
  padding-top: 112px;
}

.about-heading {
  font-size: clamp(2rem, 5vw, 3rem);
  margin-bottom: 24px;
}

.about-cols {
  display: grid;
  gap: 8px 48px;
}

.about-text {
  font-size: 1.15rem;
  max-width: 52ch;
}

@media (min-width: 860px) {
  .project {
    grid-template-columns: 1.25fr 1fr;
    gap: 40px;
    padding: 22px;
  }

  .about-cols {
    grid-template-columns: 1fr 1fr;
  }
}
</style>

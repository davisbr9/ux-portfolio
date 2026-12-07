<script setup>
import { RouterLink } from 'vue-router'
import ikea from '../data/ikea.js'
import figma from '../data/figma.js'
import { img } from '../img.js'

const projects = [ikea, figma]
</script>

<template>
  <div class="home">
    <section class="wrap hero">
      <div class="hero-top">
        <h1 class="hero-name">Brendan Davis</h1>
        <div class="hero-seal">
          <div class="hero-seal-face">
            <img :src="img('logo.jpg')" alt="Brendan Davis logo" class="hero-logo" width="200" height="200" />
          </div>
        </div>
      </div>
      <p class="hero-intro">
        Hi, my name is Brendan Davis. Welcome to my portfolio for IMS 413. Please click on either of the two links below
        to see some of the cool projects and assignments I worked on through the semester. Enjoy!
      </p>
      <p class="hero-guide">
        The portfolio is split into two parts. In the first half of the semester, my group conducted a usability study for a digital media redesign on IKEA's website. In
        the second half, I was part of the design platforms group, where we looked at how students use tools like Figma.
        Each project has a numbered timeline at the top. It's in the order I learned each method, so you can follow how
        the research built from one step to the next. A big part of this work was collaborating with my group in class,
        so I've tried to be clear about what I did myself and what we did together.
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
          <p v-if="p.tagline" class="project-tagline">{{ p.tagline }}</p>
          <p class="project-summary">{{ p.summary }}</p>
          <p class="project-methods">{{ p.methods.join(', ') }}</p>
          <span class="project-cta">Walk through the project</span>
        </div>
      </RouterLink>
    </section>
  </div>
</template>

<style scoped>
.hero {
  padding-top: clamp(56px, 10vw, 120px);
  padding-bottom: clamp(48px, 8vw, 96px);
}

.hero-top {
  display: flex;
  flex-direction: column-reverse;
  align-items: flex-start;
  gap: 28px;
}

.hero-seal {
  flex-shrink: 0;
  animation: rise 0.7s ease both;
}

.hero-seal-face {
  width: 88px;
  height: 88px;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid var(--line);
}

/* Trims the empty margin around the ring in the logo file */
.hero-logo {
  width: 100%;
  height: 100%;
  transform: scale(1.3);
  transform-origin: 50% 49.2%;
}

.hero-name {
  font-size: clamp(3.4rem, 13vw, 10rem);
  letter-spacing: -0.055em;
  line-height: 0.88;
  font-weight: 800;
  animation: rise 0.7s 0.08s ease both;
}

.hero-guide {
  font-size: 1.1rem;
  max-width: 60ch;
  margin-top: 20px;
  color: var(--slate);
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

@keyframes seal-spin {
  from {
    transform: rotate(-8deg);
  }
  to {
    transform: rotate(352deg);
  }
}

@media (min-width: 760px) {
  .hero-top {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 40px;
  }

  .hero-seal-face {
    width: clamp(180px, 16vw, 220px);
    height: clamp(180px, 16vw, 220px);
    transform: rotate(-8deg);
  }
}

@media (min-width: 760px) and (prefers-reduced-motion: no-preference) {
  .hero-seal-face:hover {
    animation: seal-spin 14s linear infinite;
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

@media (min-width: 860px) {
  .project {
    grid-template-columns: 1.25fr 1fr;
    gap: 40px;
    padding: 22px;
  }
}
</style>

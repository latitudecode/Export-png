<script setup>
import { ref, onMounted } from 'vue'
import { BADGE_DATA } from '../data/badges.js'
import { useBadgeCarousel } from '../composables/useBadgeCarousel.js'
import BadgeCard from './BadgeCard.vue'

const carouselEl = ref(null)
const { activeIndex, counterText, prev, next, init } = useBadgeCarousel()

onMounted(() => {
  init(carouselEl.value)
})
</script>

<template>
  <div ref="carouselEl" class="badge-carousel" id="badge-carousel">
    <div class="badge-carousel-stage">
      <div class="badge-grid" id="badge-grid">
        <div
          v-for="(badge, i) in BADGE_DATA"
          :key="badge.id"
          class="badge-wrap"
          :class="{ 'is-active': i === activeIndex }"
          :aria-hidden="i === activeIndex ? 'false' : 'true'"
        >
          <BadgeCard :badge="badge" />
        </div>
      </div>
    </div>
    <nav class="badge-carousel-nav" aria-label="Choose a badge">
      <button type="button" class="badge-nav-btn badge-nav-prev" aria-label="Previous badge" @click="prev">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <span class="badge-nav-counter">{{ counterText }}</span>
      <button type="button" class="badge-nav-btn badge-nav-next" aria-label="Next badge" @click="next">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
      </button>
    </nav>
  </div>
</template>

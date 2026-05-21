<script setup>
import { onMounted } from 'vue'
import BadgeCarousel from './components/BadgeCarousel.vue'
import TemplateCard from './components/TemplateCard.vue'

// Gold foil rim: default off (`body.no-gold-trim`). Set true to show.
const SHOW_GOLD_RIM = false
// Set true to show the bottom “CMS field map” template reference card again.
const SHOW_CMS_TEMPLATE_CARD = false

function setGoldTrim(on) {
  document.body.classList.toggle('no-gold-trim', !on)
}

onMounted(() => {
  setGoldTrim(SHOW_GOLD_RIM)
})
</script>

<template>
  <p class="showcase-eyebrow">Mohonk Mountain House</p>
  <h1 class="showcase-title">Tour Achievement Badges</h1>
  <!-- Restore CMS line on subtitle: …earn a collectible badge. Text and rewards are managed via CMS. -->
  <p class="showcase-subtitle">Complete a guided tour and earn a collectible badge.</p>
  <p class="showcase-hint">Drag or swipe to spin.</p>

  <BadgeCarousel />

  <div
    id="template-section"
    style="width:100vw;max-width:none;margin-left:calc(50% - 50vw);margin-top:56px;box-sizing:border-box;"
    :hidden="!SHOW_CMS_TEMPLATE_CARD"
  >
    <TemplateCard v-if="SHOW_CMS_TEMPLATE_CARD" />
  </div>

  <svg style="display:none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="noise-filter" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" result="noiseOut"/>
        <feColorMatrix type="saturate" values="0" in="noiseOut" result="greyNoise"/>
        <feBlend in="SourceGraphic" in2="greyNoise" mode="soft-light" result="blend"/>
        <feComposite in="blend" in2="SourceGraphic" operator="in"/>
      </filter>
    </defs>
  </svg>
</template>

<script setup>
import { computed } from 'vue'
import { ART_THEMES } from '../data/badges.js'
import { makeEmblem } from '../utils/emblem.js'

const props = defineProps({
  badge: { type: Object, required: true },
})

const theme = computed(() => ART_THEMES[props.badge.artTheme])
const spinClass = (typeof window !== 'undefined' && window.currentSpinVariant) || 'spin-v1'

const overlayStyle = computed(() => {
  const [c1, c2, c3] = theme.value.overlayColors
  return `background: linear-gradient(to bottom, ${c1} 0%, ${c2} 45%, ${c3} 100%);`
})

const imgArtStyle = computed(
  () => theme.value.imgArtStyle || 'object-fit:cover;object-position:center top;'
)

const emblemHtml = computed(() => makeEmblem(props.badge.emblemText, props.badge.artTheme))
const taglineHtml = computed(() => props.badge.tagline.replace(/\n/g, '<br>'))
</script>

<template>
  <div class="badge-card" :class="spinClass" :data-id="badge.id">
    <div class="badge-inner">
      <div class="badge-back">
        <div class="back-inner-border"></div>
        <div class="back-logo-wrap" aria-label="Mohonk Mountain House">
          <div class="back-logo"></div>
        </div>
        <div class="back-title">Hidden<br>Histories</div>
        <div class="badge-face-lip badge-border badge-foil-edge" aria-hidden="true"></div>
      </div>
      <div class="badge-slab" aria-hidden="true">
        <div class="badge-slice"></div>
        <div class="badge-slice"></div>
        <div class="badge-slice"></div>
        <div class="badge-slice"></div>
        <div class="badge-slice"></div>
        <div class="badge-slice"></div>
        <div class="badge-slice"></div>
      </div>
      <div class="badge-front">
        <div class="badge-clip">
          <img
            v-if="theme.image"
            :src="theme.image"
            class="badge-art"
            loading="lazy"
            decoding="async"
            :style="imgArtStyle"
          >
          <svg
            v-else
            class="badge-art"
            viewBox="0 0 300 432"
            preserveAspectRatio="xMidYMid slice"
            xmlns="http://www.w3.org/2000/svg"
            v-html="theme.svg"
          ></svg>
          <div class="badge-overlay" :style="overlayStyle"></div>
          <div class="badge-emblem">
            <div class="badge-emblem-foil badge-foil-edge" aria-hidden="true"></div>
            <span style="display:contents" v-html="emblemHtml"></span>
          </div>
          <div class="badge-content">
            <div class="badge-title">{{ badge.name }}</div>
            <div class="badge-tagline" v-html="taglineHtml"></div>
            <div class="badge-separator"></div>
            <div class="badge-meta">
              <span class="badge-tier-name">{{ badge.tier }}</span>
            </div>
          </div>
          <div class="badge-attribution">
            <span class="badge-attr-text">{{ badge.attribution }}</span>
            <span class="badge-attr-text">EST. 1869</span>
          </div>
          <div class="badge-holo holo-v1"></div>
          <div class="badge-specular"></div>
          <div class="badge-rim-shadow" aria-hidden="true"></div>
        </div>
      </div>
      <div class="badge-face-lip badge-border badge-foil-edge" aria-hidden="true"></div>
    </div>
  </div>
  <div class="badge-label">
    <div class="badge-label-name">{{ badge.name }}</div>
    <div class="badge-label-theme">{{ badge.tier }}</div>
  </div>
</template>

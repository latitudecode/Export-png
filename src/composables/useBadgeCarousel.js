import { ref, computed, onUnmounted } from 'vue'

// Physics constants (identical to previous per-card values)
const FRICTION = 0.96
const SPRING_STRENGTH = 0.04
const THROW_STRENGTH = 0.4
const HOVER_SPRING = 0.15
const HOVER_IN_LERP = 0.14
const HOVER_SCALE_LERP = 0.12

export function useBadgeCarousel() {
  const activeIndex = ref(0)
  const count = ref(0)
  const counterText = computed(() =>
    count.value ? `${activeIndex.value + 1} / ${count.value}` : ''
  )

  let rootEl = null
  let gridEl = null
  let io = null
  let rafScheduled = false
  const cardStates = []
  let activeDrag = null

  function setVar(state, name, value) {
    if (state.lastVars[name] === value) return
    state.lastVars[name] = value
    state.card.style.setProperty(name, value)
  }

  function startDrag(state, clientX, clientY) {
    state.isDragging = true
    state.lastX = clientX
    state.lastY = clientY
    state.velX = 0
    state.velY = 0
    activeDrag = state
  }

  function moveDrag(state, clientX, clientY) {
    if (!state.isDragging) return
    const deltaX = clientX - state.lastX
    const deltaY = clientY - state.lastY
    state.velX = deltaX * THROW_STRENGTH
    state.velY = -deltaY * THROW_STRENGTH
    state.rotY += state.velX
    state.rotX += state.velY
    state.lastX = clientX
    state.lastY = clientY
  }

  function endDrag() {
    if (activeDrag) activeDrag.isDragging = false
    activeDrag = null
  }

  function onWinMouseMove(e) {
    if (activeDrag) moveDrag(activeDrag, e.clientX, e.clientY)
  }
  function onWinTouchMove(e) {
    if (activeDrag) {
      const touch = e.touches[0]
      moveDrag(activeDrag, touch.clientX, touch.clientY)
    }
  }
  function onWinTouchEnd() {
    if (activeDrag) {
      activeDrag.isDragging = false
      activeDrag.isHovering = false
    }
    activeDrag = null
  }

  function consumePendingHover(state) {
    const p = state.pendingHover
    if (!p) return
    state.pendingHover = null
    const rect = state.card.getBoundingClientRect()
    state.mouseNormX = (p.x - rect.left) / rect.width
    state.mouseNormY = (p.y - rect.top) / rect.height
    state.targetHoverX = (state.mouseNormY - 0.5) * -35
    state.targetHoverY = (state.mouseNormX - 0.5) * 40
  }

  function updateOverlays(state, x, y, tiltX, tiltY) {
    const angle = Math.atan2(y - 0.5, x - 0.5) * (180 / Math.PI) + 90
    setVar(state, '--holo-angle', angle.toFixed(2) + 'deg')
    setVar(state, '--mouse-x', (x * 100).toFixed(2) + '%')
    setVar(state, '--mouse-y', (y * 100).toFixed(2) + '%')

    const rx = (tiltX * Math.PI) / 180
    const ry = (tiltY * Math.PI) / 180

    let bx =
      0.5 +
      Math.sin(ry) * 0.46 +
      Math.cos(ry) * Math.sin(rx) * 0.16
    let by =
      0.5 -
      Math.sin(rx) * 0.49 +
      Math.sin(ry) * 0.09

    const speed = Math.min(2.2, Math.hypot(state.velX, state.velY) / 18)
    bx += Math.sin(ry * 1.4 + speed * 2.1) * speed * 0.055
    by -= Math.cos(rx * 1.2 + speed * 1.8) * speed * 0.048

    const hoverBlend = state.isHovering ? 0.42 : 0
    bx = bx * (1 - hoverBlend) + x * hoverBlend
    by = by * (1 - hoverBlend) + y * hoverBlend

    bx = Math.max(0.05, Math.min(0.95, bx))
    by = Math.max(0.05, Math.min(0.95, by))

    setVar(state, '--back-light-x', (bx * 100).toFixed(2) + '%')
    setVar(state, '--back-light-y', (by * 100).toFixed(2) + '%')

    const vignetteX = (1 - bx) * 100
    const vignetteY = Math.max(78, (1 - by) * 100)
    setVar(state, '--back-vignette-x', vignetteX.toFixed(2) + '%')
    setVar(state, '--back-vignette-y', vignetteY.toFixed(2) + '%')

    const glintDeg =
      102 +
      tiltY * 1.8 +
      tiltX * 0.8 +
      Math.sin(rx * 2.1) * 11 +
      Math.sin(ry * 1.7) * 7
    setVar(state, '--back-glint-angle', glintDeg.toFixed(2) + 'deg')

    const conicDeg = tiltY * 0.5 - tiltX * 0.3
    setVar(state, '--back-conic-angle', conicDeg.toFixed(2) + 'deg')

    const coinNX = 1 - bx
    const coinNY = by
    const coinLightX = 4 + coinNX * 44
    const coinLightY = 4 + coinNY * 44
    const coinGroundX = 4 + (1 - coinNX) * 44
    const coinGroundY = 4 + Math.max(0.55, 1 - coinNY) * 44
    setVar(state, '--coin-light-x', coinLightX.toFixed(2) + 'px')
    setVar(state, '--coin-light-y', coinLightY.toFixed(2) + 'px')
    setVar(state, '--coin-ground-x', coinGroundX.toFixed(2) + 'px')
    setVar(state, '--coin-ground-y', coinGroundY.toFixed(2) + 'px')

    if (state.emblemSheen) {
      const sheenX = (x - 0.5) * 30
      const sheenY = (y - 0.5) * 30
      const sheenTransform = `translate(${sheenX.toFixed(2)}px, ${sheenY.toFixed(2)}px) rotate(${angle.toFixed(2)}deg)`
      if (state.lastSheenTransform !== sheenTransform) {
        state.lastSheenTransform = sheenTransform
        state.emblemSheen.style.transform = sheenTransform
      }
    }
  }

  function tickState(state) {
    if (!state.visible) return

    consumePendingHover(state)

    if (!state.isDragging) {
      state.velX *= FRICTION
      state.velY *= FRICTION
      state.rotY += state.velX
      state.rotX += state.velY

      if (Math.abs(state.velX) < 1 && Math.abs(state.velY) < 1) {
        const targetY = Math.round(state.rotY / 360) * 360
        const targetX = Math.round(state.rotX / 360) * 360
        state.rotY += (targetY - state.rotY) * SPRING_STRENGTH
        state.rotX += (targetX - state.rotX) * SPRING_STRENGTH
      }
    }

    if (state.isHovering && !state.isDragging) {
      state.currentHoverX += (state.targetHoverX - state.currentHoverX) * HOVER_IN_LERP
      state.currentHoverY += (state.targetHoverY - state.currentHoverY) * HOVER_IN_LERP
      state.currentScale += (1.05 - state.currentScale) * HOVER_SCALE_LERP
    } else {
      state.targetHoverX = 0
      state.targetHoverY = 0
      state.currentHoverX += (state.targetHoverX - state.currentHoverX) * HOVER_SPRING
      state.currentHoverY += (state.targetHoverY - state.currentHoverY) * HOVER_SPRING
      state.currentScale += (1 - state.currentScale) * HOVER_SPRING
    }

    state.time += 0.015
    const floatX = (!state.isHovering && !state.isDragging) ? Math.sin(state.time) * 3 : 0
    const floatY = (!state.isHovering && !state.isDragging) ? Math.cos(state.time * 0.8) * 3 : 0

    const finalRotX = state.rotX + state.currentHoverX + floatX
    const finalRotY = state.rotY + state.currentHoverY + floatY

    const transform = `perspective(1000px) rotateX(${finalRotX.toFixed(3)}deg) rotateY(${finalRotY.toFixed(3)}deg) scale3d(${state.currentScale.toFixed(4)}, ${state.currentScale.toFixed(4)}, ${state.currentScale.toFixed(4)})`
    if (state.lastTransform !== transform) {
      state.lastTransform = transform
      state.inner.style.transform = transform
    }

    let overlayX, overlayY
    if (state.isHovering && !state.isDragging) {
      state.smoothOverlayX += (state.mouseNormX - state.smoothOverlayX) * HOVER_IN_LERP
      state.smoothOverlayY += (state.mouseNormY - state.smoothOverlayY) * HOVER_IN_LERP
      overlayX = state.smoothOverlayX
      overlayY = state.smoothOverlayY
    } else {
      overlayX = ((finalRotY % 360) + 180) / 360
      overlayY = ((finalRotX % 360) + 180) / 360
      state.smoothOverlayX += (overlayX - state.smoothOverlayX) * HOVER_SPRING
      state.smoothOverlayY += (overlayY - state.smoothOverlayY) * HOVER_SPRING
      overlayX = state.smoothOverlayX
      overlayY = state.smoothOverlayY
    }
    updateOverlays(state, overlayX, overlayY, finalRotX, finalRotY)
  }

  function tick() {
    rafScheduled = false
    let anyVisible = false
    for (let i = 0; i < cardStates.length; i++) {
      if (cardStates[i].visible) {
        anyVisible = true
        tickState(cardStates[i])
      }
    }
    if (anyVisible) scheduleTick()
  }

  function scheduleTick() {
    if (rafScheduled) return
    rafScheduled = true
    requestAnimationFrame(tick)
  }

  function applyCarouselVisibility() {
    for (let i = 0; i < cardStates.length; i++) {
      const s = cardStates[i]
      const active = i === activeIndex.value && s.inViewport
      s.visible = active
      if (!active) {
        s.velX = 0
        s.velY = 0
      }
    }
    scheduleTick()
  }

  function step(delta) {
    const n = cardStates.length
    if (!n) return
    endDrag()
    activeIndex.value = (activeIndex.value + delta + n) % n
    applyCarouselVisibility()
  }

  function onKeydown(e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    if (!cardStates.length || !rootEl) return
    const r = rootEl.getBoundingClientRect()
    if (r.bottom < 0 || r.top > window.innerHeight) return
    if (e.key === 'ArrowLeft') step(-1)
    else step(1)
  }

  function initTracking() {
    cardStates.length = 0
    gridEl.querySelectorAll('.badge-card:not(.template-card)').forEach((card, idx) => {
      const inner = card.querySelector('.badge-inner')
      const emblemSheen = card.querySelector('.live-sheen')

      const state = {
        index: idx,
        card,
        inner,
        emblemSheen,
        rotX: 0,
        rotY: 0,
        velX: 0,
        velY: 0,
        isDragging: false,
        isHovering: false,
        targetHoverX: 0,
        targetHoverY: 0,
        currentHoverX: 0,
        currentHoverY: 0,
        lastX: 0,
        lastY: 0,
        mouseNormX: 0.5,
        mouseNormY: 0.5,
        smoothOverlayX: 0.5,
        smoothOverlayY: 0.5,
        currentScale: 1,
        time: Math.random() * 100,
        inViewport: true,
        visible: false,
        pendingHover: null,
        lastVars: {},
        lastTransform: '',
        lastSheenTransform: '',
      }

      card.addEventListener('mousedown', e => {
        if (e.button !== 0) return
        startDrag(state, e.clientX, e.clientY)
      })
      card.addEventListener('mousemove', e => {
        if (state.isDragging) return
        state.pendingHover = { x: e.clientX, y: e.clientY }
      })

      card.addEventListener('touchstart', e => {
        const touch = e.touches[0]
        startDrag(state, touch.clientX, touch.clientY)
        state.isHovering = true
        state.pendingHover = { x: touch.clientX, y: touch.clientY }
      }, { passive: true })

      card.addEventListener('mouseenter', () => { state.isHovering = true })
      card.addEventListener('mouseleave', () => { state.isHovering = false })

      cardStates.push(state)
    })

    count.value = cardStates.length

    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(entries => {
        for (const entry of entries) {
          const inView = entry.isIntersecting
          for (let i = 0; i < cardStates.length; i++) {
            cardStates[i].inViewport = inView
            if (!inView) {
              cardStates[i].velX = 0
              cardStates[i].velY = 0
            }
          }
          break
        }
        applyCarouselVisibility()
      }, { rootMargin: '120px 0px', threshold: 0.08 })
      if (rootEl) io.observe(rootEl)
    }

    applyCarouselVisibility()
  }

  function init(root) {
    rootEl = root
    gridEl = root.querySelector('.badge-grid')
    activeIndex.value = 0
    initTracking()
    window.addEventListener('mousemove', onWinMouseMove)
    window.addEventListener('mouseup', endDrag)
    window.addEventListener('touchmove', onWinTouchMove, { passive: true })
    window.addEventListener('touchend', onWinTouchEnd)
    window.addEventListener('keydown', onKeydown)
  }

  onUnmounted(() => {
    window.removeEventListener('mousemove', onWinMouseMove)
    window.removeEventListener('mouseup', endDrag)
    window.removeEventListener('touchmove', onWinTouchMove)
    window.removeEventListener('touchend', onWinTouchEnd)
    window.removeEventListener('keydown', onKeydown)
    if (io) io.disconnect()
  })

  return {
    activeIndex,
    counterText,
    prev: () => step(-1),
    next: () => step(1),
    init,
  }
}

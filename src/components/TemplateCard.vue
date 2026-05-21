<template>
  <div class="badge-wrap">
    <div class="badge-card template-card" data-id="template">
      <div class="badge-inner">
        <div class="badge-clip">
          <svg class="badge-art" viewBox="0 0 300 432" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="tmpl-cms-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,0.035)" stroke-width="1"/>
              </pattern>
            </defs>
            <rect width="300" height="432" fill="#101410"/>
            <rect width="300" height="432" fill="url(#tmpl-cms-grid)"/>

            <!-- artTheme: full-bleed asset (.badge-art inset 0, same viewBox 300×432) -->
            <rect x="0.5" y="0.5" width="299" height="431" rx="17" fill="none" stroke="rgba(12,92,64,0.38)" stroke-width="1" stroke-dasharray="5 4"/>
            <text x="150" y="22" text-anchor="middle" fill="rgba(92,200,150,0.55)" font-family="Inter,sans-serif" font-size="8" font-weight="600">artTheme · full card</text>

            <!-- .badge-overlay: height 260px anchored to bottom → top at y=172 -->
            <rect x="0" y="172" width="300" height="260" fill="rgba(12,92,64,0.06)" stroke="rgba(12,92,64,0.5)" stroke-width="1.25" stroke-dasharray="6 4"/>
            <text x="150" y="188" text-anchor="middle" fill="rgba(140,190,165,0.7)" font-family="Inter,sans-serif" font-size="7.5" font-weight="600">Darkening overlay · title / tagline / tier</text>

            <!-- .badge-content horizontal inset 20px (padding 0 20px 60px) -->
            <line x1="20" y1="172" x2="20" y2="432" stroke="rgba(255,255,255,0.09)" stroke-dasharray="4 4"/>
            <line x1="280" y1="172" x2="280" y2="432" stroke="rgba(255,255,255,0.09)" stroke-dasharray="4 4"/>

            <!-- .badge-emblem: 52×52 at top:14 left:14 -->
            <rect x="14" y="14" width="52" height="52" rx="26" fill="rgba(212,168,64,0.04)" stroke="rgba(212,168,64,0.5)" stroke-width="1.25" stroke-dasharray="5 4"/>

            <!-- .badge-attribution: bottom 16px; thin strip above card edge -->
            <rect x="20" y="396" width="260" height="20" fill="none" stroke="rgba(255,255,255,0.12)" stroke-dasharray="4 3"/>
            <text x="150" y="410" text-anchor="middle" fill="rgba(255,255,255,0.32)" font-family="Inter,sans-serif" font-size="6.5">attribution · EST line</text>
          </svg>
          <div class="badge-overlay" style="background: linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.58) 45%, rgba(0,0,0,0.92) 100%);"></div>
          <div class="badge-emblem" style="display:flex;align-items:center;justify-content:center;">
            <div class="badge-emblem-foil badge-foil-edge" aria-hidden="true"></div>
            <div style="width:52px;height:52px;border-radius:50%;border:1.5px dashed rgba(212,168,64,0.6);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;background:rgba(0,0,0,0.4);position:relative;z-index:1;">
              <span class="tmpl-pill tmpl-amber" style="font-size:6.5px;padding:1px 5px;">emblemText</span>
            </div>
          </div>
          <div class="badge-content">
            <div class="tmpl-zone" style="border:1.5px dashed rgba(255,255,255,0.22);margin-bottom:8px;text-align:center;">
              <span class="tmpl-zone-label tmpl-pill tmpl-white" style="font-size:7px;">name</span>
              <span class="tmpl-ghost" style="font-size:26px;line-height:1.1;">Badge Title</span>
            </div>
            <div class="tmpl-zone" style="border:1.5px dashed rgba(255,255,255,0.13);margin-bottom:2px;text-align:center;">
              <span class="tmpl-zone-label tmpl-pill tmpl-white" style="font-size:7px;">tagline</span>
              <span class="tmpl-ghost" style="font-size:13.5px;font-style:italic;line-height:1.25;">Description</span>
            </div>
            <div class="badge-separator"></div>
            <div class="badge-meta">
              <div class="tmpl-zone" style="border:1.5px dashed rgba(138,171,238,0.4);text-align:center;">
                <span class="tmpl-zone-label tmpl-pill tmpl-blue" style="font-size:6.5px;">tier</span>
                <span class="tmpl-ghost-sm" style="margin-top:4px;display:block;">Tour name</span>
              </div>
            </div>
          </div>
          <div class="badge-attribution">
            <span class="badge-attr-text tmpl-ghost-sm">attribution</span>
            <span class="badge-attr-text tmpl-ghost-sm">serial</span>
          </div>
          <div class="badge-holo holo-v1"></div>
          <div class="badge-specular"></div>
          <div class="badge-border badge-foil-edge"></div>
        </div>
      </div>
    </div>
    <div class="badge-label">
      <div class="badge-label-name" style="color:#7b9b8a;">Card template</div>
      <div class="badge-label-theme">CMS field map · v2 · 300×432</div>
    </div>
  </div>
</template>

/* JWR v2.3.3 viewport-pinned analysis controls.
   Pins the exact #analysisControls panel while the user scrolls through the
   dynamic analysis, then releases it before #policyAnalysisSection. */
(() => {
  'use strict';

  const BREAKPOINT = 1180;
  const TOP_GAP = 6;
  const STOP_GAP = 10;

  let controls = null;
  let stopSection = null;
  let placeholder = null;
  let startY = 0;
  let pinned = false;
  let rafPending = false;
  let resizeObserver = null;

  const pageY = (el) => el.getBoundingClientRect().top + window.scrollY;

  function ensurePlaceholder() {
    if (placeholder || !controls || !controls.parentNode) return;
    placeholder = document.createElement('div');
    placeholder.className = 'analysis-controls-sticky-placeholder';
    placeholder.setAttribute('aria-hidden', 'true');
    controls.parentNode.insertBefore(placeholder, controls);
    startY = pageY(controls);
  }

  function syncPinnedGeometry() {
    if (!pinned || !controls || !placeholder) return;
    const rect = placeholder.getBoundingClientRect();
    controls.style.left = `${Math.round(rect.left)}px`;
    controls.style.width = `${Math.round(rect.width)}px`;
    placeholder.style.height = `${Math.ceil(controls.getBoundingClientRect().height)}px`;
  }

  function pin() {
    if (pinned || !controls || !placeholder) return;
    const rect = controls.getBoundingClientRect();
    placeholder.style.height = `${Math.ceil(rect.height)}px`;
    placeholder.style.display = 'block';
    controls.classList.add('jwr-scroll-pinned');
    controls.style.left = `${Math.round(rect.left)}px`;
    controls.style.width = `${Math.round(rect.width)}px`;
    pinned = true;
    syncPinnedGeometry();
  }

  function unpin() {
    if (!controls || !placeholder) return;
    controls.classList.remove('jwr-scroll-pinned');
    controls.style.removeProperty('left');
    controls.style.removeProperty('width');
    placeholder.style.height = '0px';
    placeholder.style.display = 'block';
    pinned = false;
  }

  function update() {
    rafPending = false;
    if (!controls || !stopSection || !placeholder) return;

    if (window.innerWidth < BREAKPOINT) {
      unpin();
      startY = pageY(controls);
      return;
    }

    if (!pinned) startY = pageY(controls);

    const panelHeight = pinned
      ? controls.getBoundingClientRect().height
      : controls.getBoundingClientRect().height;
    const stopY = pageY(stopSection) - panelHeight - TOP_GAP - STOP_GAP;
    const shouldPin = window.scrollY >= (startY - TOP_GAP) && window.scrollY < stopY;

    if (shouldPin) {
      pin();
      syncPinnedGeometry();
    } else {
      unpin();
    }
  }

  function requestUpdate() {
    if (rafPending) return;
    rafPending = true;
    window.requestAnimationFrame(update);
  }

  function init() {
    controls = document.getElementById('analysisControls');
    stopSection = document.getElementById('policyAnalysisSection');
    if (!controls || !stopSection) return;

    ensurePlaceholder();

    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(() => {
        if (pinned) syncPinnedGeometry();
        requestUpdate();
      });
      resizeObserver.observe(controls);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    window.addEventListener('orientationchange', requestUpdate, { passive: true });

    requestUpdate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();

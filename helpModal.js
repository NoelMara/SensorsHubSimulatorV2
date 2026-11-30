(function() {
  function mountHelpModal() {
    var root = document.getElementById('help-root');
    if (!root) return;
    if (document.getElementById('help-overlay')) return;
    if (typeof window.HELP_MODAL_HTML !== 'string') return;
    root.innerHTML = window.HELP_MODAL_HTML;
  }

  function openHelp() {
    var overlay = document.getElementById('help-overlay');
    if (!overlay) return;
    overlay.classList.remove('help-hidden');
    overlay.classList.add('help-visible');
    document.body.style.overflow = 'hidden';
  }

  function closeHelp() {
    var overlay = document.getElementById('help-overlay');
    if (!overlay) return;
    overlay.classList.remove('help-visible');
    overlay.classList.add('help-hiding');
    setTimeout(function() {
      overlay.classList.add('help-hidden');
      overlay.classList.remove('help-hiding');
      document.body.style.overflow = '';
    }, 280);
  }

  function closeHelpOutside(e) {
    if (e.target && e.target.id === 'help-overlay') {
      closeHelp();
    }
  }

  function switchHelpTab(tabId, btnEl) {
    document.querySelectorAll('.help-pane').forEach(function(p) {
      p.classList.remove('active');
    });
    document.querySelectorAll('.help-tab').forEach(function(b) {
      b.classList.remove('active');
    });
    var pane = document.getElementById('help-pane-' + tabId);
    if (pane) pane.classList.add('active');
    if (btnEl) {
      btnEl.classList.add('active');
      btnEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }

  function setupHelpSwipe() {
    var swipeTargets = document.querySelectorAll('.help-body');
    swipeTargets.forEach(function(target) {
      if (target.dataset.swipeReady === 'true') return;
      target.dataset.swipeReady = 'true';
      var startX = 0;
      var startY = 0;
      target.addEventListener('touchstart', function(e) {
        if (!e.touches || !e.touches[0]) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }, { passive: true });
      target.addEventListener('touchend', function(e) {
        if (!e.changedTouches || !e.changedTouches[0]) return;
        var deltaX = e.changedTouches[0].clientX - startX;
        var deltaY = e.changedTouches[0].clientY - startY;
        if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
        var tabs = Array.prototype.slice.call(document.querySelectorAll('.help-tab'));
        var activeIndex = tabs.findIndex(function(tab) { return tab.classList.contains('active'); });
        var nextIndex = activeIndex + (deltaX < 0 ? 1 : -1);
        if (activeIndex < 0 || nextIndex < 0 || nextIndex >= tabs.length) return;
        tabs[nextIndex].click();
        tabs[nextIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }, { passive: true });
    });
  }

  window.openHelp = openHelp;
  window.closeHelp = closeHelp;
  window.closeHelpOutside = closeHelpOutside;
  window.switchHelpTab = switchHelpTab;
  window.mountHelpModal = mountHelpModal;

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      var overlay = document.getElementById('help-overlay');
      if (overlay && !overlay.classList.contains('help-hidden')) {
        closeHelp();
      }
    }
  });

  document.addEventListener('DOMContentLoaded', function() {
    mountHelpModal();
    setupHelpSwipe();
    try {
      if (!localStorage.getItem('sh_help_seen')) {
        setTimeout(openHelp, 900);
        localStorage.setItem('sh_help_seen', '1');
      }
    } catch (e) {}
  });
})();

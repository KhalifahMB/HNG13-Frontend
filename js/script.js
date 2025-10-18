// Set the time to Date.now() in milliseconds and update every 1000ms.
(function initTime() {
  const el = document.querySelector('[data-testid="test-user-time"]');
  function writeNow() {
    const ms = Date.now();
    // Display as number (milliseconds) so tests can compare
    el.textContent = String(ms);
  }
  // Render immediately and update every second
  writeNow();
  // Keep interval id in case other scripts want to clear it later
  window.__profileCardTimeInterval = setInterval(writeNow, 1000);
})();

// Small accessibility enhancement: ensure all links are focusable (they naturally are).
// Add keyboard-hint for users who tab into the social links (non-invasive)
(function a11yHints() {
  const nav = document.querySelector('[data-testid="test-user-social-links"]');
  if (nav) {
    nav.setAttribute('role', 'list');
    const links = nav.querySelectorAll('a');
    links.forEach(a => {
      // make sure there is an accessible name (aria-label already set)
      if (!a.getAttribute('aria-label')) {
        a.setAttribute('aria-label', a.textContent.trim() + ' (opens in a new tab)');
      }
    });
  }
})();

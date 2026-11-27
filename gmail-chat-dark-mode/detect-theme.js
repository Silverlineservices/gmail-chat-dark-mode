(function () {
  function applyToMainChatPane() {
    // Left navigation sidebar iframe is ~250px wide (already dark in Gmail).
    // Main conversation iframe is wide (> 360px).
    if (window.innerWidth > 360) {
      document.documentElement.classList.add('force-chat-dark');
    }
  }

  applyToMainChatPane();
  window.addEventListener('resize', applyToMainChatPane);
})();
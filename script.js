// Track the user's intent to join when either Telegram button is clicked.
document.querySelectorAll('[data-subscribe]').forEach((button) => {
  button.addEventListener('click', () => {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Subscribe');
    }
  });
});

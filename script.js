// Tracks a click on the WhatsApp channel button as a Lead intent.
// This does not prove that the visitor actually joined the WhatsApp channel.
document.addEventListener('DOMContentLoaded', function () {
  var joinButton = document.getElementById('joinWhatsApp');
  if (!joinButton) return;

  joinButton.addEventListener('click', function () {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', {content_name: 'WhatsApp Channel Join Click'});
    }
  });
});

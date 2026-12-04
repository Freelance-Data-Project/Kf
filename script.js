
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-subscribe]").forEach(function (button) {
    button.addEventListener("click", function () {
      if (typeof fbq === "function") {
        fbq("track", "Subscribe");
        console.log("Subscribe Event Fired");
      } else {
        console.error("Meta Pixel not loaded");
      }
    });
  });
});

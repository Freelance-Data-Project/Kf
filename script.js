document.addEventListener("DOMContentLoaded

", function () {

document.querySelectorAll("[data-subscribe]").for Each(function (button) {

button.addEventListener("click", function () {

if (typeof fbq === "function") {

fbq("track", "Subscribe");

console.log("Subscribe Event Fired");

}

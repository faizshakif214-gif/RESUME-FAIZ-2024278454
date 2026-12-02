/* =====================================================
   hobbies.js - Scroll down to the music section
   -----------------------------------------------------
   CSS opens the section (checkbox trick), but CSS cannot
   scroll the page. We wait until the opening animation
   finishes, then scroll to it.
   ===================================================== */

var musicToggle = document.getElementById("music-toggle");
var drawer = document.getElementById("hobby-media");

drawer.addEventListener("transitionend", function (event) {
  // Only react to the height animation, and only when opening
  if (event.propertyName === "grid-template-rows" && musicToggle.checked) {
    drawer.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});
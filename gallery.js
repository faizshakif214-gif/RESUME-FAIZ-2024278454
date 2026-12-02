/* =====================================================
   gallery.js - Play the video when its viewer opens
   -----------------------------------------------------
   CSS cannot play or pause a video, so this small script
   does it. It runs every time the address # changes
   (for example #photo-7 when a tile is clicked).
   ===================================================== */

// 1. Find every video inside a full size viewer
var videos = document.querySelectorAll(".lightbox video");

// 2. Play the video that is open, pause all the others
function handleVideos() {
  videos.forEach(function (video) {
    var box = video.closest(".lightbox");

    if (box.id === location.hash.slice(1)) {
      // This viewer is open -> play
      video.play().catch(function () {
        // Some browsers block autoplay with sound.
        // Try again muted. The person can unmute with the controls.
        video.muted = true;
        video.play().catch(function () {});
      });
    } else {
      // Not open -> pause and go back to the start
      video.pause();
      video.currentTime = 0;
    }
  });
}

// 3. Run it whenever the # in the address changes
window.addEventListener("hashchange", handleVideos);

// 4. Also run once when the page opens (in case it opens on #photo-7)
handleVideos();
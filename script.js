/* =====================================================
   script.js - Clock and time for the HOME page
   -----------------------------------------------------
   This is the only JavaScript in the website.
   It shows the time in Malaysia, updates every second,
   and has a button to switch between 24-hour and 12-hour.
   ===================================================== */

// 1. Find the parts of the page we want to change
var timeText = document.getElementById("clock-time");
var dateText = document.getElementById("clock-date");
var greetingText = document.getElementById("clock-greeting");
var switchButton = document.getElementById("clock-switch");

// 2. Settings
var timeZone = "Asia/Kuala_Lumpur"; // change this to show another place
var use24Hour = true;              // true = 24-hour, false = 12-hour

// 3. A function that updates the clock. We call it every second.
function updateClock() {
  var now = new Date(); // the current date and time

  // Time, for example 21:05:09 (24h) or 9:05:09 PM (12h)
  var isMalay = document.documentElement.lang === "ms";
  var language = use24Hour ? "en-GB" : "en-US";
  timeText.textContent = now.toLocaleTimeString(language, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !use24Hour,
    timeZone: timeZone
  });

  // Date, for example Wednesday, 18 November 2026
  dateText.textContent = now.toLocaleDateString(isMalay ? "ms-MY" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: timeZone
  });

  // Greeting depends on the hour (0 to 23)
  var hour = parseInt(now.toLocaleString("en-GB", {
    hour: "2-digit",
    hour12: false,
    timeZone: timeZone
  }), 10);

  if (hour < 12) {
    greetingText.textContent = isMalay ? "SELAMAT PAGI" : "GOOD MORNING";
  } else if (hour < 18) {
    greetingText.textContent = isMalay ? "SELAMAT TENGAH HARI" : "GOOD AFTERNOON";
  } else {
    greetingText.textContent = isMalay ? "SELAMAT MALAM" : "GOOD EVENING";
  }

  // Teks butang tukar 12/24 jam
  if (use24Hour) {
    switchButton.textContent = isMalay ? "TUKAR KE 12J" : "SWITCH TO 12H";
  } else {
    switchButton.textContent = isMalay ? "TUKAR KE 24J" : "SWITCH TO 24H";
  }
}

// 4. The button switches between 24-hour and 12-hour
switchButton.addEventListener("click", function () {
  use24Hour = !use24Hour;
  updateClock();
});

// Bila bahasa bertukar, kemas kini jam serta-merta
document.addEventListener("langchange", updateClock);

// 5. Start the clock: show it now, then repeat every 1000 ms (1 second)
updateClock();
setInterval(updateClock, 1000);

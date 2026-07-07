/**
 * Countdown to Ipshita's Birthday Party
 * 12 July 2026, 3:00 PM (Asia/Kolkata, IST = UTC+5:30)
 */
(function () {
  "use strict";

  // Party start time fixed to IST regardless of the viewer's own timezone.
  var PARTY_DATE = new Date("2026-07-12T15:00:00+05:30");

  var elDays = document.getElementById("cd-days");
  var elHours = document.getElementById("cd-hours");
  var elMins = document.getElementById("cd-mins");
  var elSecs = document.getElementById("cd-secs");

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function render(days, hours, mins, secs) {
    elDays.textContent = pad(days);
    elHours.textContent = pad(hours);
    elMins.textContent = pad(mins);
    elSecs.textContent = pad(secs);
  }

  function tick() {
    var now = new Date();
    var diff = PARTY_DATE.getTime() - now.getTime();

    if (diff <= 0) {
      render(0, 0, 0, 0);
      clearInterval(timerId);
      return;
    }

    var totalSeconds = Math.floor(diff / 1000);
    var days = Math.floor(totalSeconds / 86400);
    var hours = Math.floor((totalSeconds % 86400) / 3600);
    var mins = Math.floor((totalSeconds % 3600) / 60);
    var secs = totalSeconds % 60;

    render(days, hours, mins, secs);
  }

  tick();
  var timerId = setInterval(tick, 1000);
})();

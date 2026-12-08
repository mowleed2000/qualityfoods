"use strict";

(function () {
  var status = document.getElementById("open-status");
  if (!status) return;

  var now = londonNow(new Date());
  if (!now) return;

  var closeAt = {
    Mon: 22 * 60 + 30,
    Tue: 22 * 60 + 30,
    Wed: 22 * 60 + 30,
    Thu: 22 * 60 + 30,
    Fri: 23 * 60,
    Sat: 23 * 60,
    Sun: 22 * 60 + 30
  }[now.weekday];

  if (!closeAt) return;

  var opensAt = 7 * 60;
  if (now.minutes >= opensAt && now.minutes < closeAt) {
    status.textContent = "Open now, until " + clock(closeAt) + ".";
    status.dataset.state = "open";
  } else {
    status.textContent = "Closed. Opens at 7am.";
    status.dataset.state = "closed";
  }

  function londonNow(date) {
    var parts = {};
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/London",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(date).forEach(function (part) {
      if (part.type !== "literal") parts[part.type] = part.value;
    });

    var hour = parseInt(parts.hour, 10);
    var minute = parseInt(parts.minute, 10);
    if (!parts.weekday || Number.isNaN(hour) || Number.isNaN(minute)) return null;
    if (hour === 24) hour = 0;
    return { weekday: parts.weekday, minutes: hour * 60 + minute };
  }

  function clock(minutes) {
    if (minutes === 23 * 60) return "11pm";
    if (minutes === 22 * 60 + 30) return "10:30pm";
    return "";
  }
})();

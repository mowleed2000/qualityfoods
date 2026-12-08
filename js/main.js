"use strict";

(function () {
  var DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  var NAMES = { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday", Sun: "Sunday" };
  var CLOSE = { Mon: 1350, Tue: 1350, Wed: 1350, Thu: 1350, Fri: 1380, Sat: 1380, Sun: 1350 };
  var OPEN = 420;

  // Google "popular times" for the shop, 7am to 10pm (percent of the busiest hour).
  // Source: Google Maps listing data as captured by exa.ai/library/place/8jmh2nwr635 (see SOURCES.md).
  var BUSY = {
    Mon: [41, 58, 52, 70, 94, 76, 64, 41, 35, 41, 47, 52, 41, 29, 23, 29],
    Tue: [47, 52, 64, 76, 82, 70, 58, 58, 52, 29, 11, 17, 35, 52, 47, 41],
    Wed: [29, 29, 29, 47, 58, 52, 47, 29, 29, 29, 47, 58, 76, 76, 100, 58],
    Thu: [76, 88, 47, 41, 29, 35, 41, 35, 35, 41, 41, 41, 41, 35, 29, 47],
    Fri: [58, 58, 58, 58, 58, 52, 70, 64, 52, 47, 41, 29, 17, 17, 23, 35],
    Sat: [58, 41, 35, 35, 41, 29, 29, 35, 52, 76, 52, 47, 29, 17, 17, 17],
    Sun: [70, 58, 29, 23, 29, 41, 58, 47, 52, 41, 29, 23, 29, 47, 52, 47]
  };

  var now = londonNow(new Date());

  // Open / closed badge
  var status = document.getElementById("open-status");
  if (status && now) {
    var close = CLOSE[now.weekday];
    if (now.minutes >= OPEN && now.minutes < close) {
      status.textContent = "Open now · until " + clock(close);
      status.dataset.state = "open";
    } else {
      status.textContent = "Closed now · opens 7am";
      status.dataset.state = "closed";
    }
  }

  // Highlight today in the hours table
  if (now) {
    var row = document.querySelector('.hours tr[data-day="' + now.weekday + '"]');
    if (row) row.classList.add("today");
  }

  // Popular-times chart
  var bars = document.getElementById("bars");
  var dayLabel = document.getElementById("busy-day");
  var buttons = document.querySelectorAll(".busy-days button");
  function draw(day) {
    if (!bars) return;
    var data = BUSY[day];
    var max = Math.max.apply(null, data);
    bars.innerHTML = "";
    data.forEach(function (v, i) {
      var s = document.createElement("span");
      var hour = 7 + i;
      s.style.height = Math.max(v, 3) + "%";
      s.title = label(hour) + ": " + (v >= 80 ? "usually as busy as it gets" : v >= 50 ? "usually a little busy" : "usually not too busy");
      if (v === max) s.classList.add("peak");
      if (now && now.weekday === day && Math.floor(now.minutes / 60) === hour) s.classList.add("now");
      bars.appendChild(s);
    });
    var peakHour = 7 + data.indexOf(max);
    var quiet = 7 + data.indexOf(Math.min.apply(null, data));
    bars.setAttribute("aria-label", NAMES[day] + ": usually busiest around " + label(peakHour) + ", quietest around " + label(quiet) + ".");
    bars.setAttribute("role", "img");
    if (dayLabel) dayLabel.textContent = NAMES[day];
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.d === day ? "true" : "false"); });
  }
  buttons.forEach(function (b) {
    b.setAttribute("aria-label", NAMES[b.dataset.d]);
    b.addEventListener("click", function () { draw(b.dataset.d); });
  });
  draw(now && BUSY[now.weekday] ? now.weekday : "Mon");

  // Loyalty card demo (nothing is stored or sent)
  var btn = document.getElementById("stamp-btn");
  var stamps = document.querySelectorAll("#stamps li");
  var count = document.getElementById("stamp-count");
  var n = 0;
  if (btn) {
    btn.addEventListener("click", function () {
      n = n >= stamps.length ? 0 : n + 1;
      stamps.forEach(function (li, i) { li.classList.toggle("on", i < n); });
      count.textContent = n === stamps.length ? "Card full · demo only, no reward is on offer" : n + " of " + stamps.length + " stamps · demo";
      btn.textContent = n === stamps.length ? "Start again" : "Try it: add a stamp";
    });
  }

  function label(h) { return h === 12 ? "12pm" : h > 12 ? (h - 12) + "pm" : h + "am"; }
  function clock(m) { return m === 1380 ? "11pm" : "10:30pm"; }
  function londonNow(date) {
    try {
      var parts = {};
      new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
        .formatToParts(date).forEach(function (p) { if (p.type !== "literal") parts[p.type] = p.value; });
      var h = parseInt(parts.hour, 10), mi = parseInt(parts.minute, 10);
      if (DAYS.indexOf(parts.weekday) < 0 || isNaN(h)) return null;
      return { weekday: parts.weekday, minutes: (h % 24) * 60 + mi };
    } catch (e) { return null; }
  }
})();

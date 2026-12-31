/* Abdelrahman Fawzy · portfolio
   Small, plain-JS touches: local clock, scroll reveals, reading progress,
   mobile index, and a graceful fallback for project screenshots that are
   not in the repo yet. */

(function () {
  "use strict";

  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- reveal on load (hero) ---- */
  requestAnimationFrame(function () {
    document.body.classList.add("ready");
  });

  /* ---- local time in Cairo ---- */
  var clock = document.getElementById("clock");
  if (clock) {
    var fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Cairo",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });
    var tick = function () {
      clock.textContent = fmt.format(new Date());
    };
    tick();
    setInterval(tick, 15000);
  }

  /* ---- year in the footer ---- */
  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  /* ---- screenshot slots: hide the placeholder once a real image loads ---- */
  var shots = document.querySelectorAll(".card__shot");
  Array.prototype.forEach.call(shots, function (shot) {
    var img = shot.querySelector("img");
    if (!img) return;

    var showPlaceholder = function () {
      shot.classList.add("is-empty");
    };
    var showImage = function () {
      shot.classList.remove("is-empty");
    };

    img.addEventListener("error", showPlaceholder);
    img.addEventListener("load", function () {
      if (img.naturalWidth > 0) {
        showImage();
      } else {
        showPlaceholder();
      }
    });

    if (img.complete) {
      if (img.naturalWidth > 0) {
        showImage();
      } else {
        showPlaceholder();
      }
    }
  });

  /* ---- scroll reveals ---- */
  var revealTargets = [];
  var sectionBodies = document.querySelectorAll(".section__body");
  Array.prototype.forEach.call(sectionBodies, function (body) {
    var children = body.children;
    Array.prototype.forEach.call(children, function (el) {
      if (el.classList.contains("reveal")) return;
      el.classList.add("reveal");
      revealTargets.push(el);
    });
  });

  var cards = document.querySelectorAll(".card");
  Array.prototype.forEach.call(cards, function (card, i) {
    card.classList.add("reveal");
    card.style.transitionDelay = (i % 2) * 90 + "ms";
    revealTargets.push(card);
  });

  if (!("IntersectionObserver" in window) || reduce) {
    Array.prototype.forEach.call(revealTargets, function (el) {
      el.classList.add("in");
    });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    Array.prototype.forEach.call(revealTargets, function (el) {
      io.observe(el);
    });
  }

  /* ---- reading progress ---- */
  var bar = document.getElementById("progressBar");
  if (bar) {
    var onScroll = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
      bar.style.width = pct.toFixed(2) + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
  }

  /* ---- mobile index ---- */
  var btn = document.querySelector(".menu-btn");
  var panel = document.getElementById("mobileNav");
  if (btn && panel) {
    var close = function () {
      btn.setAttribute("aria-expanded", "false");
      panel.hidden = true;
    };
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      if (open) {
        close();
      } else {
        btn.setAttribute("aria-expanded", "true");
        panel.hidden = false;
      }
    });
    Array.prototype.forEach.call(panel.querySelectorAll("a"), function (a) {
      a.addEventListener("click", close);
    });
    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }
})();

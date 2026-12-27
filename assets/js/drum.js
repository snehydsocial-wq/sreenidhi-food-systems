// The rolling drum of words. It turns one word, stops, turns one word, stops (owner, 27 December: like a bingo machine, never a long spin). It rolls with motion blur made from its own speed, and sleeps when it is off the screen.
// Without this script, or when the visitor asked for less motion, the words simply stand in a list.
(function () {
  if (!window.matchMedia || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var NS = "http://www.w3.org/2000/svg";
  document.querySelectorAll("[data-drum]").forEach(function (box, k) {
    var words = [].slice.call(box.children), n = words.length, HOLD = 1400, ROLL = 620, TURN = 1, STEP = 1.02; if (n < 3) return;
    var svg = document.createElementNS(NS, "svg"), f = document.createElementNS(NS, "filter"), g = document.createElementNS(NS, "feGaussianBlur"), id = "drum-blur-" + k;
    svg.setAttribute("width", 0); svg.setAttribute("height", 0); svg.setAttribute("aria-hidden", "true"); svg.style.position = "absolute";
    f.id = id; f.setAttribute("x", "-5%"); f.setAttribute("width", "110%"); f.setAttribute("y", "-20%"); f.setAttribute("height", "140%"); g.setAttribute("stdDeviation", "0 0"); f.appendChild(g); svg.appendChild(f); box.parentNode.appendChild(svg);
    box.classList.add("is-rolling");
    var from = 0, t0 = 0, seen = false, frame = 0, R = 0;
    function size() { R = parseFloat(getComputedStyle(box).fontSize) * 1.18; }
    function ease(x) { return x >= 1 ? 1 : x < .5 ? 4 * x * x * x : 1 - Math.pow(2 - 2 * x, 3) / 2; }
    function draw(pos, speed) { // speed: words per second
      for (var i = 0; i < n; i++) { var d = (((i - pos) % n) + n) % n; if (d > n / 2) d -= n; var a = d * STEP, on = Math.abs(a) < 1.5, c = Math.cos(a);
        words[i].style.visibility = on ? "visible" : "hidden"; if (on) { words[i].style.transform = "translateY(" + (Math.sin(a) * R).toFixed(2) + "px) scaleY(" + Math.max(.05, c).toFixed(3) + ")"; words[i].style.opacity = Math.pow(Math.max(0, c), 2.6).toFixed(3); } }
      var b = Math.min(R * .2, speed * R * .034); if (b > .4) { g.setAttribute("stdDeviation", "0 " + b.toFixed(1)); box.style.filter = "url(#" + id + ")"; } else box.style.filter = "";
    }
    function tick(now) { if (!seen) { frame = 0; return; } if (!t0) t0 = now; var t = now - t0;
      if (t < HOLD) draw(from, 0); else if (t < HOLD + ROLL) { var x = (t - HOLD) / ROLL, e = 1e-3; draw(from + ease(x) * TURN, (ease(x + e) - ease(x)) / e * TURN / (ROLL / 1000)); } else { from = (from + TURN) % n; t0 = now; draw(from, 0); }
      frame = requestAnimationFrame(tick); }
    size(); addEventListener("resize", function () { size(); draw(from, 0); }); draw(0, 0);
    new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; if (seen && !frame) { t0 = 0; frame = requestAnimationFrame(tick); } }).observe(box);
  });
})();

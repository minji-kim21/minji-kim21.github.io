// p5_day.js - target clicking w/ a shaky pointer (activity) + handwriting pictures (0% vs 100% shrink)

pages.day = {
  rail: "A day in their shoes",
  title: "A few minutes in their shoes",
  lede: "One short game and one comparison, each showing a small piece of what a day with Parkinson's can ask of a person.",
  info: [
    "These activities are a small glimpse, not the full experience. Parkinson's is different for everyone.",
    "In the game, you click small targets with a shaky pointer. Then you compare steady handwriting with handwriting that keeps shrinking."
  ],
  topic: "What did you notice during the activities? Which part would be hardest to keep up all day, and what would you need from others?",
  html: `

  ${picTasks()}

  <div class="panel"><span class="tag">Try it: steady hands</span>
    <h3>Click six targets as fast as you can</h3>
    <p>Try it with a steady pointer, then a tremor. The ring is your pointer. Click when it is on a red dot.</p>
    <div class="row"><button class="chip" id="m-steady" aria-pressed="true">Steady pointer</button><button class="chip" id="m-tremor" aria-pressed="false">Tremor pointer</button><button class="btn" id="armStart">Start</button><button class="btn ghost" id="armStop" hidden>Stop</button></div>
    <div id="arena"><div class="msg" id="armMsg">Press Start, then click each red dot.</div></div>
    <p class="result" id="armRes"></p>
  </div>

  <div class="panel"><span class="tag">Compare: handwriting</span>
    <h3>The same note, written two ways</h3>
    <p>Parkinson's can make writing small and crowded, and it often gets smaller as a sentence goes on. Here is the same note written two ways: the left stays the same size, and the right keeps shrinking until the end is hard to read.</p>
    <div class="grid g2">
      <div><p class="note"><b>0% shrink</b>: steady writing</p><div class="hand-preview"><img src="${PHOTOS.hand0}" alt="Handwritten note: Dear Dr. Neal, Thank you for the chocolates! The writing stays the same size."></div></div>
      <div><p class="note"><b>100% shrink</b>: writing that keeps shrinking</p><div class="hand-preview"><img src="${PHOTOS.hand100}" alt="The same note, but the second line gets smaller and smaller until the last words cannot be read."></div></div>
    </div>
    <p class="note">Can you read the end of the right-hand note? Someone unfamiliar with micrographia might assume the writer was careless, but forming each letter takes great effort.</p>
  </div>`,

  init: function (root) {
    // ---------- activity 1: click the targets ----------
    var arena = $("#arena", root);
    var cursor = document.createElement("div"); // the ring that follows the mouse
    cursor.className = "cur";
    cursor.style.display = "none";
    arena.append(cursor);

    var mode = "steady";   // "steady" or "tremor"
    var running = false;
    var target = null;     // x and y of the red dot
    var targetEl = null;
    var hits = 0, misses = 0;
    var startTime = 0;
    var mouse = { x: 100, y: 100 };  // where the real mouse is
    var results = {};                // saves time + misses for each mode
    var TOTAL = 6;                   // how many targets
    var animationId = 0;

    // how far the ring is pushed off by the tremor (only in tremor mode)
    function wobble(t) {
      if (mode !== "tremor") return { x: 0, y: 0 };
      return {
        x: 13 * (Math.sin(2 * Math.PI * 5 * t) + 0.5 * Math.sin(2 * Math.PI * 8.3 * t + 1)),
        y: 13 * (Math.cos(2 * Math.PI * 5 * t + 0.7) + 0.5 * Math.sin(2 * Math.PI * 7.1 * t))
      };
    }
    // where the ring really is = mouse + wobble
    function ringPos() {
      var w = wobble(performance.now() / 1000);
      return { x: mouse.x + w.x, y: mouse.y + w.y };
    }
    function moveRing() {
      var p = ringPos();
      cursor.style.left = p.x + "px";
      cursor.style.top = p.y + "px";
    }
    function loop() {
      moveRing();
      animationId = requestAnimationFrame(loop);
    }
    loop();

    function updateMouse(e) {
      var r = arena.getBoundingClientRect();
      mouse = { x: e.clientX - r.left - arena.clientLeft, y: e.clientY - r.top - arena.clientTop };
    }
    arena.addEventListener("pointerenter", function () { cursor.style.display = "block"; });
    arena.addEventListener("pointerleave", function () { cursor.style.display = "none"; });
    arena.addEventListener("pointermove", updateMouse);

    function newTarget() {
      if (targetEl) targetEl.remove();
      var w = arena.clientWidth, h = arena.clientHeight;
      target = { x: 30 + Math.random() * (w - 60), y: 30 + Math.random() * (h - 60) };
      targetEl = document.createElement("div");
      targetEl.className = "tgt";
      targetEl.style.left = target.x + "px";
      targetEl.style.top = target.y + "px";
      arena.insertBefore(targetEl, cursor);
    }

    // done = true if all targets were clicked, false if the person pressed stop
    function finish(done) {
      running = false;
      if (targetEl) { targetEl.remove(); targetEl = null; }
      $("#armStop", root).hidden = true;
      $("#armStart", root).hidden = false;
      $("#armMsg", root).style.display = "grid";
      if (!done) { $("#armMsg", root).textContent = "Stopped. Press Start to try again."; return; }

      var time = (performance.now() - startTime) / 1000;
      results[mode] = { time: time, misses: misses };
      $("#armMsg", root).textContent = "Done. Press Start to try again.";
      var text = (mode === "steady" ? "Steady pointer: " : "Tremor pointer: ") + time.toFixed(1) + " seconds, " + misses + " missed " + (misses === 1 ? "click" : "clicks") + ".";
      // if they did both modes, compare them
      if (results.steady && results.tremor) {
        text += " The tremor added " + (results.tremor.time - results.steady.time).toFixed(1) + " seconds and " + (results.tremor.misses - results.steady.misses) + " extra misses. Now imagine doing this for every button, key and handle in a day.";
      }
      $("#armRes", root).textContent = text;
    }

    $("#armStart", root).addEventListener("click", function () {
      running = true;
      hits = 0;
      misses = 0;
      startTime = performance.now();
      $("#armMsg", root).style.display = "none";
      $("#armStart", root).hidden = true;
      $("#armStop", root).hidden = false;
      $("#armRes", root).textContent = "";
      newTarget();
    });
    $("#armStop", root).addEventListener("click", function () { finish(false); });

    arena.addEventListener("pointerdown", function (e) {
      updateMouse(e);
      if (!running) return;
      var p = ringPos();
      var dist = Math.hypot(p.x - target.x, p.y - target.y);
      if (dist <= 21) {
        hits++;
        if (hits >= TOTAL) finish(true); else newTarget();
      } else {
        misses++;
      }
    });

    // steady / tremor buttons (cant change while running)
    ["steady", "tremor"].forEach(function (name) {
      $("#m-" + name, root).addEventListener("click", function () {
        if (running) return;
        mode = name;
        $("#m-steady", root).setAttribute("aria-pressed", String(name === "steady"));
        $("#m-tremor", root).setAttribute("aria-pressed", String(name === "tremor"));
      });
    });

    cleanups.push(function () { cancelAnimationFrame(animationId); });
  }
};

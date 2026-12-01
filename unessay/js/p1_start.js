// p1_start.js - first page. has the spiral drawing thing

pages.start = {
  rail: "Start here",
  title: "More than a tremor",
  lede: "Parkinson's disease affects how messages travel from the brain to the body. This guide is for students who know someone living with it, and anyone curious about it.",
  info: [
    "Most people picture a shaking hand. A tremor is only one part of Parkinson's.",
    "Start with the spiral, then turn the tremor on and trace it again."
  ],
  topic: "Before you start, what do you picture when you hear the word 'Parkinson's'? Where do you think that picture came from?",
  html: `
  <div class="hero-grid">
    <div>
      <h2>Trace the spiral</h2>
      <p>Neurologists, doctors who treat the brain, often ask people to draw spirals because the line shows how well the brain's signals reach the hand. Trace the dotted guide with your mouse or finger, then turn the tremor on and trace it again.</p>
      <div class="row">
        <button class="btn" id="tremorBtn" aria-pressed="false">Tremor: off</button>
        <button class="btn ghost" id="clearBtn">Clear</button>
      </div>
      <p class="note" id="spiralNote">The red line shows a tremor of about 5 shakes per second. Start drawing to clear it.</p>
      <div class="scores">
        <div class="score"><span>Steady trace</span><b id="sc-steady">–</b><span>closeness to guide</span></div>
        <div class="score"><span>With tremor</span><b id="sc-tremor">–</b><span>closeness to guide</span></div>
      </div>
    </div>
    <div class="spiral-wrap"><canvas id="spiral"></canvas></div>
  </div>

  <div class="fact"><b>The main idea.</b> Learning what happens inside the brain, and what an ordinary day can involve, makes it much easier to support someone.</div>

  <h2>Your route</h2>
  <ul class="journey">
    <li><a href="#what"><strong>1. What it is</strong><span>Numbers, a timeline and three myths.</span></a></li>
    <li><a href="#brain"><strong>2. Inside the brain</strong><span>How the brain sends the signal to move.</span></a></li>
    <li><a href="#symptoms"><strong>3. The part you cannot see</strong><span>Symptoms people notice, and ones they do not.</span></a></li>
    <li><a href="#day"><strong>4. A day in their shoes</strong><span>A steady-hands game and a handwriting comparison.</span></a></li>
    <li><a href="#treatment"><strong>5. What helps</strong><span>Treatments, helpers, and how to question a miracle headline.</span></a></li>
    <li><a href="#help"><strong>6. How to help</strong><span>Practice what to say and do.</span></a></li>
    <li><a href="#quiz"><strong>7. Check what you learned</strong><span>Six questions with explanations.</span></a></li>
  </ul>

  <p class="note">This guide is not medical advice. If you are worried about someone's health, talk to a trusted adult or a doctor.</p>`,

  init: function (root) {
    var canvas = $("#spiral", root);
    var ctx = canvas.getContext("2d");
    var strokes = [];        // lines the person drew. each one = { tremor: true/false, points: [] }
    var showExample = true;  // the red example line at the start
    var tremorOn = false;
    var current = null;      // the line being drawn rn
    var scores = {};

    // the dotted guide spiral. x and y go from 0 to 1 so it works at any size
    var N = 700;
    var guide = [];
    for (var i = 0; i < N; i++) {
      var angle = (i / (N - 1)) * Math.PI * 2 * 3.2;
      var radius = 0.035 + 0.43 * (angle / (Math.PI * 2 * 3.2));
      guide.push({ x: 0.5 + radius * Math.cos(angle), y: 0.5 + radius * Math.sin(angle) });
    }

    // fake tremor. wobbles about 5 times a sec. t = time in seconds
    function shake(t) {
      var a = 0.013;
      return {
        x: a * (Math.sin(2 * Math.PI * 5 * t) + 0.5 * Math.sin(2 * Math.PI * 8.3 * t + 1)),
        y: a * (Math.cos(2 * Math.PI * 5 * t + 0.7) + 0.5 * Math.sin(2 * Math.PI * 7.1 * t))
      };
    }

    // the red example = the guide + shaking
    var example = guide.map(function (g, i) {
      var j = shake(i * 0.018);
      return { x: g.x + j.x, y: g.y + j.y };
    });

    function resize() {
      var w = canvas.clientWidth || 400;
      var dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.height = Math.round(w * dpr);
      ctx.setTransform(canvas.width, 0, 0, canvas.height, 0, 0); // so we can draw w/ 0 to 1
      draw();
    }

    function drawLine(points) {
      ctx.beginPath();
      points.forEach(function (p, i) { if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
      ctx.stroke();
    }

    function draw() {
      var w = canvas.clientWidth || 400;
      ctx.clearRect(0, 0, 1, 1);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // dotted guide
      ctx.setLineDash([0.004, 0.012]);
      ctx.lineWidth = 3 / w;
      ctx.strokeStyle = cssVar("--muted");
      drawLine(guide);
      ctx.setLineDash([]);

      // red example
      if (showExample) {
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 3.5 / w;
        ctx.strokeStyle = cssVar("--tulip");
        drawLine(example);
        ctx.globalAlpha = 1;
      }

      // what the person drew. red = tremor, teal = steady
      strokes.forEach(function (s) {
        ctx.lineWidth = 3.5 / w;
        ctx.strokeStyle = s.tremor ? cssVar("--tulip") : cssVar("--signal");
        drawLine(s.points);
      });
    }

    // where the mouse is on the canvas (0 to 1). adds shake if tremor is on
    function getPoint(e) {
      var r = canvas.getBoundingClientRect();
      var p = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
      if (tremorOn) {
        var j = shake(performance.now() / 1000);
        p.x += j.x;
        p.y += j.y;
      }
      return p;
    }

    // score = how close the line was to the guide, 0 to 100
    function getScore(stroke) {
      if (stroke.points.length < 40) return null;
      var total = 0;
      stroke.points.forEach(function (p) {
        var best = 9;
        for (var i = 0; i < N; i += 2) {
          var dx = p.x - guide[i].x, dy = p.y - guide[i].y;
          var d = dx * dx + dy * dy;
          if (d < best) best = d;
        }
        total += Math.sqrt(best);
      });
      var avg = total / stroke.points.length;
      return Math.round(clamp(100 - (avg / 0.03) * 100, 0, 100));
    }

    canvas.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      if (showExample) {
        showExample = false;
        $("#spiralNote").textContent = tremorOn ? "Tremor is on. Trace the guide again." : "Trace the guide with a steady hand.";
      }
      current = { tremor: tremorOn, points: [getPoint(e)] };
      strokes.push(current);
      draw();
    });

    canvas.addEventListener("pointermove", function (e) {
      if (!current) return;
      current.points.push(getPoint(e));
      // only draw the newest little piece so its fast
      var pts = current.points;
      ctx.lineWidth = 3.5 / (canvas.clientWidth || 400);
      ctx.strokeStyle = current.tremor ? cssVar("--tulip") : cssVar("--signal");
      ctx.beginPath();
      ctx.moveTo(pts[pts.length - 2].x, pts[pts.length - 2].y);
      ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
      ctx.stroke();
    });

    function endStroke() {
      if (!current) return;
      var s = getScore(current);
      if (s !== null) {
        scores[current.tremor ? "tremor" : "steady"] = s;
        $("#sc-steady").textContent = scores.steady != null ? scores.steady : "–";
        $("#sc-tremor").textContent = scores.tremor != null ? scores.tremor : "–";
      }
      current = null;
    }
    canvas.addEventListener("pointerup", endStroke);
    canvas.addEventListener("pointercancel", endStroke);

    $("#tremorBtn", root).addEventListener("click", function (e) {
      tremorOn = !tremorOn;
      e.target.setAttribute("aria-pressed", String(tremorOn));
      e.target.textContent = "Tremor: " + (tremorOn ? "on" : "off");
    });

    $("#clearBtn", root).addEventListener("click", function () {
      strokes = [];
      showExample = false;
      draw();
      $("#spiralNote").textContent = "Cleared. Trace the guide again.";
    });

    window.addEventListener("resize", resize);
    cleanups.push(function () { window.removeEventListener("resize", resize); });
    resize();
  }
};

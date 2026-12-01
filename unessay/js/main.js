// main.js - small helpers, the additional info thing, the quiz thing, and switching between pages
// every other file just adds a page to the "pages" object below

// $ gets one thing, $$ gets all of em (as an array)
function $(sel, root) { return (root || document).querySelector(sel); }
function $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }

// true if the person turned animations off in their settings

// reads a css color like --tulip. canvas cant use var() so we need this
function cssVar(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }

// keeps a number between a min and max
function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }

// each page file puts its page in here. order = the order in the menu
var pages = {};
var order = ["start", "what", "brain", "symptoms", "day", "treatment", "help", "quiz"];

// stuff to undo when u leave a page (animations, listeners). pages push functions into this
var cleanups = [];


// ---------- additional info ----------
// each page has an "info" list. it shows as a button that opens a bullet list
function moreHTML(items) {
  return '<details class="more"><summary>Additional info</summary><ul>' +
    items.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul></details>";
}


// ---------- quiz thing ----------
// used for the real quiz, the "what would u do" part and the match the helper part
// questions look like { q: "question", ctx: "optional story", options: ["a","b"], right: 1, why: "explanation" }
// why can also be whys: [..] with one explanation per option
function quiz(box, questions, opts) {
  opts = opts || {};
  var i = 0;       // which question we're on
  var score = 0;

  function showQuestion() {
    if (i >= questions.length) { showEnd(); return; }
    var q = questions[i];
    var isLast = (i === questions.length - 1);

    var html = '<div class="qcard"><div class="qprog">' + (opts.label || "Question") + " " + (i + 1) + " of " + questions.length + "</div>";
    if (q.ctx) html += "<p>" + q.ctx + "</p>";
    html += "<h3>" + q.q + '</h3><div class="opts">';
    q.options.forEach(function (text) { html += '<button class="opt">' + text + "</button>"; });
    html += '</div><div class="feedback" hidden></div>';
    html += '<div><button class="btn next" hidden>' + (isLast ? "See result" : "Next") + "</button></div></div>";
    box.innerHTML = html;

    var buttons = $$(".opt", box);
    var feedback = $(".feedback", box);
    var next = $(".next", box);

    buttons.forEach(function (btn, n) {
      btn.addEventListener("click", function () {
        // lock all the buttons, show which one was right
        buttons.forEach(function (b, k) {
          b.disabled = true;
          if (k === q.right) b.classList.add("right");
        });
        var correct = (n === q.right);
        if (correct) score++; else btn.classList.add("wrong");
        var why = q.whys ? q.whys[n] : q.why;
        feedback.hidden = false;
        feedback.textContent = (correct ? "Good choice. " : "Not the best choice. ") + why;
        next.hidden = false;
        next.focus();
      });
    });
    next.addEventListener("click", function () { i++; showQuestion(); });
  }

  function showEnd() {
    var msg = opts.endText ? opts.endText(score, questions.length) : "";
    box.innerHTML = '<div class="final"><p class="qprog">' + (opts.endLabel || "Finished") + "</p><b>" + score + " / " + questions.length + "</b><p>" + msg + '</p><button class="btn ghost again">Try again</button></div>';
    $(".again", box).addEventListener("click", function () { i = 0; score = 0; showQuestion(); });
  }

  showQuestion();
}


// ---------- menu + switching pages ----------
function buildMenu() {
  var links = order.map(function (id) {
    return '<li><a href="#' + id + '">' + pages[id].rail + "</a></li>";
  }).join("");
  $("#rail").innerHTML = '<a class="brand" href="#start">More Than a Tremor</a>' +
    '<nav><ol>' + links + '</ol><ol class="extra"><li><a href="#about">About and sources</a></li></ol></nav>' +
    "<p>A guide for middle school students about Parkinson's disease.</p>";
}

// back / next buttons at the bottom
function pagerHTML(id) {
  var i = order.indexOf(id);
  if (i < 0) return "";
  var prev = order[i - 1];
  var next = order[i + 1];
  var html = '<div class="pager">';
  html += prev ? '<a class="prev" href="#' + prev + '"><span>Back</span><strong>' + pages[prev].rail + "</strong></a>" : "<span></span>";
  html += next ? '<a class="next" href="#' + next + '"><span>Next stop</span><strong>' + pages[next].rail + "</strong></a>"
               : '<a class="next" href="#about"><span>Finally</span><strong>About and sources</strong></a>';
  return html + "</div>";
}

// runs every time the # in the url changes
function showPage() {
  cleanups.forEach(function (f) { try { f(); } catch (e) {} });
  cleanups = [];

  var id = location.hash.slice(1) || "start";
  if (!pages[id]) id = "start";
  var page = pages[id];
  var main = $("#main");
  var n = order.indexOf(id);

  var html = '<div class="crumb">' + (n >= 0 ? "Stop " + (n + 1) + " of " + order.length : "Finally") + "</div>";
  html += '<h1>' + page.title + "</h1>";
  if (page.lede) html += '<p class="lede">' + page.lede + "</p>";
  if (page.info) html += moreHTML(page.info);
  html += page.html;
  if (page.topic) html += '<aside class="classq"><h2>Discuss in class</h2><p>' + page.topic + "</p></aside>";
  html += pagerHTML(id);
  main.innerHTML = html;

  document.title = (page.docTitle || page.rail) + " | More Than a Tremor";
  if (page.init) page.init(main);

  // mark the current page in the menus
  $$("#rail a").forEach(function (a) {
    if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });

  window.scrollTo(0, 0);
}

// called once at the very end of index.html
function start() {
  buildMenu();
  showPage();
  window.addEventListener("hashchange", showPage);
}

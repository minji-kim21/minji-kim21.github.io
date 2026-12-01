// p2_what.js - numbers, timeline, myth flip cards

var timeline = [
  { y: "1817", t: "The shaking palsy", d: "London doctor James Parkinson publishes An Essay on the Shaking Palsy, the first clear medical description of the disease, based on six case sketches." },
  { y: "Later 1800s", t: "It gets a name", d: "French neurologist Jean-Martin Charcot builds on Parkinson's work and separates the disease from other tremor disorders. He suggests the name Parkinson's disease, since patients are not always weak or shaky." },
  { y: "1960", t: "The missing chemical", d: "Herbert Ehringer and Oleh Hornykiewicz find very little dopamine in the striatum of people with Parkinson's. This was the first chemical clue." },
  { y: "1960s", t: "Levodopa", d: "Doctors start testing levodopa, which the brain turns into dopamine. It became the main treatment for symptoms and still is today." },
  { y: "Today", t: "Lab tests", d: "Researchers can test spinal fluid for tiny amounts of abnormal alpha-synuclein. It is still used mostly in research, and no single test can diagnose Parkinson's yet." }
];

// [myth, fact]
var myths = [
  ["It only affects older people.", "It usually starts in older people, but not always. About 10 to 20 percent notice symptoms before age 50, though estimates vary."],
  ["Everyone with Parkinson's has a tremor.", "Only about half of people with Parkinson's get a tremor."],
  ["You can catch it.", "Parkinson's is not contagious. The exact cause is unknown, but family history and things in the environment may raise the risk."]
];

// builds the html for the timeline buttons and the flip cards
var timelineButtons = timeline.map(function (e, i) {
  return '<button aria-pressed="' + (i === 0) + '" data-i="' + i + '">' + e.y + "</button>";
}).join("");

var mythCards = myths.map(function (m, i) {
  return '<button class="flip" aria-pressed="false" data-i="' + i + '"><div class="front"><small>Myth</small><div class="q">' + m[0] + '</div></div>' +
    '<div class="back"><small>Fact</small><div>' + m[1] + "</div></div></button>";
}).join("");

pages.what = {
  rail: "What it is",
  title: "What is Parkinson's disease?",
  lede: "Parkinson's is a condition of the brain that slowly gets worse over time. Cells that make a chemical called dopamine stop working and die. This changes how a person moves, and it can also affect sleep, mood and digestion.",
  info: [
    "Parkinson's is a slowly worsening condition of the brain.",
    "Dopamine helps the brain control movement, so people experience slowness, stiffness and sometimes a tremor.",
    "More than 8.5 million people had Parkinson's in 2019, and more than 120,000 live with it in Canada."
  ],
  topic: "Which of the three myths surprised you most? Why do you think it is so common?",
  html: `
  <h2>How many people?</h2>
  <div class="stats">
    <div class="stat"><b>8.5 million+</b><span>people worldwide in 2019. The number has doubled in 25 years.</span></div>
    <div class="stat"><b>120,000+</b><span>people in Canada. It is expected to pass 150,000 by 2034.</span></div>
    <div class="stat"><b>1.5×</b><span>Men are about 1.5 times more likely than women to get Parkinson's. About 57% of Canadians with it are male.</span></div>
  </div>

  ${picBook()}

  <h2>200 years in five stops</h2>
  <div class="panel"><span class="tag">Try it</span>
    <h3>Click a year</h3>
    <div class="tl-scroll" id="tl">${timelineButtons}</div>
    <div class="card tl-detail" id="tlDetail"></div>
  </div>

  <h2>Three myths, tested</h2>
  <p class="note">Click a card to flip it.</p>
  <div class="grid g3">${mythCards}</div>`,

  init: function (root) {
    // timeline: show the clicked year
    function showYear(i) {
      var e = timeline[i];
      $("#tlDetail", root).innerHTML = "<h3>" + e.y + ": " + e.t + '</h3><p>' + e.d + "</p>";
      $$("#tl button", root).forEach(function (b, j) { b.setAttribute("aria-pressed", String(i === j)); });
    }
    $$("#tl button", root).forEach(function (b) {
      b.addEventListener("click", function () { showYear(Number(b.dataset.i)); });
    });
    showYear(0);

    // flip cards
    $$(".flip", root).forEach(function (card) {
      card.addEventListener("click", function () {
        var flipped = card.getAttribute("aria-pressed") === "true";
        card.setAttribute("aria-pressed", String(!flipped));
      });
    });
  }
};

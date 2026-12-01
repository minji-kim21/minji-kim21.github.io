// p3_brain.js - the signal line pic + the cell clumping steps

// the 4 steps for the cell part. [title, text, alt text for the picture]
var cellSteps = [
  ["A healthy cell", "Alpha-synuclein is a protein in nerve cells. In a healthy cell, it moves around freely.", "A nerve cell with a few small green proteins spread out inside it."],
  ["A protein misfolds", "In Parkinson's, some alpha-synuclein changes shape and becomes sticky. Why this happens is not yet known.", "The same cell, but some of the proteins have turned red."],
  ["The proteins gather", "The sticky proteins stick together in one spot.", "The red proteins have moved close together in the middle of the cell."],
  ["A Lewy body forms", "The clump becomes a Lewy body, found in damaged brain cells. These cells die, so less dopamine and less of the message gets through. It is not yet clear how Lewy bodies affect the disease.", "The red proteins are packed inside a round grey clump, with a few green proteins left outside it."]
];

var cellStepButtons = cellSteps.map(function (s, i) {
  return '<button class="chip" aria-pressed="' + (i === 0) + '" data-i="' + i + '">' + (i + 1) + ". " + s[0] + "</button>";
}).join("");

// one line caption under each picture
var cellCaps = ["A healthy cell, with the protein spread out.", "Some of the protein changes shape (red).", "The changed protein gathers together.", "The clump becomes a Lewy body."];

pages.brain = {
  rail: "Inside the brain",
  title: "Inside the brain",
  lede: "To move, the brain sends a command and releases the brakes that hold the body still. Dopamine helps release them, so when it runs low, movement becomes slower and smaller.",
  info: [
    "Dopamine cells in the substantia nigra send dopamine to the striatum, which works like a gate for movement.",
    "By the time symptoms appear, most people have lost 60 to 80 percent or more of these cells. Researchers do not know why Lewy bodies, clumps of alpha-synuclein, form. It is no one's fault."
  ],
  topic: "Parkinson's is no one's fault. How might knowing that change the way people talk about the illness, or about the person who has it?",
  html: `
  <h2>The signal line</h2>
  <p>The substantia nigra, in the midbrain, makes dopamine and sends it to the striatum, which helps decide which movements go ahead. This simplified model helps explain why movement becomes slow and small.</p>
  ${picBrain()}
  <h2>What goes wrong inside a cell</h2>
  <div class="panel"><span class="tag">Try it</span>
    <h3>Step through one dopamine cell</h3>
    <div class="stepper" id="synSteps">${cellStepButtons}</div>
    <figure class="pic"><img id="cellpic" src="" alt=""><figcaption id="cellnote"></figcaption></figure>
    <div class="card" id="synText"></div>
  </div>

  <h2>Why does it start?</h2>
  <p>For most people there is no single known cause. It usually occurs in older people, and family history, air pollution, pesticides and solvents may raise the risk. It is not a punishment or a sign of weakness.</p>

  <h2>It starts before the shaking</h2>
  <p>Depression and anxiety may start in the early stage, even before movement problems, so Parkinson's can be hard to spot at first.</p>`,

  init: function (root) {
    // each step just swaps the picture, no moving
    var pics = [PHOTOS.cell1, PHOTOS.cell2, PHOTOS.cell3, PHOTOS.cell4];
    function showStep(step) {
      $$("#synSteps button", root).forEach(function (b, j) { b.setAttribute("aria-pressed", String(j === step)); });
      $("#synText", root).innerHTML = "<h3>" + cellSteps[step][0] + '</h3><p>' + cellSteps[step][1] + "</p>";
      var img = $("#cellpic", root);
      img.src = pics[step];
      img.alt = cellSteps[step][2];
      $("#cellnote", root).textContent = cellCaps[step];
    }
    $$("#synSteps button", root).forEach(function (b) {
      b.addEventListener("click", function () { showStep(Number(b.dataset.i)); });
    });
    showStep(0);
  }
};

// p4_symptoms.js - the iceberg. click a symptom to read about it

// each symptom = [id, name, description]. 3 groups: above the water, at the line, below
var symptoms = {
  above: [
    ["tremor", "Tremor", "A rhythmic shake. It is the symptom most people picture, but only about half of people with Parkinson's get one."],
    ["slow", "Slowness", "This is known as bradykinesia. Movements get slower and smaller, so buttoning a shirt or getting out of a chair takes more effort and time."],
    ["stiff", "Stiffness", "Muscles feel tight. Stiffness (rigidity) is one of the common movement symptoms, along with slowness and tremor."],
    ["balance", "Balance and falls", "Balance problems usually appear later in the disease and raise the risk of falls, so hazards like a cluttered floor can be dangerous."]
  ],
  line: [
    ["voice", "Quiet voice", "The voice can get soft and sometimes hoarse. The medical term is hypophonia."],
    ["mask", "Masked face", "The term for this is hypomimia. Slow, stiff face muscles can make the face look blank or serious, so the person can seem bored or unfriendly when they are not."],
    ["write", "Small handwriting", "It is called micrographia. Writing gets small and crowded because of slowness of movement."],
    ["steps", "Freezing", "Some people feel stuck in place, especially when starting a step. It can also raise the risk of falls."]
  ],
  below: [
    ["gut", "Digestive problems", "Digestive problems, such as constipation, often develop over time."],
    ["sleep", "Sleep problems", "Sleep problems are common, such as trouble staying asleep."],
    ["mood", "Low mood and anxiety", "Depression and anxiety can start early, even before movement problems. They are part of the condition, not a weakness."]
  ]
};

pages.symptoms = {
  rail: "The part you cannot see",
  title: "The part you cannot see",
  lede: "Movement symptoms get the most attention, but many are hidden.",
  info: [
    "Parkinson's can be pictured as an iceberg. Above the water are the symptoms everyone notices: tremor, slowness and stiffness.",
    "At the waterline are symptoms people see but often misread, like a quiet voice, a masked face or small handwriting.",
    "Below the water are hidden symptoms such as digestive and sleep problems, and low mood or anxiety.",
    "No one has all of them, and only about half of people get a tremor."
  ],
  topic: "Why might invisible symptoms be harder for others to understand than a tremor? Can you think of another condition like that?",
  html: `
  <h2>The iceberg</h2>
  <div class="panel"><span class="tag">Try it</span><h3>Click a symptom to read about it</h3>
    <div class="berg">
      <div class="zone-band above"><h3>Everyone notices these</h3><p>The movement symptoms most people think of first.</p><div id="z-above"></div></div>
      <div class="zone-band line"><h3>Seen, but often misread</h3><p>People notice these but may guess the wrong reason.</p><div id="z-line"></div></div>
      <div class="zone-band below"><h3>Hidden below the surface</h3><p>Often invisible to everyone but the person. Some start before any movement problem.</p><div id="z-below"></div></div>
    </div>
    <div class="symdetail" id="symdetail"><h3>Pick a symptom</h3><p>Everyone has a different mix of symptoms, and they can change from day to day.</p></div>
  </div>
  <div class="fact"><b>Not the same for everyone.</b> Only about half of people get a tremor.</div>
  ${picFaces()}
  <h2>Why this matters for the people around them</h2>
  <p>Hidden or misread symptoms can leave a person explaining themselves constantly. A quiet voice gets mistaken for shyness and a blank face for boredom. Knowing the science helps people avoid wrong assumptions.</p>`,

  init: function (root) {
    var detail = $("#symdetail", root);

    // make a button for every symptom and put it in its zone
    ["above", "line", "below"].forEach(function (zone) {
      symptoms[zone].forEach(function (s) {
        var btn = document.createElement("button");
        btn.className = "chip sym";
        btn.type = "button";
        btn.setAttribute("aria-pressed", "false");
        btn.textContent = s[1];
        btn.addEventListener("click", function () {
          $$(".sym", root).forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
          btn.setAttribute("aria-pressed", "true");
          detail.innerHTML = "<h3>" + s[1] + '</h3><p>' + s[2] + "</p>";
        });
        $("#z-" + zone, root).append(btn);
      });
    });
  }
};

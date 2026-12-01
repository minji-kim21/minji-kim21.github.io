// p6_treatment.js - what helps, match the helper game, headline checklist

// the match game. same 4 options every time. right = number of the correct one (starts at 0)
var helpers = ["Physiotherapist", "Speech-language pathologist", "Occupational therapist", "Neurologist"];
var matchQuestions = [
  { q: "Her voice has become so quiet that classmates keep asking her to repeat herself.", options: helpers, right: 1, why: "A speech-language pathologist works on voice volume, clarity and swallowing." },
  { q: "He wants to walk more steadily and lower his risk of falling.", options: helpers, right: 0, why: "A physiotherapist designs exercise for strength, balance and walking." },
  { q: "Buttoning shirts, cooking and getting dressed have become hard.", options: helpers, right: 2, why: "An occupational therapist finds new ways and tools to do daily tasks." }
];

pages.treatment = {
  rail: "What helps",
  title: "What helps",
  lede: "There is no cure yet, but treatments can reduce symptoms and help people stay active. This page covers treatments, helpers, and how to question a miracle headline.",
  info: [
    "Levodopa is the main medicine. The brain turns it into dopamine, but it does not replace lost nerve cells.",
    "Exercise is proven to ease symptoms and can slow progression. Deep brain stimulation is usually considered after medicines stop working well, and it does not cure the disease.",
    "A physiotherapist, speech-language pathologist and occupational therapist each help with different challenges.",
    "Before sharing a miracle headline, ask the four questions below."
  ],
  topic: "How would you check a headline like 'Weight-loss drug cures Parkinson's' before sharing it?",
  html: `
  <h2>What helps today</h2>
  <div class="grid g3">
    <div class="card"><h3>Medicine</h3><p>Levodopa is the main medicine. It eases movement symptoms but does not replace the nerve cells that were lost. It is taken with carbidopa so more of it reaches the brain.</p></div>
    <div class="card"><h3>Movement</h3><p>Regular exercise eases symptoms and can slow progression. A physical therapist who knows Parkinson's is recommended.</p></div>
    <div class="card"><h3>Deep brain stimulation</h3><p>Electrical pulses adjust abnormal brain signals. It is usually considered once medicines stop working well. It can help movement symptoms but does not cure the disease.</p></div>
  </div>

  ${picTreatments()}

  <div class="panel"><span class="tag">Try it</span><h3>Match the challenge to the helper</h3><div id="match"></div></div>

  <h2>Before you share a miracle headline</h2>
  <div class="fact"><ol>
    <li>Was it tested in people, or only in mice or cells?</li>
    <li>Was there a placebo group to compare with?</li>
    <li>Did it improve symptoms for a while, or slow the disease itself?</li>
    <li>Was it published and checked by other scientists, or only announced?</li>
  </ol></div>`,

  init: function (root) {
    quiz($("#match", root), matchQuestions, {
      label: "Challenge",
      endText: function () { return "Many people with Parkinson's work with several of these helpers, because the condition affects many parts of life."; }
    });
  }
};

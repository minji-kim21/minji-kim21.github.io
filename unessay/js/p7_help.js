// p7_help.js - how to help. 3 habits, stats, what would u do game, words table

// what would u do. right = number of the best answer (0 is the first one)
// whys = a different explanation for each answer
var situations = [
  {
    ctx: "Your grandfather pauses in the middle of a sentence. His voice is soft, and the kitchen is loud.",
    q: "What helps most?",
    options: ["Finish his sentence so he does not have to struggle.", "Say, \"Speak up, Grandpa!\"", "Move somewhere quieter, face him and wait."],
    right: 2,
    whys: ["It feels kind, but it takes the conversation away from him.", "He may think he is already speaking loudly. A quiet voice is a symptom, not a choice.", "A softer voice is common. Less noise, a clear view of his face and patience all help."]
  },
  {
    ctx: "You are telling your aunt a long story. Her face stays blank and she hardly reacts.",
    q: "How do you read that?",
    options: ["She is bored, so wrap it up.", "Keep going, then ask her what she thought.", "Ask, \"Why are you so serious?\""],
    right: 1,
    whys: ["A masked face can hide strong feelings. A blank look does not mean she is not interested.", "Her face might not show it, but asking her opinion lets her answer in words.", "She likely cannot control her expression, so the question may hurt."]
  },
  {
    ctx: "A classmate copies a shaking hand and laughs. Someone nearby has a grandparent with Parkinson's.",
    q: "What is the best response?",
    options: ["Laugh along to avoid an awkward moment.", "Say calmly, \"That's not funny. My friend's grandpa lives with that.\" Then share one fact.", "Say nothing and walk away."],
    right: 1,
    whys: ["Laughing tells everyone the joke is fine.", "A calm, short answer that does not embarrass the classmate usually works best.", "It avoids a fight, but the joke is still left standing."]
  }
];

pages.help = {
  rail: "How to help",
  title: "How to help",
  lede: "Good support is mostly small, practical choices that make more sense once you know what is happening in the brain and body.",
  info: [
    "You do not need to be a doctor to help. Give extra time, move somewhere quieter if their voice is soft, do not assume a blank face means boredom, and ask before you help.",
    "In a report using 2010 and 2011 data, 43% of Canadian adults with Parkinson's living at home felt embarrassed because of the condition, and 19% said others avoided them.",
    "Work through the three situations below, then think of one small thing you could do this week."
  ],
  topic: "What is one small thing you could do this week to make someone's day easier or help classmates understand Parkinson's?",
  html: `
  <h2>Three habits</h2>
  <div class="grid g3">
    <div class="card"><h3>Give time</h3><p>Slowness is part of the condition, and rushing makes things harder. Wait, and do not finish their sentences.</p></div>
    <div class="card"><h3>Include them</h3><p>Talk to the person, not over them, and keep inviting them. Short, flexible visits work well, since some days are harder.</p></div>
    <div class="card"><h3>Ask first</h3><p>Say "Would you like a hand?" Everyone's symptoms and tricks are different, and they know what works for them.</p></div>
  </div>

  ${picListening()}

  <h2>How people feel</h2>
  <p>A 2014 report, using 2010 and 2011 data, looked at the social experiences of Canadian adults with Parkinson's who live at home.</p>
  <p class="note">Felt embarrassed because of the condition: <b>43%</b></p><progress value="43" max="100"></progress>
  <p class="note">Felt others were uncomfortable with them: <b>28%</b></p><progress value="28" max="100"></progress>
  <p class="note">Felt others avoided them: <b>19%</b></p><progress value="19" max="100"></progress>

  <div class="panel"><span class="tag">Try it</span><h3>What would you do?</h3><p class="note">Pick the response you think helps most.</p><div id="scen"></div></div>

  <h2>Words that help</h2>
  <table class="swap"><thead><tr><th>Instead of</th><th>Try</th></tr></thead><tbody>
    <tr><td>"He suffers from Parkinson's."</td><td>"He lives with Parkinson's."</td></tr>
    <tr><td>"Hurry up!"</td><td>"Take your time. There's no rush."</td></tr>
    <tr><td>"You look bored."</td><td>"I can't tell what you're thinking. What do you think?"</td></tr>
  </tbody></table>

  <h2>If someone close to you has Parkinson's</h2>
  <p>It is normal to feel worried, sad or frustrated. Talk to a trusted adult, a school counsellor or a doctor. These groups have information for families:</p>
  <ul class="src">
    <li><a href="https://www.parkinson.ca" target="_blank" rel="noopener">Parkinson Canada</a> has information and support groups.</li>
    <li><a href="https://www.parkinson.org" target="_blank" rel="noopener">Parkinson's Foundation</a> has guides on symptoms.</li>
    <li><a href="https://www.michaeljfox.org" target="_blank" rel="noopener">The Michael J. Fox Foundation</a> explains current research.</li>
  </ul>`,

  init: function (root) {
    quiz($("#scen", root), situations, {
      label: "Situation",
      endText: function (score) {
        return score >= 3 ? "You are well on your way to being a supportive friend." : "Go back over the explanations above. Patience and asking first are the main habits.";
      }
    });
  }
};

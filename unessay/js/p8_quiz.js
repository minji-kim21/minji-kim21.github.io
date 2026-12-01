// p8_quiz.js - the final quiz. 6 questions
// right = number of the correct option (0 = first). why = shown after they answer

var quizQuestions = [
  { q: "Which chemical messenger is mainly lost in Parkinson's?", options: ["Insulin", "Dopamine", "Adrenaline", "Melatonin"], right: 1, why: "The dopamine-making cells in the substantia nigra die, so there is less dopamine to help control movement." },
  { q: "By the time symptoms appear, about how many dopamine-making cells have most people lost?", options: ["5 to 10 percent", "20 to 30 percent", "60 to 80 percent or more", "Almost none"], right: 2, why: "Symptoms usually show up only after a large share of these cells are gone." },
  { q: "True or false: everyone with Parkinson's develops a tremor.", options: ["True", "False"], right: 1, why: "Roughly half of people with Parkinson's get a tremor, so many never do." },
  { q: "Which of these can show up before movement problems?", options: ["Feeling low or anxious", "Hair loss", "Poor eyesight", "Sore throat"], right: 0, why: "Depression and anxiety can appear in the early stage, sometimes before any movement problems." },
  { q: "Which of these is a proven way to help with Parkinson's symptoms?", options: ["Exercise", "Cold showers", "Extra sleep only", "Staying inside"], right: 0, why: "Exercise is proven to help, and a physical therapist who knows Parkinson's can build a plan." },
  { q: "A person with Parkinson's talks softly in a noisy room. What helps most?", options: ["Ask them to repeat it loudly", "Move somewhere quieter, face them and give them time", "Finish their sentences", "Talk louder yourself"], right: 1, why: "A softer voice is a symptom. Less noise and some patience make it easier for both of you." }
];

pages.quiz = {
  rail: "Check what you learned",
  title: "Check what you learned",
  lede: "Let's check your knowledge!",
  info: [
    "You will see six questions, one at a time, each with a short explanation.",
    "Do not worry about missing a few. The explanations are part of the learning."
  ],
  html: `<div id="quizbox"></div>`,
  init: function (root) {
    quiz($("#quizbox", root), quizQuestions, {
      label: "Question",
      endLabel: "Your score",
      endText: function (score, total) {
        if (score === total) return "Perfect score. You could teach this to a friend.";
        if (score >= 4) return "Good work. Look over the explanations for the ones you missed, then share what you learned.";
        return "A good start. Go back through the pages and try again.";
      }
    });
  }
};

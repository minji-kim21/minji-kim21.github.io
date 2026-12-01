// sources.js - the reference list (APA 7). all in one place
// only the about page uses this. edit the sources here
// kinds: web (default) | journal | daily
// date is written like APA wants it: "2023, August 9" or "n.d."

var sources = {
  goetz: { kind: "journal", author: "Goetz, C. G.", date: "2011", title: "The history of Parkinson's disease: Early clinical descriptions and neurological therapies", journal: "Cold Spring Harbor Perspectives in Medicine", vol: "1", issue: "1", article: "a008862", url: "https://doi.org/10.1101/cshperspect.a008862" },
  medxpress: { author: "Medical Xpress.", date: "2026, September", title: "Atlas of the brain's striatum could guide researchers to new drug treatments", url: "https://medicalxpress.com/news/2026-09-atlas-brain-striatum-drug-treatments.html" },
  mayo: { author: "Mayo Clinic.", date: "2023, October 13", title: "Parkinson's test (a-synuclein seed amplification assay)", url: "https://www.mayoclinic.org/tests-procedures/parkinsons-testing-alpha-synuclein-seed-amplification/about/pac-20556191" },
  mjf: { author: "Michael J. Fox Foundation for Parkinson's Research.", date: "n.d.", title: "Early-onset Parkinson's disease", retrieved: true, url: "https://www.michaeljfox.org/early-onset-parkinsons-disease" },
  ninds: { author: "National Institute of Neurological Disorders and Stroke.", date: "2026, July 23", title: "Parkinson's disease", site: "National Institutes of Health", retrieved: true, url: "https://ninds.nih.gov/current-research/focus-disorders/parkinsons-disease-research/parkinsons-disease-challenges-progress-and-promise" },
  canada: { author: "Parkinson Canada.", date: "2025, November", title: "Understanding the reality", retrieved: true, url: "https://www.parkinson.ca/the-reality/" },
  essay: { author: "Parkinson, J.", date: "1817", title: "An essay on the shaking palsy", site: "Christie's", url: "https://www.christies.com/en/lot/lot-6564101" },
  pf: { author: "Parkinson's Foundation.", date: "n.d.", title: "Movement symptoms", retrieved: true, url: "https://www.parkinson.org/understanding-parkinsons/movement-symptoms" },
  statcan: { kind: "daily", author: "Statistics Canada.", date: "2014, November 19", title: "Parkinson's disease: Prevalence, diagnosis and impact", journal: "The Daily", url: "https://www150.statcan.gc.ca/n1/daily-quotidien/141119/dq141119b-eng.pdf" },
  wikihow: { author: "wikiHow.", date: "n.d.", title: "How to have a conversation with an elderly person", url: "https://www.wikihow.com/Have-a-Conversation-With-an-Elderly-Person" },
  who: { author: "World Health Organization.", date: "2023, August 9", title: "Parkinson disease", retrieved: true, url: "https://www.who.int/news-room/fact-sheets/detail/Parkinson-disease" }
};

// alphabetical by author, the way APA wants it
var sourceOrder = ["goetz", "mayo", "mjf", "ninds", "canada", "pf", "statcan", "who"];
var imageOrder = ["medxpress", "essay", "wikihow"];

// builds one reference as html (titles are italic like APA)
function apaRef(s) {
  var end = /[?!]$/.test(s.title) ? "" : ".";
  var out = s.author + " (" + s.date + "). ";
  if (s.kind === "journal") {
    out += s.title + ". <i>" + s.journal + ", " + s.vol + "</i>(" + s.issue + "), Article " + s.article + ". " + s.url;
  } else if (s.kind === "daily") {
    out += s.title + ". <i>" + s.journal + "</i>. " + s.url;
  } else {
    out += "<i>" + s.title + "</i>" + (s.extra ? " [" + s.extra + "]" : "") + end + " ";
    if (s.site) out += s.site + ". ";
    out += s.url;
  }
  return out;
}

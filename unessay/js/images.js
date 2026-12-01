// images.js - every picture on the site. all of them are image files turned into base64 (see photos.js + make_photos.py)
// each function gives back html for one picture. pages call them like ${picBrain()}







// a real picture in APA figure style: bold number, italic title, picture, then a Note line.
// src comes from photos.js, tall = skinnier box for portrait pics
function photo(src, alt, caption, tall) {
  return '<figure class="pic' + (tall ? " tall" : "") + '"><img src="' + src + '" alt="' + alt + '"><figcaption>' + caption + "</figcaption></figure>";
}

// 1817 title page (what page)
function picBook() {
  return photo(PHOTOS.book, "Title page of An Essay on the Shaking Palsy by James Parkinson, printed in London in 1817.", "The title page of James Parkinson's 1817 essay.", true);
}

// labelled brain (brain page)
function picBrain() {
  return photo(PHOTOS.brain, "Side view of a brain with labelled parts, including the striatum in green and the substantia nigra in pink, plus the thalamus, subthalamic nucleus and globus pallidus.", "Dopamine travels from the substantia nigra (pink) to the striatum (green).");
}

// hand drawn: faces (symptoms page)
function picFaces() {
  return photo(PHOTOS.faces, "Hand-drawn smiling blue face labelled what they feel: happy, interested. An arrow points to a flat pink face labelled what it can look like: blank, bored.", "A masked face can hide how a person feels.");
}

// hand drawn: everyday jobs (day page)
function picTasks() {
  return photo(PHOTOS.tasks, "Hand-drawn pictures labelled buttoning, pouring a drink, turning a key and writing.", "Everyday tasks can take extra time and effort.");
}

// hand drawn: treatments (treatment page)
function picTreatments() {
  return photo(PHOTOS.treat, "Hand-drawn pictures of a pill labelled Medicine, a stick figure labelled Exercise, and a head with a dotted line to a small box labelled Brain stimulation.", "Medicine, exercise and deep brain stimulation help with symptoms.");
}

// two people talking (help page)
function picListening() {
  return photo(PHOTOS.talk, "Illustration of a younger woman and an older woman sitting on a couch, facing each other and talking.", "Face the person, cut the noise and wait.");
}

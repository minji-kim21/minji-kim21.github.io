// p9_about.js - last page. plain text plus one download link (documentation.pdf)
// the sources list comes from sources.js (shown as plain text, not links)

function aboutSourceList(ids) {
  return ids.map(function (id) {
    var s = sources[id];
    return "<li>" + apaRef(s) + "</li>";
  }).join("");
}

pages.about = {
  rail: "About and sources",
  docTitle: "About and sources",
  title: "About this project",
  html: `<div class="about">
  <h2>Audience</h2>
  <p>Middle school students, especially ones who have a family member or someone close to them living with Parkinson's disease.</p>
  <h2>Purpose</h2>
  <p>To explain what Parkinson's disease is, what it does to the brain, and how it affects everyday life, so students know how to support someone.</p>
  <h2>Genre</h2>
  <p>An interactive web guide intended to help students understand the disease easily, with activities and discussion questions. The drawings and handwriting were done by hand for this project. Three pictures come from other places and are listed in the references.</p>
  <h2>References</h2>
  <ul class="src">${aboutSourceList(sourceOrder)}</ul>
  <h2>Image references</h2>
  <ul class="src">${aboutSourceList(imageOrder)}</ul>
  <h2>Documentation</h2>
  <p>The full documentation for this project is available as a PDF.</p>
  <p><a id="docLink" href="${DOC_FILE.indexOf("data:") === 0 ? "#about" : DOC_FILE}" download="documentation.pdf">Download documentation (PDF)</a></p>
  </div>`,
  init: function (root) {
    // the single-file version holds the pdf as base64, so turn it into a real file when the link is clicked
    var link = $("#docLink", root);
    if (DOC_FILE.indexOf("data:") !== 0) return;
    link.addEventListener("click", function (e) {
      e.preventDefault();
      var bin = atob(DOC_FILE.split(",")[1]);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var blob = new Blob([bytes], { type: "application/pdf" });
      // normal browsers: save as a real file. inside the claude.ai viewer plain downloads are blocked, so use its save instead
      function plainSave() {
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "documentation.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      }
      if (window.claude && window.claude.use) {
        window.claude.use("downloads").then(function (d) {
          if (!d) return plainSave();
          return d.save({ filename: "documentation.pdf", data: blob });
        }).catch(function () {});
      } else {
        plainSave();
      }
    });
  }
};

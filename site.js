// Loads the Markdown file named in <main data-source="..."> and shows it on the page.
// You normally never need to edit this file: edit the files in the content/ folder instead.

(function () {
  const main = document.querySelector("main");
  const source = main.dataset.source;

  // Highlight the current page in the menu
  const here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach(function (a) {
    if (a.getAttribute("href") === here) a.classList.add("active");
  });

  // Footer year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  fetch(source + "?v=" + Date.now())
    .then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    })
    .then(function (md) {
      main.innerHTML = marked.parse(md);

      // Open outside links in a new tab
      main.querySelectorAll("a[href^='http']").forEach(function (a) {
        a.target = "_blank";
        a.rel = "noopener";
      });

      if (main.classList.contains("page-projects")) makeProjectCards(main);
    })
    .catch(function () {
      main.innerHTML =
        "<p>Couldn't load <code>" + source + "</code>. " +
        "If you opened this file by double-clicking it, run a local server instead (see README).</p>";
    });

  // Every "## Heading" on the Projects page, plus everything under it, becomes a card.
  function makeProjectCards(root) {
    const nodes = Array.from(root.childNodes);
    let card = null;
    nodes.forEach(function (node) {
      if (node.nodeName === "H2") {
        card = document.createElement("article");
        card.className = "project";
        root.insertBefore(card, node);
      }
      if (card) card.appendChild(node);
    });
  }
})();

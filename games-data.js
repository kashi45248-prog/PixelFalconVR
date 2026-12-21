/* ============================================================
   PixelFalconVR — GAMES DATABASE
   ------------------------------------------------------------
   HOW TO ADD A NEW GAME (3 steps, no other files to touch):
   1. Copy one of the objects below, paste it at the end of the
      GAMES array (before the closing ];), and fill in the fields.
   2. Copy game-template.html to <slug>.html (e.g. "bull-riding.html")
      and replace the ALL-CAPS placeholders.
   3. Add the new page URL to sitemap.xml (copy a <url> block).
   The homepage carousel below renders automatically from this file.
   ============================================================ */
const GAMES = [
  {
    slug: "neon-katana",                    // = neon-katana.html
    title: "Neon Katana",
    genre: "VR rhythm game",                // shown on the card
    tagline: "Slice neon blocks to the beat with dual glowing katanas.",
    status: "live",                         // "live" | "coming-soon"
    storeUrl: "https://www.meta.com/experiences/neon-katana/1255286791011725/",
    image: "images/neon-katana-logo.png",
    keywords: "vr rhythm game, games like beat saber, katana vr game, vr slicing game"
  },
  {
    slug: "spirit-sweep",                   // = spirit-sweep.html
    title: "Spirit Sweep VR",
    genre: "VR ghost-hunting game",
    tagline: "Enter the haunting. Wield the relic. Purge the estate.",
    status: "live",
    storeUrl: "https://www.meta.com/experiences/app/1299649689908768/",
    image: "images/spirit-sweep-icon.png",
    keywords: "vr ghost hunting game, vr horror game, ghost cleaning vr, meta quest horror, games like phasmophobia, ghostbusters vr, exorcist legion vr, best vr horror games quest"
  },
  {
    slug: "skyweave",                       // = skyweave.html
    title: "Skyweave: Air Traffic Control",
    genre: "VR air traffic control game",
    tagline: "Run the tower on a living miniature island, with nothing but your hands.",
    status: "live",
    storeUrl: "https://www.meta.com/experiences/app/1350193654854371/",
    image: "images/skyweave.png",
    keywords: "vr air traffic control game, air traffic control vr, vr strategy game, meta quest strategy, draw flight paths vr"
  },
  // --- ADD NEW GAMES HERE (copy the block above) ---
];

/* Renders the homepage games carousel. No need to edit. */
(function renderGames(){
  var grid = document.getElementById("games-grid");
  if (!grid || typeof GAMES === "undefined") return;
  grid.innerHTML = GAMES.map(function(g){
    var badge = g.status === "live"
      ? '<span class="badge">● LIVE</span>'
      : '<span class="badge soon">COMING SOON</span>';
    var art = '<div class="art"><img src="' + g.image + '" alt="' + g.title + ' — ' + g.genre + '" loading="lazy" onerror="this.parentNode.innerHTML=\'' + g.title + '\'"></div>';
    var cta = g.status === "live"
      ? '<a class="btn" style="padding:9px 20px;font-size:.9rem" href="' + g.slug + '.html">View →</a>'
      : '<a class="btn ghost" style="padding:9px 20px;font-size:.9rem" href="' + g.slug + '.html">Preview →</a>';
    return '<div class="card">' + art + '<div class="body">' +
      '<div>' + badge + '</div>' +
      '<h3>' + g.title + '</h3><div class="genre">' + g.genre + '</div>' +
      '<p>' + g.tagline + '</p>' +
      '<div class="row">' + cta + '</div></div></div>';
  }).join("");
  initCarousel();
})();

/* Carousel controls for the homepage games track. Data-driven: dots and
   pages are recomputed from the rendered cards, so adding a game to the
   GAMES array above is still the only change a new game needs. */
function initCarousel(){
  var track = document.getElementById("games-grid");
  var wrap = document.getElementById("games-carousel");
  var dotsEl = document.getElementById("games-dots");
  var prev = document.getElementById("games-prev");
  var next = document.getElementById("games-next");
  if (!track || !wrap || !dotsEl || !prev || !next) return;

  function pageCount(){
    var w = track.clientWidth;
    if (!w) return 1;
    return Math.max(1, Math.ceil(track.scrollWidth / w));
  }
  function currentPage(){
    var w = track.clientWidth || 1;
    return Math.min(pageCount() - 1, Math.max(0, Math.round(track.scrollLeft / w)));
  }
  function scrollToPage(i){
    var w = track.clientWidth;
    track.scrollTo({ left: i * w, behavior: "smooth" });
  }
  function buildDots(){
    var pages = pageCount();
    dotsEl.innerHTML = "";
    for (var i = 0; i < pages; i++){
      (function(page){
        var dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("aria-label", "Go to games page " + (page + 1));
        dot.addEventListener("click", function(){ scrollToPage(page); });
        dotsEl.appendChild(dot);
      })(i);
    }
    dotsEl.classList.toggle("hidden", pages <= 1);
    wrap.classList.toggle("single-page", pages <= 1);
  }
  function updateState(){
    var pages = pageCount();
    var page = currentPage();
    var dots = dotsEl.children;
    for (var i = 0; i < dots.length; i++){
      dots[i].classList.toggle("active", i === page);
    }
    prev.disabled = track.scrollLeft <= 4;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4 || pages <= 1;
  }
  prev.addEventListener("click", function(){ scrollToPage(currentPage() - 1); });
  next.addEventListener("click", function(){ scrollToPage(currentPage() + 1); });
  track.addEventListener("scroll", updateState, { passive: true });
  window.addEventListener("resize", function(){ buildDots(); updateState(); });
  buildDots();
  updateState();
}

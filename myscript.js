/* =========================
   WebTV slider
   - 3 visibles >= 768px, sinon 1
   - boucle début/fin
========================= */
(function () {
  const track = document.getElementById("webtv-track");
  const items = Array.from(document.querySelectorAll(".webtv-item"));
  const btnPrev = document.getElementById("webtv-prev");
  const btnNext = document.getElementById("webtv-next");
  if (!track || items.length === 0 || !btnPrev || !btnNext) return;

  let index = 0;

  function getVisibleCount() {
    return window.innerWidth >= 768 ? 3 : 1;
  }

  function getMaxIndex() {
    const visible = getVisibleCount();
    return Math.max(items.length - visible, 0);
  }

  function update() {
    const itemWidth = items[0].getBoundingClientRect().width;
    const maxIndex = getMaxIndex();
    if (index > maxIndex) index = 0;
    track.style.transform = "translateX(" + (-index * itemWidth) + "px)";
  }

  btnPrev.addEventListener("click", function () {
    const maxIndex = getMaxIndex();
    index = index > 0 ? index - 1 : maxIndex;
    update();
  });

  btnNext.addEventListener("click", function () {
    const maxIndex = getMaxIndex();
    index = index < maxIndex ? index + 1 : 0;
    update();
  });

  window.addEventListener("resize", update);
  update();
})();

/* =========================
   Sticky header
   - cache topbar+hero
   - nav fixed + petit logo visible
   - spacer pour éviter le saut
========================= */
(function () {
  const TH = 90;
  const nav = document.getElementById("huNav");
  const spacer = document.getElementById("huNavSpacer");
  if (!nav || !spacer) return;

  function syncSpacer() {
    spacer.style.height = document.body.classList.contains("hu-sticky")
      ? nav.getBoundingClientRect().height + "px"
      : "0px";
  }

  function onScroll() {
    if (window.scrollY > TH) {
      document.body.classList.add("hu-sticky");
    } else {
      document.body.classList.remove("hu-sticky");
    }
    syncSpacer();
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", syncSpacer);
  onScroll();
})();
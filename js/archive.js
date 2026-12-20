const CATS = ["ia", "cyber", "ia_cyber_risques", "rgpd"];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderCard(item, cat, date, idx) {
  const href = `article.html?d=${encodeURIComponent(date)}&c=${encodeURIComponent(cat)}&i=${idx}`;
  return `
    <a class="card" href="${href}">
      <span class="card-title">${escapeHtml(item.title)}</span>
      <p class="card-summary">${escapeHtml(item.summary)}</p>
      <div class="card-meta">
        <span>${escapeHtml(item.source)} · ${escapeHtml(item.published)}</span>
        <span class="tag">${escapeHtml(item.tag || "")}</span>
      </div>
    </a>`;
}

function wireCarouselArrows(root) {
  (root || document).querySelectorAll(".category-column").forEach((col) => {
    const track = col.querySelector(".cards");
    if (!track) return;
    col.querySelectorAll(".cat-arrow").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dir = parseInt(btn.dataset.dir, 10) || 1;
        const cardWidth = track.querySelector(".card")?.offsetWidth || 280;
        track.scrollBy({ left: dir * (cardWidth + 16), behavior: "smooth" });
      });
    });
  });
}

function renderEdition(edition) {
  CATS.forEach((cat) => {
    const el = document.getElementById(`cat-${cat}`);
    const items = edition.categories[cat] || [];
    el.innerHTML = items.length
      ? items.map((item, idx) => renderCard(item, cat, edition.date, idx)).join("")
      : `<p class="card-summary">Pas d'actu dans cette catégorie ce jour-là.</p>`;
  });
}

async function showEdition(date) {
  const res = await fetch(`data/articles/${date}.json`);
  const edition = await res.json();
  document.getElementById("archive-list").style.display = "none";
  document.getElementById("archive-catbar").style.display = "flex";
  const view = document.getElementById("archive-view");
  view.style.display = "grid";
  if (!document.getElementById("back-to-list")) {
    const back = document.createElement("div");
    back.id = "back-to-list";
    back.className = "back-link";
    back.textContent = "← Retour aux archives";
    back.onclick = () => {
      view.style.display = "none";
      document.getElementById("archive-catbar").style.display = "none";
      document.getElementById("archive-list").style.display = "flex";
    };
    view.parentNode.insertBefore(back, view);
  }
  renderEdition(edition);
}

async function loadArchiveList() {
  const listEl = document.getElementById("archive-list");
  try {
    const res = await fetch("data/index.json");
    const index = await res.json();
    if (!index.editions || !index.editions.length) {
      listEl.innerHTML = "<p>Aucune archive disponible.</p>";
      return;
    }
    listEl.innerHTML = index.editions
      .map(
        (e) => `
      <div class="archive-item" data-date="${e.date}">
        <span class="date">${e.date}</span>
        <span class="count">${e.headline_count} titres</span>
      </div>`
      )
      .join("");
    listEl.querySelectorAll(".archive-item").forEach((el) => {
      el.addEventListener("click", () => showEdition(el.dataset.date));
    });

    const params = new URLSearchParams(window.location.search);
    const d = params.get("d");
    if (d) showEdition(d);
  } catch (e) {
    listEl.innerHTML = "<p>Erreur de chargement des archives.</p>";
    console.error(e);
  }
}

loadArchiveList();
wireCarouselArrows(document);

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
  document.getElementById("edition-date").textContent = `Édition du ${edition.date}`;
  const total = CATS.reduce((n, c) => n + (edition.categories[c] || []).length, 0);
  document.getElementById("headline-count").textContent = `${total} titres`;

  CATS.forEach((cat) => {
    const el = document.getElementById(`cat-${cat}`);
    const items = edition.categories[cat] || [];
    el.innerHTML = items.length
      ? items.map((item, idx) => renderCard(item, cat, edition.date, idx)).join("")
      : `<p class="card-summary">Pas d'actu dans cette catégorie aujourd'hui.</p>`;
  });

  wireCarouselArrows(document);
}

async function loadLatest() {
  try {
    const indexRes = await fetch("data/index.json");
    const index = await indexRes.json();
    if (!index.editions || !index.editions.length) {
      document.getElementById("edition-date").textContent = "Aucune édition disponible";
      return;
    }
    const latest = index.editions[0];
    const res = await fetch(`data/articles/${latest.date}.json`);
    const edition = await res.json();
    renderEdition(edition);
  } catch (e) {
    document.getElementById("edition-date").textContent = "Erreur de chargement";
    console.error(e);
  }
}

loadLatest();

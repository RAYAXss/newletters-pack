const CATS = ["ia", "cyber", "ia_cyber_risques"];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderCard(item) {
  return `
    <div class="card">
      <a class="card-title" href="${escapeHtml(item.url)}" target="_blank" rel="noopener">${escapeHtml(item.title)}</a>
      <p class="card-summary">${escapeHtml(item.summary)}</p>
      <div class="card-meta">
        <span>${escapeHtml(item.source)} · ${escapeHtml(item.published)}</span>
        <span class="tag">${escapeHtml(item.tag || "")}</span>
      </div>
    </div>`;
}

function renderEdition(edition) {
  document.getElementById("edition-date").textContent = `Édition du ${edition.date}`;
  const total = CATS.reduce((n, c) => n + (edition.categories[c] || []).length, 0);
  document.getElementById("headline-count").textContent = `${total} titres`;

  CATS.forEach((cat) => {
    const el = document.getElementById(`cat-${cat}`);
    const items = edition.categories[cat] || [];
    el.innerHTML = items.length
      ? items.map(renderCard).join("")
      : `<p class="card-summary">Pas d'actu dans cette catégorie aujourd'hui.</p>`;
  });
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

const toggle = document.getElementById("sidebar-toggle");
const sidebar = document.getElementById("sidebar");
if (toggle && sidebar) {
  toggle.addEventListener("click", () => sidebar.classList.toggle("open"));
}

const CAT_LABELS = {
  ia: "Intelligence Artificielle",
  cyber: "Cybersécurité",
  ia_cyber_risques: "Risques IA × Cyber",
  rgpd: "RGPD",
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderBodyBlock(block) {
  switch (block.type) {
    case "heading":
      return `<h3>${escapeHtml(block.text)}</h3>`;
    case "paragraph":
      return `<p>${escapeHtml(block.text)}</p>`;
    case "video":
      return `
        <div class="article-video">
          <iframe src="${escapeHtml(block.embed_url)}" title="${escapeHtml(block.caption || "Vidéo")}" allowfullscreen loading="lazy"></iframe>
        </div>
        ${block.caption ? `<p class="media-caption">${escapeHtml(block.caption)}</p>` : ""}`;
    case "diagram":
      return `
        <div class="article-diagram">${block.svg || ""}</div>
        ${block.caption ? `<p class="media-caption">${escapeHtml(block.caption)}</p>` : ""}`;
    case "image":
      return `
        <div class="article-image">
          <img src="${escapeHtml(block.url)}" alt="${escapeHtml(block.alt || "")}" loading="lazy">
        </div>
        ${block.caption ? `<p class="media-caption">${escapeHtml(block.caption)}</p>` : ""}`;
    default:
      return "";
  }
}

function renderArticle(item, cat, date) {
  const page = document.getElementById("article-page");
  const catLabel = CAT_LABELS[cat] || cat;
  const backHref = `archive.html#cat-${cat}-section`;

  const body = (item.body && item.body.length)
    ? item.body.map(renderBodyBlock).join("")
    : `<p>${escapeHtml(item.summary)}</p>`;

  page.innerHTML = `
    <a class="back-link" href="javascript:history.back()">← Retour</a>
    <span class="article-tag cat-${cat}">${escapeHtml(catLabel)}</span>
    <h1 class="article-title">${escapeHtml(item.title)}</h1>
    <div class="article-meta">
      <span>${escapeHtml(item.source)}</span>
      <span>${escapeHtml(item.published)}</span>
      <span>Édition du ${escapeHtml(date)}</span>
    </div>
    <div class="article-body">${body}</div>
    <div class="article-source">
      <span>Source originale : ${escapeHtml(item.source)}</span>
      <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener">Lire l'article source →</a>
    </div>
  `;
  document.title = `${item.title} — Veille IA & Cyber`;
}

async function loadArticle() {
  const page = document.getElementById("article-page");
  const params = new URLSearchParams(window.location.search);
  const date = params.get("d");
  const cat = params.get("c");
  const idx = parseInt(params.get("i"), 10);

  if (!date || !cat || Number.isNaN(idx)) {
    page.innerHTML = `<p class="article-not-found">Article introuvable (paramètres manquants). <a href="index.html">Retour à l'accueil</a></p>`;
    return;
  }

  try {
    const res = await fetch(`data/articles/${date}.json`);
    if (!res.ok) throw new Error("edition not found");
    const edition = await res.json();
    const items = (edition.categories && edition.categories[cat]) || [];
    const item = items[idx];
    if (!item) throw new Error("article not found");
    renderArticle(item, cat, date);
  } catch (e) {
    page.innerHTML = `<p class="article-not-found">Cet article n'a pas pu être chargé. <a href="index.html">Retour à l'accueil</a></p>`;
    console.error(e);
  }
}

loadArticle();

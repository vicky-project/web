const REPOS = [{"name":"web","description":"","language":"CSS","url":"https://github.com/vicky-project/web","updated":"2026-11-26","fork":false},{"name":"log","description":"","language":"Blade","url":"https://github.com/vicky-project/log","updated":"2026-09-05","fork":false},{"name":"prayer","description":"","language":"PHP","url":"https://github.com/vicky-project/prayer","updated":"2026-09-05","fork":false},{"name":"users","description":"","language":"Blade","url":"https://github.com/vicky-project/users","updated":"2026-07-14","fork":false},{"name":"telegram-module","description":"","language":"PHP","url":"https://github.com/vicky-project/telegram-module","updated":"2026-07-05","fork":false},{"name":"coreui","description":"","language":"Blade","url":"https://github.com/vicky-project/coreui","updated":"2026-06-11","fork":false},{"name":"news","description":"","language":"PHP","url":"https://github.com/vicky-project/news","updated":"2026-06-09","fork":false},{"name":"socialgithub","description":"","language":"Blade","url":"https://github.com/vicky-project/socialgithub","updated":"2026-06-09","fork":false},{"name":"socialaccount","description":"","language":"PHP","url":"https://github.com/vicky-project/socialaccount","updated":"2026-06-09","fork":false},{"name":"socialtwitter","description":"","language":"PHP","url":"https://github.com/vicky-project/socialtwitter","updated":"2026-06-09","fork":false},{"name":"socialgoogle","description":"","language":"PHP","url":"https://github.com/vicky-project/socialgoogle","updated":"2026-06-09","fork":false},{"name":"networkdevices","description":"","language":"Blade","url":"https://github.com/vicky-project/networkdevices","updated":"2026-06-03","fork":false},{"name":"notes","description":"","language":"JavaScript","url":"https://github.com/vicky-project/notes","updated":"2026-06-02","fork":false},{"name":"fintech","description":"","language":"PHP","url":"https://github.com/vicky-project/fintech","updated":"2026-06-02","fork":false},{"name":"shiftgenerator","description":"","language":"PHP","url":"https://github.com/vicky-project/shiftgenerator","updated":"2026-05-31","fork":false},{"name":"weather","description":"","language":"PHP","url":"https://github.com/vicky-project/weather","updated":"2026-05-31","fork":false},{"name":"quranandhadits","description":"","language":"PHP","url":"https://github.com/vicky-project/quranandhadits","updated":"2026-05-29","fork":false},{"name":"swiftbank","description":"","language":"Blade","url":"https://github.com/vicky-project/swiftbank","updated":"2026-05-29","fork":false},{"name":"objecttask","description":"","language":"PHP","url":"https://github.com/vicky-project/objecttask","updated":"2026-05-29","fork":false},{"name":"unitconverter","description":"","language":"PHP","url":"https://github.com/vicky-project/unitconverter","updated":"2026-05-21","fork":false},{"name":"battlegame","description":"","language":"PHP","url":"https://github.com/vicky-project/battlegame","updated":"2026-04-18","fork":false},{"name":"goldprice","description":"","language":"PHP","url":"https://github.com/vicky-project/goldprice","updated":"2026-04-13","fork":false},{"name":"downloader-module","description":"","language":"PHP","url":"https://github.com/vicky-project/downloader-module","updated":"2025-12-05","fork":false},{"name":"api-module","description":"","language":"PHP","url":"https://github.com/vicky-project/api-module","updated":"2025-11-30","fork":false},{"name":"perpustakaan-digital","description":"","language":"JavaScript","url":"https://github.com/vicky-project/perpustakaan-digital","updated":"2025-09-02","fork":false},{"name":"downloader","description":"Downloader (on progress)","language":"HTML","url":"https://github.com/vicky-project/downloader","updated":"2023-03-25","fork":false},{"name":"vicky-project.github.io","description":"Homepage","language":"CSS","url":"https://github.com/vicky-project/vicky-project.github.io","updated":"2023-03-12","fork":false},{"name":"todo","description":"","language":"JavaScript","url":"https://github.com/vicky-project/todo","updated":"2021-02-21","fork":false},{"name":"server","description":"","language":"HTML","url":"https://github.com/vicky-project/server","updated":"2021-01-23","fork":false}];

const grid = document.getElementById("repo-grid");
const search = document.getElementById("search");
const language = document.getElementById("language");
const count = document.getElementById("result-count");
const year = document.getElementById("year");
const themeToggle = document.getElementById("theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const repoToggle = document.getElementById("repo-toggle");
const repoPanel = document.getElementById("repo-panel");

function getPreferredTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const dark = theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.setAttribute("aria-label", dark ? "Aktifkan mode terang" : "Aktifkan mode gelap");
  if (themeMeta) themeMeta.setAttribute("content", dark ? "#0a0a0b" : "#fafafa");
}

function formatDate(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

function populateLanguages() {
  const langs = [...new Set(REPOS.map((r) => r.language).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  for (const lang of langs) {
    const option = document.createElement("option");
    option.value = lang;
    option.textContent = lang;
    language.appendChild(option);
  }
}

function renderRepos(items) {
  grid.innerHTML = "";
  count.textContent = `${items.length} proyek`;

  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "Proyek tidak ditemukan.";
    grid.appendChild(empty);
    return;
  }

  for (const repo of items) {
    const card = document.createElement("article");
    card.className = "repo-card";

    const title = document.createElement("h3");
    const link = document.createElement("a");
    link.href = repo.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = repo.name;
    title.appendChild(link);

    const desc = document.createElement("p");
    desc.className = "repo-desc";
    desc.textContent = repo.description || "Tanpa deskripsi.";

    const meta = document.createElement("div");
    meta.className = "repo-meta";
    const lang = document.createElement("span");
    lang.textContent = repo.language || "Other";
    const updated = document.createElement("span");
    updated.textContent = formatDate(repo.updated);
    meta.append(lang, updated);

    card.append(title, desc, meta);
    grid.appendChild(card);
  }
}

function filterRepos() {
  const q = search.value.trim().toLowerCase();
  const lang = language.value;
  const filtered = REPOS.filter((repo) => {
    const matchesQuery = !q || repo.name.toLowerCase().includes(q) || (repo.description || "").toLowerCase().includes(q);
    const matchesLang = lang === "all" || repo.language === lang;
    return matchesQuery && matchesLang;
  });
  renderRepos(filtered);
}

applyTheme(getPreferredTheme());
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  applyTheme(e.matches ? "dark" : "light");
});

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(current === "dark" ? "light" : "dark");
});

repoToggle.addEventListener("click", () => {
  const expanded = repoToggle.getAttribute("aria-expanded") === "true";
  repoToggle.setAttribute("aria-expanded", String(!expanded));
  repoToggle.textContent = expanded ? "Lihat Proyek" : "Sembunyikan Proyek";
  repoPanel.hidden = expanded;
  if (!expanded) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    repoPanel.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    search.focus({ preventScroll: true });
  }
});

search.addEventListener("input", filterRepos);
language.addEventListener("change", filterRepos);
year.textContent = String(new Date().getFullYear());

populateLanguages();
filterRepos();

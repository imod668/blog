const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll("form.signup").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = form.querySelector(".form-note");
    if (note) note.hidden = false;
    form.reset();
  });
});

/* ---------- Dark / light toggle ---------- */
(function () {
  const root = document.documentElement;
  const actions = document.querySelector(".header-actions");
  if (!actions) return;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "theme-toggle";
  btn.innerHTML =
    '<svg class="i-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>' +
    '<svg class="i-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  actions.insertBefore(btn, actions.firstChild);

  const sync = () => {
    const dark = root.getAttribute("data-theme") === "dark";
    btn.setAttribute("aria-pressed", dark ? "true" : "false");
    btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    btn.title = dark ? "Light mode" : "Dark mode";
  };
  sync();

  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("lavas-theme", next); } catch (e) {}
    sync();
  });
})();

/* ---------- Blog: Load more ---------- */
(function () {
  const grid = document.querySelector(".card-grid[data-load-more]");
  const btn = document.querySelector(".load-more");
  if (!grid || !btn) return;

  const step = parseInt(grid.dataset.step, 10) || 6;
  const cards = Array.from(grid.children);
  const wrap = btn.closest(".load-more-wrap");
  let shown = step;

  const render = () => {
    cards.forEach((card, i) => { card.hidden = i >= shown; });
    if (wrap) wrap.hidden = shown >= cards.length;
  };
  render();

  btn.addEventListener("click", () => {
    const from = shown;
    shown = Math.min(shown + step, cards.length);
    render();
    cards.slice(from, shown).forEach((c) => c.classList.add("is-new"));
    if (cards[from]) cards[from].focus({ preventScroll: false });
  });
})();

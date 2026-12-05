(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const fmt = (iso, opts) =>
    new Date(iso + "T12:00:00").toLocaleDateString("en-US", opts || { month: "short", day: "numeric", year: "numeric" });

  /* ---------- header date ---------- */
  $("updated").textContent = fmt(window.LAST_UPDATED || window.MILESTONES[0].date);

  /* ---------- build log ---------- */
  const log = window.MILESTONES || [];
  const tags = ["all", ...new Set(log.map((m) => m.tag))];
  let active = "all";
  function renderLog() {
    const list = active === "all" ? log : log.filter((m) => m.tag === active);
    $("timeline").innerHTML = list.map((m) => `
      <li>
        <div class="meta"><time datetime="${m.date}">${fmt(m.date)}</time><span class="tag ${m.tag}">${m.tag}</span></div>
        <h3>${m.title}</h3>
        <p>${m.detail}</p>
      </li>`).join("");
  }
  $("filters").innerHTML = tags.map((t) =>
    `<button type="button" data-tag="${t}" aria-pressed="${t === active}">${t}</button>`).join("");
  $("filters").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    active = b.dataset.tag;
    $("filters").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    renderLog();
  });
  const days = Math.round((new Date(log[0].date) - new Date(log[log.length - 1].date)) / 864e5) + 1;
  $("log-count").textContent = `${log.length} milestones in ${days} days.`;
  renderLog();

  /* ---------- roadmap ---------- */
  const rm = window.ROADMAP || [];
  const label = { done: "DONE", partial: "IN PROGRESS", todo: "NEXT" };
  $("roadmap-list").innerHTML = rm.map((r) => `
    <li class="${r.status}"><span class="num">${String(r.step).padStart(2, "0")}</span>
      <div><b>${r.title}</b><small>${r.note}</small></div><span class="st">${label[r.status]}</span></li>`).join("");
  const score = rm.reduce((s, r) => s + (r.status === "done" ? 1 : r.status === "partial" ? 0.5 : 0), 0);
  const pct = Math.round((score / rm.length) * 100);
  $("bar-label").textContent = `STAGE 1 · ${pct}%`;
  requestAnimationFrame(() => ($("bar").style.width = pct + "%"));

})();

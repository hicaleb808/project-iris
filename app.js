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

  /* ---------- the eye ---------- */
  const cv = $("eye"), g = cv.getContext("2d");
  const W = cv.width, C = W / 2, R = W * 0.36;
  const CYAN = "#00e5ff", AMBER = "#ffb000", DIM = "rgba(0,229,255,.25)";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STATES = [
    { name: "IDLE", ms: 4200 }, { name: "LISTENING", ms: 2600 },
    { name: "THINKING", ms: 2200 }, { name: "TALKING", ms: 3600 }
  ];
  let si = 0, stateStart = performance.now(), boot = performance.now();
  let look = { x: 0, y: 0 }, lookTarget = { x: 0, y: 0 }, nextLook = 0;
  let pupil = 1, spin = 0;

  function ring(r, w, color, a0 = 0, a1 = Math.PI * 2) {
    g.beginPath(); g.arc(C, C, r, a0, a1); g.lineWidth = w; g.strokeStyle = color; g.stroke();
  }
  function frame(now) {
    const st = STATES[si].name, t = now - stateStart, T = now / 1000;
    if (t > STATES[si].ms) { si = (si + 1) % STATES.length; stateStart = now; $("eye-state").textContent = STATES[si].name; }
    const intro = Math.min(1, (now - boot) / 1600);
    const ease = 1 - Math.pow(1 - intro, 3);

    // gaze
    if (st === "IDLE" && now > nextLook) {
      lookTarget = { x: (Math.random() - 0.5) * 0.5, y: (Math.random() - 0.5) * 0.35 };
      nextLook = now + 700 + Math.random() * 1400;
    }
    if (st !== "IDLE") lookTarget = { x: 0, y: 0 };
    look.x += (lookTarget.x - look.x) * 0.08; look.y += (lookTarget.y - look.y) * 0.08;

    // pupil size + spin speed per state
    const voice = st === "TALKING" ? Math.abs(Math.sin(T * 9) * Math.sin(T * 3.7)) : 0;
    const pTarget = st === "LISTENING" ? 1.35 : st === "THINKING" ? 0.6 : 1 + voice * 0.35;
    pupil += (pTarget - pupil) * 0.12;
    spin += st === "THINKING" ? 0.06 : 0.008;

    g.fillStyle = "#000"; g.fillRect(0, 0, W, W);
    g.save(); g.globalAlpha = ease;

    // tick ring
    g.save(); g.translate(C, C); g.rotate(-spin * 0.5);
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2, long = i % 6 === 0;
      const r1 = R * 1.28 * ease, r2 = r1 + (long ? 14 : 6);
      g.beginPath(); g.moveTo(Math.cos(a) * r1, Math.sin(a) * r1); g.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
      g.strokeStyle = long ? CYAN : DIM; g.lineWidth = long ? 2 : 1; g.stroke();
    }
    g.restore();

    // chevrons / brackets
    const bOff = R * 1.5 + (st === "LISTENING" ? Math.sin(T * 4) * 6 : 0);
    g.strokeStyle = st === "THINKING" ? AMBER : CYAN; g.lineWidth = 3;
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2 + Math.PI / 4 + (st === "THINKING" ? spin : 0);
      const x = C + Math.cos(a) * bOff, y = C + Math.sin(a) * bOff;
      g.save(); g.translate(x, y); g.rotate(a + Math.PI * 0.75);
      g.beginPath(); g.moveTo(-14, 0); g.lineTo(0, 0); g.lineTo(0, 14); g.stroke(); g.restore();
    }

    // outer ring with gaps
    g.save(); g.translate(C, C); g.rotate(spin); g.translate(-C, -C);
    for (let k = 0; k < 3; k++) ring(R * 1.12, 3, CYAN, k * 2.094 + 0.15, k * 2.094 + 1.9);
    g.restore();

    // radar sweep
    g.save(); g.translate(C, C); g.rotate(spin * 3);
    const sw = g.createConicGradient ? g.createConicGradient(0, 0, 0) : null;
    if (sw) {
      sw.addColorStop(0, "rgba(0,229,255,.22)"); sw.addColorStop(0.12, "rgba(0,229,255,0)"); sw.addColorStop(1, "rgba(0,229,255,0)");
      g.fillStyle = sw; g.beginPath(); g.arc(0, 0, R * 1.08, 0, Math.PI * 2); g.fill();
    }
    g.restore();

    // iris (moves with gaze)
    const ex = C + look.x * R * 0.5, ey = C + look.y * R * 0.5;
    g.save(); g.translate(ex - C, ey - C);
    // halo
    const halo = g.createRadialGradient(C, C, R * 0.2, C, C, R * (0.95 + voice * 0.1));
    halo.addColorStop(0, "rgba(0,229,255,.0)"); halo.addColorStop(0.7, "rgba(0,229,255,.10)"); halo.addColorStop(1, "rgba(0,229,255,0)");
    g.fillStyle = halo; g.beginPath(); g.arc(C, C, R, 0, Math.PI * 2); g.fill();
    // spokes
    g.save(); g.translate(C, C); g.rotate(-spin * 1.5);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      g.beginPath(); g.moveTo(Math.cos(a) * R * 0.42, Math.sin(a) * R * 0.42);
      g.lineTo(Math.cos(a) * R * 0.8, Math.sin(a) * R * 0.8);
      g.strokeStyle = `rgba(0,229,255,${0.35 + 0.35 * Math.sin(T * 2 + i)})`; g.lineWidth = 2; g.stroke();
    }
    g.restore();
    ring(R * (0.88 + voice * 0.06), 4, CYAN);
    ring(R * 0.4 * pupil + 10, 2, CYAN);
    ring(R * 0.4 * pupil + 18, 1, DIM);
    // amber core
    const pr = R * 0.32 * pupil;
    const core = g.createRadialGradient(C, C, 0, C, C, pr);
    core.addColorStop(0, "#fff3c4"); core.addColorStop(0.35, AMBER); core.addColorStop(1, "#7a3d00");
    g.fillStyle = core; g.shadowColor = AMBER; g.shadowBlur = 24 + voice * 30;
    g.beginPath(); g.arc(C, C, pr, 0, Math.PI * 2); g.fill(); g.shadowBlur = 0;
    g.fillStyle = "#000"; g.beginPath(); g.arc(C, C, pr * 0.38, 0, Math.PI * 2); g.fill();
    g.restore();

    // crosshair
    g.strokeStyle = DIM; g.lineWidth = 1;
    g.beginPath(); g.moveTo(C - R * 1.7, C); g.lineTo(C - R * 1.3, C); g.moveTo(C + R * 1.3, C); g.lineTo(C + R * 1.7, C);
    g.moveTo(C, C - R * 1.7); g.lineTo(C, C - R * 1.3); g.moveTo(C, C + R * 1.3); g.lineTo(C, C + R * 1.7); g.stroke();

    // HUD text
    g.font = "500 15px 'IBM Plex Mono', monospace"; g.fillStyle = CYAN;
    g.fillText("IRIS ONLINE", 22, 34);
    g.fillStyle = st === "THINKING" ? AMBER : "rgba(0,229,255,.7)";
    g.fillText(st, 22, W - 22);
    g.textAlign = "right"; g.fillStyle = "rgba(0,229,255,.55)";
    g.fillText("v1.8", W - 22, 34);
    if (st === "THINKING") {
      const bw = 60, bx = W - 22 - bw, p = (Math.sin(T * 6) + 1) / 2;
      g.fillRect(bx + p * (bw - 14), W - 32, 14, 6);
      g.strokeStyle = DIM; g.strokeRect(bx, W - 33, bw, 8);
    } else if (st === "TALKING") {
      for (let i = 0; i < 8; i++) {
        const h = 4 + Math.abs(Math.sin(T * 10 + i * 0.9)) * 18;
        g.fillStyle = AMBER; g.fillRect(W - 22 - (8 - i) * 8, W - 22 - h, 5, h);
      }
    }
    g.textAlign = "left";
    g.restore();

    if (!reduce) requestAnimationFrame(frame);
  }
  if (reduce) { si = 0; frame(performance.now() + 2000); } else requestAnimationFrame(frame);
})();

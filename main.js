/* =========================================================
   Aqqrue Studio — gated step-by-step reel workflow
   ========================================================= */
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- mock data (swap for real API later) ---------- */
const DATA = {
  creator: "vaibhavsisinty",
  transcript: [
    "Manual reconciliation is a grind that no one enjoys — every month, the same hours lost to matching transactions and chasing receipts.",
    "But what if the busywork wasn't yours to carry? What if the numbers reconciled themselves while you focused on the judgment that actually matters?",
    "That's the shift. Not faster data entry — no data entry. The close that used to take a week now takes an afternoon.",
    "Imagine finishing your month-end by 5 PM instead of midnight. That's the kind of time we're talking about giving back.",
  ],
  teardown: [
    { label: "Hook", value: "Pattern interrupt", desc: "Opens on a shared pain (“a grind no one enjoys”) in the first 3 seconds." },
    { label: "Structure", value: "Problem → reframe → payoff", desc: "Names the problem, flips it with a ‘what if’, lands on a concrete win." },
    { label: "Pacing", value: "3 cuts in 5s", desc: "Fast early cuts hold attention through the critical drop-off window." },
    { label: "Psychology", value: "Loss aversion + relief", desc: "Leans on time lost, then resolves the tension with a calmer future." },
  ],
  scripts: [
    {
      topic: "AI transforming monthly reconciliations",
      title: "The Future of Reconciliation",
      scenes: [
        { text: "“Manual reconciliation is a grind no one enjoys. But what if AI could handle it?” + presenter looks frustrated.", sec: 8 },
        { text: "“Every month, countless hours are wasted on manual categorization and chasing clients for receipts.”", sec: 7 },
        { text: "“Imagine finishing your month-end close by 5 PM instead of midnight.” + presenter looks relieved.", sec: 5 },
      ],
      caption: "Is manual reconciliation weighing you down? Discover how AI can reclaim your time and ensure accuracy. Say goodbye to late nights! Follow @aqqrue for more.",
      hashtags: "#accountants #bookkeeping #monthend #aqqrue #accountingautomation",
    },
    {
      topic: "The stress of manual categorization",
      title: "Eliminate Manual Categorization",
      scenes: [
        { text: "“Tired of spending hours on manual transaction categorization? You're not alone.” + presenter gestures.", sec: 8 },
        { text: "“AI can categorize transactions in seconds, letting you focus on what really matters.”", sec: 7 },
        { text: "“Imagine the freedom of finishing your work day on time and taking back your evenings.” + presenter smiles.", sec: 5 },
      ],
      caption: "Are you drowning in data entry? AI can take this off your plate and let you return to strategic advisory roles. Let's reclaim your time! Follow @aqqrue for more.",
      hashtags: "#accountants #bookkeeping #aqqrue #dataentry #advisory",
    },
    {
      topic: "The chaos of month-end close",
      title: "Master Your Month-End Close",
      scenes: [
        { text: "“Is your month-end close a chaotic scramble? You're not alone.” + presenter looks overwhelmed.", sec: 8 },
        { text: "“AI can streamline your close process, eliminating errors and saving you hours.” + presenter gestures.", sec: 7 },
        { text: "“Imagine catching errors before your client does, and impressing them with your accuracy.”", sec: 5 },
      ],
      caption: "Month-end chaos holding you back? Discover how AI can help you close faster and more accurately. Become the accounting hero your clients need! Follow @aqqrue.",
      hashtags: "#accountants #bookkeeping #monthend #aqqrue #closefaster",
    },
  ],
};
let selectedScript = 0;
let selectedQuality = 1080;

/* ---------- elements ---------- */
const steps = [...document.querySelectorAll(".step")];
const nodes = [...document.querySelectorAll(".snode")];
const fill = document.getElementById("stepperFill");
const proc = document.getElementById("proc");
const procLabel = document.getElementById("procLabel");
const procBar = document.getElementById("procBar");
const procGrid = document.getElementById("procGrid");

let current = 0;
let maxReached = 0;

/* build processing grid */
for (let i = 0; i < 25; i++) procGrid.appendChild(document.createElement("i"));
const gridCells = [...procGrid.children];

/* ---------- step navigation ---------- */
function showStep(i) {
  steps.forEach((s, idx) => s.classList.toggle("is-active", idx === i));
  current = i;
  if (i > maxReached) maxReached = i;
  nodes.forEach((n, idx) => {
    n.classList.toggle("is-current", idx === i);
    n.classList.toggle("is-done", idx < i);
  });
  fill.style.width = (i / (steps.length - 1)) * 100 + "%";
  if (window.gsap && !prefersReduced) {
    gsap.fromTo(steps[i], { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" });
  }
}

/* allow clicking a completed node to go back */
nodes.forEach((n, idx) => {
  n.addEventListener("click", () => { if (idx <= maxReached) showStep(idx); });
});
document.querySelectorAll("[data-back]").forEach((b) =>
  b.addEventListener("click", () => showStep(Math.max(0, current - 1)))
);

/* ---------- processing overlay ---------- */
function process(label, ms) {
  return new Promise((resolve) => {
    procLabel.textContent = label;
    procBar.style.width = "0%";
    gridCells.forEach((c) => c.classList.remove("on", "hot"));
    proc.hidden = false;
    requestAnimationFrame(() => proc.classList.add("show"));

    // cosmetic animation (rAF — pauses gracefully if tab is hidden)
    const start = performance.now();
    const order = [...gridCells.keys()].sort(() => Math.random() - 0.5);
    let lit = 0, raf;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / ms);
      procBar.style.width = p * 100 + "%";
      const target = Math.floor(p * gridCells.length);
      while (lit < target) {
        gridCells[order[lit]].classList.add(Math.random() > 0.8 ? "hot" : "on");
        lit++;
      }
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // authoritative completion (timer — always fires, even when backgrounded)
    setTimeout(() => {
      cancelAnimationFrame(raf);
      procBar.style.width = "100%";
      gridCells.forEach((c) => { if (!c.classList.contains("on") && !c.classList.contains("hot")) c.classList.add("on"); });
      proc.classList.remove("show");
      setTimeout(() => { proc.hidden = true; resolve(); }, 350);
    }, ms);
  });
}

/* ---------- typed transcript fill ---------- */
function renderTranscript() {
  const box = document.getElementById("transcriptBox");
  box.innerHTML = "";
  DATA.transcript.forEach((t, i) => {
    const p = document.createElement("p");
    p.textContent = t;
    box.appendChild(p);
    if (window.gsap && !prefersReduced) gsap.to(p, { opacity: 1, duration: 0.5, delay: 0.15 * i });
    else p.style.opacity = 1;
  });
  document.getElementById("transMeta").textContent = `Video by @${DATA.creator} · ${DATA.transcript.join(" ").length} chars`;
}

/* ---------- teardown ---------- */
function renderTeardown() {
  const grid = document.getElementById("teardownGrid");
  grid.innerHTML = "";
  DATA.teardown.forEach((t, i) => {
    const el = document.createElement("div");
    el.className = "tear";
    el.innerHTML = `<div class="tear__label">${t.label}</div><div class="tear__value">${t.value}</div><div class="tear__desc">${t.desc}</div>`;
    grid.appendChild(el);
    setTimeout(() => el.classList.add("show"), 120 * i);
  });
}

/* ---------- script: three selectable versions + live editor ---------- */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function renderScriptOptions() {
  const wrap = document.getElementById("scriptOptions");
  wrap.innerHTML = "";
  DATA.scripts.forEach((s, i) => {
    const el = document.createElement("div");
    el.className = "opt" + (i === selectedScript ? " is-selected" : "");
    el.dataset.opt = i;
    el.innerHTML = `
      <span class="opt__pick"></span>
      <div class="opt__n">Version ${i + 1}</div>
      <span class="opt__topic">${esc(s.topic)}</span>
      <div class="opt__title" data-title>${esc(s.title)}</div>`;
    el.addEventListener("click", () => selectScript(i));
    wrap.appendChild(el);
    setTimeout(() => el.classList.add("show"), 110 * i);
  });
  renderEditor();
}

function selectScript(i) {
  selectedScript = i;
  document.querySelectorAll(".opt").forEach((o) =>
    o.classList.toggle("is-selected", Number(o.dataset.opt) === i)
  );
  renderEditor();
}

function renderEditor() {
  const box = document.getElementById("scriptEditor");
  const s = DATA.scripts[selectedScript];
  box.innerHTML = `
    <div class="se-eyebrow">Editing <b>Version ${selectedScript + 1}</b> — changes are saved automatically</div>
    <div class="se-row se-row--topic"><label>Topic</label><input data-f="topic" value="${esc(s.topic)}" /></div>
    <div class="se-row se-row--title"><label>Title</label><input data-f="title" value="${esc(s.title)}" /></div>
    <div class="se-row">
      <label>Scenes — script text &amp; seconds</label>
      <div class="se-scenes">
        ${s.scenes.map((sc, j) => `
          <div class="se-scene">
            <textarea data-scene="${j}">${esc(sc.text)}</textarea>
            <div class="se-sec"><span>Seconds</span><input data-sec="${j}" type="number" min="1" value="${sc.sec}" /></div>
          </div>`).join("")}
      </div>
    </div>`;

  // live-bind edits back to DATA
  box.querySelector('[data-f="topic"]').addEventListener("input", (e) => {
    s.topic = e.target.value;
    const card = document.querySelector(`.opt[data-opt="${selectedScript}"] .opt__topic`);
    if (card) card.textContent = e.target.value;
  });
  box.querySelector('[data-f="title"]').addEventListener("input", (e) => {
    s.title = e.target.value;
    const card = document.querySelector(`.opt[data-opt="${selectedScript}"] [data-title]`);
    if (card) card.textContent = e.target.value;
  });
  box.querySelectorAll("[data-scene]").forEach((t) =>
    t.addEventListener("input", (e) => { s.scenes[Number(e.target.dataset.scene)].text = e.target.value; })
  );
  box.querySelectorAll("[data-sec]").forEach((t) =>
    t.addEventListener("input", (e) => { s.scenes[Number(e.target.dataset.sec)].sec = Number(e.target.value) || 0; })
  );
}

/* quality segment */
document.getElementById("qualitySeg").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-q]");
  if (!btn) return;
  selectedQuality = Number(btn.dataset.q);
  document.querySelectorAll("#qualitySeg button").forEach((b) => b.classList.toggle("is-on", b === btn));
});

/* ---------- step transitions ---------- */
const urlInput = document.getElementById("urlInput");
const urlErr = document.getElementById("urlErr");

document.getElementById("sampleBtn").addEventListener("click", () => {
  urlInput.value = "https://www.instagram.com/reel/C8xK2vthis_is_a_sample/";
  urlErr.textContent = "";
});

document.getElementById("linkForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const v = urlInput.value.trim();
  if (!/instagram\.com\/(reel|p|tv)\//i.test(v)) {
    urlErr.textContent = "Enter a valid Instagram reel/post link.";
    urlInput.focus();
    return;
  }
  urlErr.textContent = "";
  await process("Downloading & transcribing…", 2600);
  renderTranscript();
  showStep(1);
});

document.getElementById("toAnalyze").addEventListener("click", async () => {
  await process("Analysing the video…", 2400);
  renderTeardown();
  showStep(2);
});

document.getElementById("toScript").addEventListener("click", async () => {
  await process("Writing 3 accounting scripts…", 2400);
  renderScriptOptions();
  showStep(3);
});

const presenter = document.getElementById("presenter");
const finalCaption = document.getElementById("finalCaption");
const finalHashtags = document.getElementById("finalHashtags");

document.getElementById("toGenerate").addEventListener("click", () => {
  const s = DATA.scripts[selectedScript];
  document.getElementById("rPresenter").textContent = presenter.value;
  document.getElementById("rTitle").textContent = s.title;
  document.getElementById("rFormat").textContent = `Vertical · 0:20 · ${selectedQuality}p · WebM`;
  finalCaption.value = s.caption;
  finalHashtags.value = s.hashtags;
  showStep(4);
  startRender();
});

/* ---------- render + download ---------- */
const renderScreen = document.getElementById("renderScreen");
const rStatus = document.getElementById("rStatus");
const downloadBtn = document.getElementById("downloadBtn");
let reelBlob = null;

async function startRender() {
  renderScreen.classList.add("rendering");
  renderScreen.classList.remove("ready");
  renderScreen.innerHTML = '<div class="render__play">▶</div>';
  rStatus.textContent = "Rendering…";
  downloadBtn.disabled = true;
  document.getElementById("doneBlock").hidden = true;

  const s = DATA.scripts[selectedScript];
  const [blob] = await Promise.all([
    recordReel(s.title, presenter.value),
    process("Generating video…", 3000),
  ]);
  reelBlob = blob;

  renderScreen.classList.remove("rendering");
  renderScreen.classList.add("ready");
  if (blob && blob.type.startsWith("video")) {
    const v = document.createElement("video");
    v.src = URL.createObjectURL(blob);
    v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
    renderScreen.innerHTML = "";
    renderScreen.appendChild(v);
    v.play().catch(() => {});
  }
  rStatus.textContent = "Ready to download";
  downloadBtn.disabled = false;
}

function slug(t) { return t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""); }

downloadBtn.addEventListener("click", () => {
  if (!reelBlob) return;
  const ext = reelBlob.type.startsWith("video") ? "webm" : "txt";
  const a = document.createElement("a");
  a.href = URL.createObjectURL(reelBlob);
  a.download = `aqqrue-${slug(DATA.scripts[selectedScript].title)}.${ext}`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  rStatus.textContent = "Downloaded ✓";
  document.getElementById("doneBlock").hidden = false;
});

/* ---------- render a short branded reel to a real WebM blob ---------- */
function recordReel(title, presenterName) {
  return new Promise((resolve) => {
    let settled = false;
    const fallback = () => {
      if (settled) return; settled = true;
      const s = DATA.scripts[selectedScript];
      resolve(new Blob([`Aqqrue Studio — Reel package\n\nTitle: ${title}\nPresenter: ${presenterName}\n\nCaption:\n${s.caption}\n\nHashtags:\n${s.hashtags}`], { type: "text/plain" }));
    };
    // safety net: never hang the workflow
    const guard = setTimeout(fallback, 5000);
    try {
      if (typeof MediaRecorder === "undefined") { clearTimeout(guard); return fallback(); }
      const H = selectedQuality, W = Math.round(H * 9 / 16), k = H / 960;
      const cv = document.createElement("canvas");
      cv.width = W; cv.height = H;
      const ctx = cv.getContext("2d");
      const stream = cv.captureStream(30);
      const rec = new MediaRecorder(stream, { mimeType: "video/webm" });
      const chunks = [];
      rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
      rec.onstop = () => {
        clearTimeout(guard);
        if (settled) return;
        if (chunks.length) { settled = true; resolve(new Blob(chunks, { type: "video/webm" })); }
        else fallback();
      };

      const wrapText = (text, x, y, maxW, lh) => {
        const words = text.split(" "); let line = ""; let yy = y;
        for (const w of words) {
          if (ctx.measureText(line + w).width > maxW && line) { ctx.fillText(line.trim(), x, yy); line = ""; yy += lh; }
          line += w + " ";
        }
        ctx.fillText(line.trim(), x, yy);
        return yy;
      };

      rec.start();
      // stop on a timer so it completes even if rAF is throttled (hidden tab)
      setTimeout(() => { if (rec.state !== "inactive") rec.stop(); }, 3000);
      const start = performance.now();
      const draw = (now) => {
        const t = (now - start) / 1000;
        const g = ctx.createLinearGradient(0, 0, W, H);
        g.addColorStop(0, "#19483E"); g.addColorStop(1, "#3D3645");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

        // excel-cell motif row, animated
        const cells = 6, cw = 56 * k, gap = 14 * k, total = cells * cw + (cells - 1) * gap;
        const sx = (W - total) / 2;
        for (let i = 0; i < cells; i++) {
          const pulse = Math.sin(t * 2 + i * 0.6) * 0.5 + 0.5;
          ctx.fillStyle = i === 2 ? "#ABFF65" : `rgba(196,233,196,${0.25 + pulse * 0.35})`;
          ctx.beginPath();
          ctx.roundRect(sx + i * (cw + gap), 150 * k + (i === 2 ? -pulse * 10 * k : 0), cw, cw, 10 * k);
          ctx.fill();
        }

        // wordmark
        ctx.fillStyle = "#ABFF65"; ctx.font = `800 ${30 * k}px Georgia`; ctx.textAlign = "center";
        ctx.fillText("AQQRUE studio", W / 2, 100 * k);

        // title
        ctx.fillStyle = "#F8F5FB"; ctx.font = `300 ${52 * k}px Georgia`;
        wrapText(title, W / 2, 460 * k, W - 120 * k, 60 * k);

        // presenter
        ctx.fillStyle = "rgba(248,245,251,0.7)"; ctx.font = `500 ${24 * k}px Georgia`;
        ctx.fillText("with " + presenterName, W / 2, 640 * k);

        // progress bar
        const p = Math.min(1, t / 3);
        ctx.fillStyle = "rgba(255,255,255,0.15)";
        ctx.beginPath(); ctx.roundRect(80 * k, 860 * k, W - 160 * k, 8 * k, 4 * k); ctx.fill();
        ctx.fillStyle = "#ABFF65";
        ctx.beginPath(); ctx.roundRect(80 * k, 860 * k, (W - 160 * k) * p, 8 * k, 4 * k); ctx.fill();

        if (t < 3 && rec.state !== "inactive") requestAnimationFrame(draw);
      };
      requestAnimationFrame(draw);
    } catch (e) {
      clearTimeout(guard);
      fallback();
    }
  });
}

/* ---------- reset ---------- */
function reset() {
  maxReached = 0;
  urlInput.value = "";
  urlErr.textContent = "";
  document.getElementById("doneBlock").hidden = true;
  nodes.forEach((n) => n.classList.remove("is-done"));
  showStep(0);
}
document.getElementById("resetBtn").addEventListener("click", reset);
document.getElementById("againBtn").addEventListener("click", reset);

/* init */
showStep(0);

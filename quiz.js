(() => {
  /* ------------------------------------------------------------------
     "Which destination fits you?" — 10 question matcher.
     Every answer gives weighted votes to destinations; the highest
     scoring destination wins and is linked to its guide.
  ------------------------------------------------------------------ */
  const MOUNT = document.getElementById("quizMount");
  if (!MOUNT) return;

  const QUESTIONS = [
    {
      q: "What should the landscape look like when you open the curtains?",
      opts: [
        ["Turquoise sea and white sand", { maldivler: 3, seyşeller: 3, "bora-bora": 2, palawan: 2 }],
        ["Volcanic cones, valleys and rock formations", { kapadokya: 3, santorini: 2, jeju: 2, bali: 2 }],
        ["Big mountains with glaciers and lakes", { banff: 3, moraine: 3, geiranger: 2, queenstown: 2, yosemite: 2 }],
        ["Old cities, stone streets and monuments", { roma: 2, prag: 3, dubrovnik: 2, mardin: 2, londra: 2 }],
        ["Rainforest, wildlife and open plains", { serengeti: 3, zanzibar: 2, galapagos: 2, bali: 1 }]
      ]
    },
    {
      q: "How much heat can you take?",
      opts: [
        ["I want it hot — 30°C and above", { maldivler: 2, bangkok: 2, singapur: 2, kahire: 2, zanzibar: 2, dubai: 2 }],
        ["Warm and sunny, around 25°C", { antalya: 2, izmir: 2, barselona: 2, amalfi: 2, santorini: 2, sidney: 2 }],
        ["Mild and pleasant, 18–24°C", { paris: 2, roma: 2, kapadokya: 2, kyoto: 2, londra: 2, venedik: 2 }],
        ["Cool is fine — I'll bring a jacket", { reykjavik: 2, geiranger: 2, banff: 2, queenstown: 2, jokulsarlon: 2 }],
        ["I love cold and snow", { jokulsarlon: 3, reykjavik: 2, matterhorn: 2, queenstown: 2, seul: 1 }]
      ]
    },
    {
      q: "Pick the day you would actually enjoy most.",
      opts: [
        ["Hiking a trail at sunrise", { yosemite: 3, banff: 2, moraine: 2, queenstown: 2, jeju: 2, geiranger: 2 }],
        ["Diving or snorkelling a reef", { maldivler: 3, palawan: 2, galapagos: 2, seyşeller: 2, bali: 2 }],
        ["Eating my way through markets", { gaziantep: 3, singapur: 2, istanbul: 2, bangkok: 2, meksika: 2 }],
        ["Museums, palaces and old quarters", { paris: 3, roma: 2, istanbul: 2, londra: 2, viyana: 1, prag: 2 }],
        ["A boat trip on the water", { halong: 3, geiranger: 2, venedik: 2, amalfi: 2, "bora-bora": 2 }]
      ]
    },
    {
      q: "What kind of accommodation sounds right?",
      opts: [
        ["Overwater villa or beach bungalow", { maldivler: 3, "bora-bora": 3, seyşeller: 2, zanzibar: 2, palawan: 2 }],
        ["A cave room carved into rock", { kapadokya: 3, santorini: 3, petra: 1, mardin: 1 }],
        ["A riad or courtyard house in an old town", { marakes: 3, mardin: 2, havana: 2, dubrovnik: 1, sevil: 1 }],
        ["A cabin or chalet with a mountain view", { banff: 3, queenstown: 2, matterhorn: 2, geiranger: 2, yosemite: 2 }],
        ["A city hotel near the metro", { tokyo: 2, seul: 2, londra: 2, "new-york": 2, singapur: 2, barselona: 2 }]
      ]
    },
    {
      q: "How do you want to get around?",
      opts: [
        ["Walk everywhere", { venedik: 2, dubrovnik: 2, mardin: 2, kyoto: 2, prag: 2, amalfi: 2 }],
        ["Public transport and trains", { tokyo: 3, seul: 2, londra: 2, paris: 2, singapur: 2, roma: 1 }],
        ["Rent a car and drive", { banff: 2, queenstown: 2, jeju: 2, reykjavik: 2, "cape-town": 2, yosemite: 2 }],
        ["Boats and ferries", { maldivler: 2, seyşeller: 2, geiranger: 2, halong: 2, amalfi: 2, santorini: 2 }],
        ["A tour guide who handles everything", { serengeti: 3, petra: 2, "machu-picchu": 2, kahire: 2, "tac-mahal": 2 }]
      ]
    },
    {
      q: "Which food would you cross a border for?",
      opts: [
        ["Grilled meat, bread and baklava", { gaziantep: 3, istanbul: 2, izmir: 2, antalya: 2, trabzon: 1 }],
        ["Fresh fish, ceviche and seafood", { "machu-picchu": 3, galapagos: 2, amalfi: 2, seyşeller: 2, izmir: 2 }],
        ["Noodles, rice bowls and street food", { bangkok: 3, tokyo: 2, singapur: 2, seul: 2, kyoto: 2 }],
        ["Pasta, pizza and wine", { roma: 3, venedik: 2, amalfi: 2, barselona: 2, paris: 1 }],
        ["Spicy curries and tagines", { marakes: 3, "tac-mahal": 2, bali: 2, bangkok: 2, zanzibar: 2 }]
      ]
    },
    {
      q: "How much do other people bother you?",
      opts: [
        ["I need quiet, empty places", { jokulsarlon: 2, moraine: 2, galapagos: 2, geiranger: 2, patagonya: 2, jeju: 1 }],
        ["A bit of life is nice", { antalya: 2, izmir: 2, dubrovnik: 2, barselona: 2, queenstown: 2 }],
        ["I like busy, buzzy streets", { istanbul: 3, bangkok: 2, "new-york": 2, tokyo: 2, meksika: 2 }],
        ["I want a famous landmark, crowds and all", { paris: 3, roma: 2, venedik: 2, "tac-mahal": 2, londra: 2 }],
        ["Crowds are fine if the view is worth it", { "machu-picchu": 2, santorini: 2, halong: 2, pamukkale: 2, petra: 2 }]
      ]
    },
    {
      q: "How long is your trip?",
      opts: [
        ["A long weekend (3–4 days)", { dubrovnik: 2, venedik: 2, amalfi: 2, prag: 2, barselona: 2, kapadokya: 2 }],
        ["One week", { paris: 2, roma: 2, istanbul: 2, kyoto: 2, reykjavik: 2, santorini: 2 }],
        ["Two weeks", { banff: 2, queenstown: 2, yosemite: 2, meksika: 2, singapur: 1, bali: 2 }],
        ["A month or more", { bali: 3, bangkok: 2, meksika: 2, "cape-town": 2, seul: 2 }],
        ["As long as it takes", { "machu-picchu": 2, serengeti: 2, galapagos: 2, yosemite: 2, queenstown: 2 }]
      ]
    },
    {
      q: "What do you want to bring home in your camera?",
      opts: [
        ["Sunrise light and mist", { kapadokya: 3, santorini: 2, halong: 2, moraine: 2, kyoto: 2 }],
        ["Wildlife close enough to hear", { serengeti: 3, galapagos: 3, zanzibar: 1, jeju: 1, yosemite: 1 }],
        ["Architecture and street life", { londra: 2, paris: 2, roma: 2, havana: 2, mardin: 2, meksika: 2 }],
        ["Water in every shade of blue", { maldivler: 3, "bora-bora": 3, palawan: 2, seyşeller: 2, plitvice: 2 }],
        ["Aurora or midnight sun", { reykjavik: 3, jokulsarlon: 2, geiranger: 2, banff: 1, queenstown: 1 }]
      ]
    },
    {
      q: "Finally: how much does the budget matter?",
      opts: [
        ["I am travelling on a budget", { bangkok: 2, bali: 2, meksika: 2, mardin: 2, "sanliurfa": 2, konya: 2, kahire: 2 }],
        ["Mid-range, good value", { kapadokya: 2, izmir: 2, antalya: 2, prag: 2, barselona: 2, kyoto: 2 }],
        ["Comfort matters more than price", { paris: 2, londra: 2, tokyo: 2, singapur: 2, roma: 2, venedik: 2 }],
        ["I saved up for something special", { maldivler: 3, "bora-bora": 3, seyşeller: 3, queenstown: 2 }],
        ["Whatever it costs, this is once in a lifetime", { galapagos: 2, "machu-picchu": 2, serengeti: 2, reykjavik: 2, jokulsarlon: 2 }]
      ]
    }
  ];

  /* every destination id used above, resolved against data.js at runtime */
  const D = (window.DESTINATIONS || []).map((d) => d.id);
  const known = new Set(D);

  let idx = 0;
  let answered = false;
  let scores = {};
  const picks = [];

  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const byId = (id) => (window.DESTINATIONS || []).find((d) => d.id === id);
  const fmt = (n) => String(n);

  function bar() {
    const pct = Math.round((idx / QUESTIONS.length) * 100);
    return `<div class="rs-quiz-top">
        <span class="rs-badge-muted">Question ${Math.min(idx + 1, QUESTIONS.length)} / ${QUESTIONS.length}</span>
        <span class="rs-badge-muted">${picks.length} answered</span>
      </div>
      <div class="rs-quiz-bar"><span style="width:${pct}%"></span></div>`;
  }

  function start() {
    idx = 0; answered = false; scores = {}; picks.length = 0;
    render();
  }

  function render() {
    if (idx >= QUESTIONS.length) return renderResult();
    const q = QUESTIONS[idx];
    MOUNT.innerHTML = `
      <div class="rs-quiz-card">
        ${bar()}
        <h3 class="rs-quiz-q">${esc(q.q)}</h3>
        <div class="rs-quiz-opts">
          ${q.opts.map((o, i) => `<button type="button" class="rs-quiz-opt" data-opt="${i}">${String.fromCharCode(65 + i)}. ${esc(o[0])}</button>`).join("")}
        </div>
        <p class="rs-quiz-hint" id="quizHint" aria-live="polite"></p>
        <div class="rs-quiz-nav">
          <button type="button" class="btn btn-ghost btn-small" id="quizBack" ${idx === 0 ? "disabled" : ""}><i class="fa-solid fa-arrow-left"></i> Back</button>
          <button type="button" class="btn btn-ghost btn-small" id="quizRestart"><i class="fa-solid fa-rotate-left"></i> Start over</button>
        </div>
      </div>`;
    MOUNT.querySelectorAll("[data-opt]").forEach((b) => b.addEventListener("click", () => choose(Number(b.dataset.opt))));
    MOUNT.querySelector("#quizBack").addEventListener("click", () => {
      if (idx === 0) return;
      const prev = picks.pop();
      if (prev) Object.entries(prev).forEach(([k, v]) => (scores[k] -= v));
      idx--; answered = false; render();
    });
    MOUNT.querySelector("#quizRestart").addEventListener("click", start);
  }

  function choose(i) {
    if (answered) return;
    answered = true;
    const votes = QUESTIONS[idx].opts[i][1];
    Object.entries(votes).forEach(([k, v]) => (scores[k] = (scores[k] || 0) + v));
    picks.push(votes);
    const target = Object.entries(votes).sort((a, b) => b[1] - a[1])[0][0];
    const dest = byId(target);
    const hint = MOUNT.querySelector("#quizHint");
    if (hint) {
      hint.innerHTML = dest
        ? `Recorded. That answer leans towards <button type="button" class="linkish" data-open="${dest.id}">${esc(dest.name)}</button> &mdash; but the final match weighs all ten answers.`
        : "Recorded.";
    }
    MOUNT.querySelectorAll("[data-opt]").forEach((b) => (b.disabled = true));
    window.setTimeout(() => { idx++; answered = false; render(); }, 550);
  }

  function renderResult() {
    const ranked = Object.entries(scores)
      .filter(([k]) => known.has(k))
      .sort((a, b) => b[1] - a[1]);
    const best = ranked[0];
    const top = ranked.slice(0, 5).map(([id]) => id).filter((id) => byId(id));
    const max = best ? best[1] : 1;
    const dest = best && byId(best[0]);
    MOUNT.innerHTML = `
      <div class="rs-quiz-card rs-quiz-result">
        ${dest ? `
        <p class="eyebrow">Your #1 match</p>
        <div class="rs-match">
          <button type="button" class="rs-match-media" data-open="${dest.id}" aria-label="Open ${esc(dest.name)}">
            <img src="${esc(dest.thumb || dest.image)}" alt="${esc(dest.name)}" loading="lazy" onerror="this.onerror=null;this.src='${esc(dest.fallbackImg || "./assets/wp/mediterranean-coast.webp")}';">
          </button>
          <div class="rs-match-text">
            <h3>${esc(dest.name)}</h3>
            <p class="card-place"><i class="fa-solid fa-location-dot"></i> ${esc(dest.place)}</p>
            <p>${esc(dest.summary)}</p>
            <p class="rs-match-meta"><span><b>Best time</b> ${esc(dest.bestText)}</span><span><b>Flight</b> ${esc(dest.flight)}</span></p>
            <div class="rs-quiz-nav">
              <button type="button" class="btn btn-primary btn-small" data-open="${dest.id}"><i class="fa-solid fa-book-open"></i> Open the guide</button>
              <a class="btn btn-ghost btn-small" href="./${esc(dest.id)}.html">City page</a>
            </div>
          </div>
        </div>` : `<h3 class="rs-quiz-q">No match yet</h3><p>Answer the questions to see your match.</p>`}
        <h4 class="rs-quiz-sub">Your runners-up</h4>
        <ol class="rs-quiz-rank">
          ${ranked.slice(0, 10).map(([id, v]) => {
            const d = byId(id);
            if (!d) return "";
            const pct = Math.round((v / max) * 100);
            return `<li><button type="button" class="rs-rank-row" data-open="${id}">
              <span class="rs-rank-name">${esc(d.name)}<small>${esc(d.place)}</small></span>
              <span class="rs-rank-bar"><i style="width:${pct}%"></i></span>
            </button></li>`;
          }).join("")}
        </ol>
        <div class="rs-quiz-nav">
          <button type="button" class="btn btn-primary btn-small" id="quizAgain"><i class="fa-solid fa-rotate-right"></i> Answer again</button>
          <a class="btn btn-ghost btn-small" href="./articles.html">Read the travel articles</a>
        </div>
      </div>`;
    MOUNT.querySelector("#quizAgain").addEventListener("click", start);
  }

  start();
})();

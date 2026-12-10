// DigitalSheet Studio — Topic-Windowed Interactive Worksheet, Quick-Jump Popup, Simulators & PDF Export

(function () {
  const CHAPTER = window.DIGITAL_CHAPTER || { topics: [], sets: {} };
  const SVGS = window.DIGITAL_SVGS || {};
  const B = window.DIGITAL_SVG_BUILDERS || {};

  const WINDOW_OPTIONS = [
    { id: "all", code: "ทั้งหมด", short: "รวมทั้งบทที่ 3", full: "ทั้งหมด (3.1–3.6 & ท้ายบท)" },
    { id: "t31", code: "3.1", short: "สัจพจน์ & เกต", full: "3.1 สัจพจน์ & เกตพื้นฐาน" },
    { id: "t32", code: "3.2", short: "ทฤษฎี & ลดรูป", full: "3.2 ทฤษฎีและการลดรูป" },
    { id: "t33", code: "3.3", short: "Canonical & SOP/POS", full: "3.3 Canonical & Standard Forms" },
    { id: "t34", code: "3.4", short: "16 ฟังก์ชัน & 74xx", full: "3.4 ตัวกระทำ 16 แบบ & ไอซี 74xx" },
    { id: "t35", code: "3.5", short: "เกตสากล NAND/NOR", full: "3.5 เกต 8 ชนิด & NAND/NOR" },
    { id: "t36", code: "3.6", short: "ขยายอินพุต & XOR", full: "3.6 ขยายอินพุต & Parity/XOR" },
    { id: "ex3", code: "ท้ายบท", short: "แบบฝึกหัด 3.1–3.8", full: "แบบฝึกหัดท้ายบท 3.1–3.8" }
  ];

  const state = {
    activeTopicWindow: "all", // "all" | "t31" | ... | "ex3"
    activeSet: "original",    // "original" | "practice"
    selectedTopics: CHAPTER.topics.map((t) => t.id),
    showNotes: true,
    showSims: true,
    showExamples: true,
    showProblems: true,
    showLines: true,
    showSolutions: false,
    pageBreakTopics: false,
    showStudentBar: true,
    docTitle: "เอกสารประกอบการเรียน Digital Systems & Microprocessor",
    docOrg: "อ้างอิงบทที่ 3 พีชคณิตบูลีนและลอจิกเกท • สไลด์สอนครั้งที่ 3",
    docSub: "บทที่ 3: พีชคณิตบูลีนและลอจิกเกท (Boolean Algebra & Logic Gates)"
  };

  let quickJumpOpen = false;
  let quickJumpFilterTopic = "all";
  let activeScrollSectionId = "t31";
  let scrollSpyObserver = null;
  let jumpHighlightTimer = null;
  const openInlineExamples = new Set();
  const openInlineProblems = new Set();

  // Simulator interactive states
  const simState = {
    gateType: "AND",
    gateA: 1,
    gateB: 0,
    timingGate: "AND",
    timingA: [0, 1, 1, 0, 1, 0, 1, 0],
    timingB: [0, 0, 1, 1, 1, 0, 0, 1],
    mintermOutputs: [0, 1, 0, 0, 1, 1, 1, 1], // defaults to F = x + y'z
    ctrlBits: [1, 0, 1, 1],
    ctrlX: 1,
    parityBits: [1, 0, 0, 0, 0, 0, 1] // ASCII 'A'
  };

  // ---------- Helpers ----------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getTopicById(id) {
    return CHAPTER.topics.find((t) => t.id === id);
  }

  function getWindowOpt(id) {
    return WINDOW_OPTIONS.find((w) => w.id === id) || WINDOW_OPTIONS[0];
  }

  function getVisibleTopics() {
    if (state.activeTopicWindow !== "all") {
      const t = getTopicById(state.activeTopicWindow);
      return t ? [t] : [];
    }
    return CHAPTER.topics.filter((t) => state.selectedTopics.includes(t.id));
  }

  function buildAnswerLines(count) {
    if (!state.showLines || state.showSolutions || !count) return "";
    let html = '<div class="answer-lines">';
    for (let i = 0; i < count; i++) {
      html += '<div class="answer-line"></div>';
    }
    html += "</div>";
    return html;
  }

  // Hydrate URL query parameters
  function loadStateFromQuery() {
    const params = new URLSearchParams(window.location.search);
    const reqTopic = params.get("topic");
    if (reqTopic && WINDOW_OPTIONS.some((w) => w.id === reqTopic)) {
      state.activeTopicWindow = reqTopic;
      quickJumpFilterTopic = reqTopic;
    }
    const reqSet = params.get("set");
    if (reqSet && CHAPTER.sets[reqSet]) {
      state.activeSet = reqSet;
    }
    const preset = params.get("preset");
    if (preset) applyPreset(preset, { skipRender: true });
    return params.get("sub") || "";
  }

  function syncUrlQuery(pushHistory = false) {
    const url = new URL(window.location.href);
    url.searchParams.set("topic", state.activeTopicWindow);
    url.searchParams.set("set", state.activeSet);
    const strUrl = url.toString();
    if (pushHistory) {
      history.pushState({ topic: state.activeTopicWindow }, "", strUrl);
    } else {
      history.replaceState({ topic: state.activeTopicWindow }, "", strUrl);
    }
  }

  // ---------- KaTeX Auto-Render (Resilient to defer loading) ----------
  let katexRetryCount = 0;
  function renderKaTeX(targetEl) {
    const el = targetEl || document.getElementById("worksheetRoot");
    if (!el) return;
    if (typeof window.renderMathInElement === "function") {
      katexRetryCount = 0;
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false,
          strict: false
        });
      } catch (e) {
        console.warn("KaTeX render warning:", e);
      }
    } else if (katexRetryCount < 30) {
      katexRetryCount += 1;
      setTimeout(() => renderKaTeX(el), 80);
    }
  }

  // ---------- SVG Hydration ----------
  function hydrateSvgs(root) {
    root.querySelectorAll("[data-svg]").forEach((el) => {
      const key = el.getAttribute("data-svg");
      if (SVGS[key]) {
        el.innerHTML = SVGS[key];
      }
    });
  }

  // ---------- Interactive Simulators ----------
  function evalGate(type, a, b) {
    switch (type) {
      case "AND": return a & b;
      case "OR": return a | b;
      case "NOT": return a ? 0 : 1;
      case "NAND": return (a & b) ? 0 : 1;
      case "NOR": return (a | b) ? 0 : 1;
      case "XOR": return a ^ b;
      case "XNOR": return (a ^ b) ? 0 : 1;
      default: return 0;
    }
  }

  function renderGateExplorerSim(container) {
    const g = simState.gateType;
    const isNot = g === "NOT";
    const a = simState.gateA;
    const b = simState.gateB;
    const out = evalGate(g, a, b);
    const gates = ["AND", "OR", "NOT", "NAND", "NOR", "XOR", "XNOR"];
    const eqMap = {
      AND: "X = A · B",
      OR: "X = A + B",
      NOT: "X = A'",
      NAND: "X = (A · B)'",
      NOR: "X = (A + B)'",
      XOR: "X = A ⊕ B",
      XNOR: "X = (A ⊕ B)'"
    };

    // Build live SVG schematic
    let svgInner = "";
    const colA = a ? B.NS.wireHi : B.NS.wireLo;
    const colB = b ? B.NS.wireHi : B.NS.wireLo;
    const colOut = out ? B.NS.accent : B.NS.wireLo;
    const isCurved = ["OR", "NOR", "XOR", "XNOR"].includes(g);
    const inX = g === "XOR" || g === "XNOR" ? 66 : isCurved ? 71 : 68;
    const outX = g === "NOT" ? 102 : ["AND", "OR", "XOR"].includes(g) ? 112 : g === "NAND" ? 117 : 120;

    if (isNot) {
      svgInner += B.txt(18, 44, `A = ${a}`, { size: 12, fill: colA });
      svgInner += B.wire(`M50,40 L68,40`, { stroke: colA, sw: 2.5 });
      svgInner += B.drawGate("NOT", 68, 40, { stroke: B.NS.stroke });
    } else {
      svgInner += B.txt(14, 31, `A = ${a}`, { size: 12, fill: colA });
      svgInner += B.txt(14, 57, `B = ${b}`, { size: 12, fill: colB });
      svgInner += B.wire(`M48,27 L${inX},27`, { stroke: colA, sw: 2.5 });
      svgInner += B.wire(`M48,53 L${inX},53`, { stroke: colB, sw: 2.5 });
      svgInner += B.drawGate(g, 68, 40, { stroke: B.NS.stroke });
    }
    svgInner += B.wire(`M${outX},40 L156,40`, { stroke: colOut, sw: 2.6 });
    svgInner += `<circle cx="172" cy="40" r="11" fill="${out ? "#2563eb" : "#e2e8f0"}" stroke="${out ? "#1d4ed8" : "#94a3b8"}" stroke-width="2"/>`;
    svgInner += B.txt(172, 44, String(out), { anchor: "middle", size: 12, fill: out ? "#ffffff" : "#475569" });
    svgInner += B.txt(192, 44, eqMap[g], { size: 12, fill: B.NS.accent });
    const liveSvg = B.wrapSvg(276, 80, svgInner);

    // Truth table rows
    const rows = isNot
      ? [[0], [1]]
      : [[0, 0], [0, 1], [1, 0], [1, 1]];
    const trs = rows
      .map((r) => {
        const res = evalGate(g, r[0], r[1] ?? 0);
        const match = isNot ? r[0] === a : r[0] === a && r[1] === b;
        return `<tr class="${match ? "row-highlight" : ""}"><td>${r[0]}</td>${isNot ? "" : `<td>${r[1]}</td>`}<td>${res}</td></tr>`;
      })
      .join("");

    container.innerHTML = `
      <div class="sim-panel">
        <div class="sim-header">
          <div class="sim-title">⚡ สื่อจำลองโต้ตอบ 1: ทดลองลอจิกเกต &amp; ตารางค่าความจริง (${g})</div>
          <div class="sim-pills">
            ${gates.map((gt) => `<button type="button" class="sim-pill${gt === g ? " active" : ""}" data-sim-gate="${gt}">${gt}</button>`).join("")}
          </div>
        </div>
        <div class="sim-controls-bar">
          <button type="button" class="bit-toggle-btn${a ? " is-one" : ""}" data-toggle-input="A">คลิกเปลี่ยน A = ${a}</button>
          ${isNot ? "" : `<button type="button" class="bit-toggle-btn${b ? " is-one" : ""}" data-toggle-input="B">คลิกเปลี่ยน B = ${b}</button>`}
          <span class="sim-output-badge${out ? " is-one" : ""}">Output X = ${out}</span>
        </div>
        <div class="sim-grid-2">
          <div class="svg-inline">${liveSvg}</div>
          <table class="data-table compact center-cols" style="max-width:210px;margin:0 auto;">
            <thead><tr><th>A</th>${isNot ? "" : "<th>B</th>"}<th>X</th></tr></thead>
            <tbody>${trs}</tbody>
          </table>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-sim-gate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        simState.gateType = btn.dataset.simGate;
        renderGateExplorerSim(container);
      });
    });
    container.querySelectorAll("[data-toggle-input]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.toggleInput === "A") simState.gateA ^= 1;
        else simState.gateB ^= 1;
        renderGateExplorerSim(container);
      });
    });
  }

  function renderTimingSim(container) {
    const g = simState.timingGate;
    const outBits = simState.timingA.map((a, i) => evalGate(g, a, simState.timingB[i]));
    const gates = ["AND", "OR", "NAND", "NOR", "XOR"];

    const svg = B.timingDiagram({
      slotW: 40,
      labels: ["t₀", "t₁", "t₂", "t₃", "t₄", "t₅", "t₆", "t₇", "t₈"],
      signals: [
        { name: "A", bits: simState.timingA, color: "#334155" },
        { name: "B", bits: simState.timingB, color: "#0d9488" },
        { name: `X (${g})`, bits: outBits, color: "#2563eb" }
      ]
    });

    const rowButtons = (sigName, arr) =>
      arr
        .map((v, idx) => `<button type="button" class="slot-bit-btn${v ? " is-one" : ""}" data-t-sig="${sigName}" data-t-idx="${idx}">${v}</button>`)
        .join("");

    container.innerHTML = `
      <div class="sim-panel">
        <div class="sim-header">
          <div class="sim-title">📊 สื่อจำลองโต้ตอบ 2: Timing Diagram Generator (${g})</div>
          <div class="sim-pills">
            ${gates.map((gt) => `<button type="button" class="sim-pill${gt === g ? " active" : ""}" data-timing-gate="${gt}">${gt}</button>`).join("")}
          </div>
        </div>
        <div class="timing-bits-editor">
          <div class="timing-bit-row"><span class="timing-bit-label">A:</span>${rowButtons("A", simState.timingA)}</div>
          <div class="timing-bit-row"><span class="timing-bit-label">B:</span>${rowButtons("B", simState.timingB)}</div>
        </div>
        <div class="svg-inline">${svg}</div>
      </div>
    `;

    container.querySelectorAll("[data-timing-gate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        simState.timingGate = btn.dataset.timingGate;
        renderTimingSim(container);
      });
    });
    container.querySelectorAll("[data-t-sig]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.tIdx);
        if (btn.dataset.tSig === "A") simState.timingA[idx] ^= 1;
        else simState.timingB[idx] ^= 1;
        renderTimingSim(container);
      });
    });
  }

  function renderMintermBuilderSim(container) {
    const f = simState.mintermOutputs;
    const minNames = ["x'y'z'", "x'y'z", "x'yz'", "x'yz", "xy'z'", "xy'z", "xyz'", "xyz"];
    const maxNames = ["x+y+z", "x+y+z'", "x+y'+z", "x+y'+z'", "x'+y+z", "x'+y+z'", "x'+y'+z", "x'+y'+z'"];
    const somIdx = [];
    const pomIdx = [];
    f.forEach((v, i) => (v === 1 ? somIdx.push(i) : pomIdx.push(i)));

    const somAlg = somIdx.length ? somIdx.map((i) => minNames[i]).join(" + ") : "0";
    const somStr = somIdx.length ? `Σ(${somIdx.join(", ")})` : "0";
    const pomStr = pomIdx.length ? `Π(${pomIdx.join(", ")})` : "1";
    const compStr = pomIdx.length ? `Σ(${pomIdx.join(", ")})` : "0";
    const pomAlg = pomIdx.length ? pomIdx.map((i) => `(${maxNames[i]})`).join("") : "1";

    const rowsHtml = f
      .map((val, idx) => {
        const x = (idx >> 2) & 1;
        const y = (idx >> 1) & 1;
        const z = idx & 1;
        return `
          <tr class="${val ? "row-highlight" : ""}">
            <td>${idx}</td><td>${x}</td><td>${y}</td><td>${z}</td>
            <td>m<sub>${idx}</sub> (${minNames[idx]})</td>
            <td>M<sub>${idx}</sub> (${maxNames[idx]})</td>
            <td><button type="button" class="slot-bit-btn${val ? " is-one" : ""}" data-mt-idx="${idx}">${val}</button></td>
          </tr>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="sim-panel">
        <div class="sim-header">
          <div class="sim-title">🧮 สื่อจำลองโต้ตอบ 3: สร้าง Minterm / Maxterm (คลิกเปลี่ยนค่า F ในตาราง)</div>
          <button type="button" class="sim-pill" id="btnResetMinterm">รีเซ็ตเป็น F₁ = x + y'z</button>
        </div>
        <table class="data-table compact center-cols">
          <thead><tr><th>#</th><th>x</th><th>y</th><th>z</th><th>Minterm</th><th>Maxterm</th><th>ค่า F (คลิก)</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
        <div class="sim-result-box">
          <div><strong>Sum of Minterms (SOM):</strong> F = <strong>${somStr}</strong> = ${somAlg}</div>
          <div><strong>Product of Maxterms (POM):</strong> F = <strong>${pomStr}</strong> = ${pomAlg}</div>
          <div><strong>Complement (F'):</strong> F' = <strong>${compStr}</strong></div>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-mt-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.mtIdx);
        simState.mintermOutputs[idx] ^= 1;
        renderMintermBuilderSim(container);
      });
    });
    container.querySelector("#btnResetMinterm")?.addEventListener("click", () => {
      simState.mintermOutputs = [0, 1, 0, 0, 1, 1, 1, 1];
      renderMintermBuilderSim(container);
    });
  }

  function renderParityCtrlSim(container) {
    const aBits = simState.ctrlBits;
    const x = simState.ctrlX;
    const yBits = aBits.map((b) => b ^ x);

    const pData = simState.parityBits;
    const ones = pData.reduce((s, v) => s + v, 0);
    const xor7 = ones % 2;
    const parityBit = xor7 ^ 1; // Odd parity generator ends with NOT
    const totalOnes = ones + parityBit;

    container.innerHTML = `
      <div class="sim-panel">
        <div class="sim-header">
          <div class="sim-title">🔀 สื่อจำลองโต้ตอบ 4: 4-Bit Controlled Inverter &amp; 8-Bit Odd Parity Generator</div>
        </div>
        <div class="two-col-tables">
          <div class="sim-result-box">
            <div><strong>1) Controlled Inverter (รูปที่ 3.20):</strong></div>
            <div class="sim-controls-bar" style="margin-top:6px;">
              <span>A<sub>3..0</sub>:</span>
              ${aBits.map((v, i) => `<button type="button" class="slot-bit-btn${v ? " is-one" : ""}" data-ctrl-a="${i}">${v}</button>`).join("")}
              <button type="button" class="bit-toggle-btn${x ? " is-one" : ""}" data-ctrl-x="1">X = ${x} (${x ? "Invert" : "Pass"})</button>
            </div>
            <div>เอาต์พุต <strong>Y<sub>3..0</sub> = ${yBits.join("")}</strong></div>
          </div>

          <div class="sim-result-box">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong>2) Odd Parity Generator (รูปที่ 3.19):</strong>
              <button type="button" class="sim-pill" id="btnAsciiA">โหลด 'A' (1000001)</button>
            </div>
            <div class="sim-controls-bar" style="margin-top:6px;">
              <span>7-bit:</span>
              ${pData.map((v, i) => `<button type="button" class="slot-bit-btn${v ? " is-one" : ""}" data-par-idx="${i}">${v}</button>`).join("")}
            </div>
            <div>นับเลข 1 = ${ones} ตัว → บิตพาริตี้ <strong>P = ${parityBit}</strong> → เฟรม 8 บิต: <code>${parityBit}${pData.join("")}</code> (รวม 1 = ${totalOnes} ตัว = คี่)</div>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-ctrl-a]").forEach((btn) => {
      btn.addEventListener("click", () => {
        simState.ctrlBits[Number(btn.dataset.ctrlA)] ^= 1;
        renderParityCtrlSim(container);
      });
    });
    container.querySelector("[data-ctrl-x]")?.addEventListener("click", () => {
      simState.ctrlX ^= 1;
      renderParityCtrlSim(container);
    });
    container.querySelectorAll("[data-par-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        simState.parityBits[Number(btn.dataset.parIdx)] ^= 1;
        renderParityCtrlSim(container);
      });
    });
    container.querySelector("#btnAsciiA")?.addEventListener("click", () => {
      simState.parityBits = [1, 0, 0, 0, 0, 0, 1];
      renderParityCtrlSim(container);
    });
  }

  function hydrateSimulators(root) {
    if (!state.showSims) {
      root.querySelectorAll(".sim-block").forEach((el) => (el.style.display = "none"));
      return;
    }
    root.querySelectorAll("[data-sim]").forEach((el) => {
      const type = el.getAttribute("data-sim");
      if (type === "gate-explorer") renderGateExplorerSim(el);
      else if (type === "timing-sim") renderTimingSim(el);
      else if (type === "minterm-builder") renderMintermBuilderSim(el);
      else if (type === "parity-ctrl") renderParityCtrlSim(el);
    });
  }

  // ---------- Render Examples & Problems ----------
  function renderExampleCard(ex) {
    const isExpanded = state.showSolutions || openInlineExamples.has(ex.id);
    const svgsHtml = (ex.svgKeys || [])
      .map((k) => `<div class="svg-figure"><div class="svg-inline" data-svg="${k}"></div></div>`)
      .join("");

    const solHtml = isExpanded
      ? `<div class="solution-box"><span class="sol-tag">วิธีทำและคำตอบ</span><div>${ex.solution}</div></div>`
      : buildAnswerLines(ex.lines || 2);

    return `
      <div class="example-card" id="${ex.id}">
        <div class="example-head">
          <div class="example-title-wrap">
            <span class="example-badge">${escapeHtml(ex.badge)}</span>
            <strong>${ex.title}</strong>
          </div>
          ${state.showSolutions ? "" : `<button type="button" class="btn-inline-toggle no-print" data-toggle-ex="${ex.id}">${isExpanded ? "ซ่อนวิธีทำ" : "ดูวิธีทำ"}</button>`}
        </div>
        <div class="example-prompt">${ex.prompt}</div>
        ${svgsHtml}
        ${solHtml}
      </div>
    `;
  }

  function renderProblemCard(p) {
    const isExpanded = state.showSolutions || openInlineProblems.has(p.id);
    const badgeHtml = p.badge ? `<span class="problem-badge">${escapeHtml(p.badge)}</span>` : "";
    const svgsHtml = (p.svgKeys || [])
      .map((k) => `<div class="svg-figure"><div class="svg-inline" data-svg="${k}"></div></div>`)
      .join("");
    const toggleBtn = state.showSolutions
      ? ""
      : `<button type="button" class="btn-inline-toggle no-print" data-toggle-prob="${p.id}">${isExpanded ? "ซ่อนเฉลย" : "ดูเฉลย"}</button>`;

    if (p.type === "sub-calc") {
      const subsHtml = p.subItems
        .map((sub) => {
          const solBlock = isExpanded
            ? `<div class="solution-box"><span class="sol-tag">เฉลย</span><div>${sub.solution}</div></div>`
            : buildAnswerLines(sub.lines || 2);
          return `<div class="sub-calc-item"><div>${sub.label}</div>${solBlock}</div>`;
        })
        .join("");

      return `
        <div class="problem-card" id="${p.id}">
          <div class="example-head">
            <div class="problem-prompt"><span class="problem-num">${p.num}.</span><div>${badgeHtml}${p.prompt}</div></div>
            ${toggleBtn}
          </div>
          ${svgsHtml}
          <div class="sub-calc-list">${subsHtml}</div>
        </div>
      `;
    }

    if (p.type === "mcq") {
      const choicesHtml = p.choices.map((c) => `<div>${c}</div>`).join("");
      const solBlock = isExpanded
        ? `<div class="solution-box"><span class="sol-tag">เฉลยและวิธีทำ</span><div>${p.solution}</div></div>`
        : buildAnswerLines(p.lines || 2);
      return `
        <div class="problem-card" id="${p.id}">
          <div class="example-head">
            <div class="problem-prompt"><span class="problem-num">${p.num}.</span><div>${badgeHtml}${p.prompt}</div></div>
            ${toggleBtn}
          </div>
          <div class="mcq-grid">${choicesHtml}</div>
          ${solBlock}
        </div>
      `;
    }

    const solBlock = isExpanded
      ? `<div class="solution-box"><span class="sol-tag">เฉลยและวิธีทำ</span><div>${p.solution}</div></div>`
      : buildAnswerLines(p.lines || 3);

    return `
      <div class="problem-card" id="${p.id}">
        <div class="example-head">
          <div class="problem-prompt"><span class="problem-num">${p.num}.</span><div>${badgeHtml}${p.prompt}</div></div>
          ${toggleBtn}
        </div>
        ${svgsHtml}
        ${solBlock}
      </div>
    `;
  }

  // ---------- Main Worksheet Render ----------
  function renderWorksheet() {
    const root = document.getElementById("worksheetRoot");
    if (!root) return;

    const visibleTopics = getVisibleTopics();
    const activeSetObj = CHAPTER.sets[state.activeSet] || CHAPTER.sets.original;
    const winOpt = getWindowOpt(state.activeTopicWindow);

    const headerTag = state.activeTopicWindow === "all"
      ? "รวมทั้งบทที่ 3"
      : `หน้าต่างหัวข้อ: ${winOpt.code}`;

    const studentBarHtml = state.showStudentBar
      ? `<div class="student-bar">
          <div class="student-field"><span>ชื่อ–สกุล</span><span class="fill-line"></span></div>
          <div class="student-field"><span>รหัสนักศึกษา</span><span class="fill-line"></span></div>
          <div class="student-field"><span>กลุ่ม/ตอน</span><span class="fill-line"></span></div>
        </div>`
      : "";

    let sectionsHtml = "";
    let totalExamples = 0;
    let totalProblems = 0;

    if (visibleTopics.length === 0) {
      sectionsHtml = `<div class="note-block" style="margin-top:24px;text-align:center;">กรุณาเลือกอย่างน้อย 1 หัวข้อจากแผงควบคุมด้านซ้าย</div>`;
    } else {
      sectionsHtml = visibleTopics
        .map((topic, idx) => {
          const pbClass = state.pageBreakTopics && idx > 0 ? " page-break-before" : "";
          const notesPart = state.showNotes ? `<div class="notes-card">${topic.notesHtml || ""}</div>` : "";
          const examples = topic.examples || [];
          totalExamples += examples.length;
          const examplesPart =
            state.showExamples && examples.length > 0
              ? `<div class="section-block-title">ตัวอย่างประกอบบทเรียน (${topic.code})</div>${examples.map(renderExampleCard).join("")}`
              : "";

          const probs = (activeSetObj.sections && activeSetObj.sections[topic.id]) || [];
          totalProblems += probs.length;
          const probsPart =
            state.showProblems && probs.length > 0
              ? `<div class="section-block-title">${topic.isExerciseSection ? "โจทย์แบบฝึกหัดท้ายบทที่ 3" : `แบบฝึกหัดประจำหัวข้อ ${topic.code}`} (${activeSetObj.label})</div>${probs.map(renderProblemCard).join("")}`
              : "";

          return `
            <section id="sec-${topic.id}" class="topic-section${pbClass}" data-topic-id="${topic.id}">
              <div class="topic-banner">
                <h2>${topic.title}</h2>
                <span class="topic-subtitle">${topic.subtitle}</span>
              </div>
              ${notesPart}
              ${examplesPart}
              ${probsPart}
            </section>
          `;
        })
        .join("");
    }

    root.innerHTML = `
      <header class="doc-header">
        <div class="doc-header-top">
          <div>
            <h1 class="doc-title">${escapeHtml(state.docTitle)}</h1>
            <p class="doc-org">${escapeHtml(state.docOrg)}</p>
            <p class="doc-sub">${escapeHtml(state.docSub)}</p>
          </div>
          <span class="doc-tag">${escapeHtml(headerTag)}</span>
        </div>
        ${studentBarHtml}
      </header>
      ${sectionsHtml}
    `;

    // Update topbar stats
    const statsEl = document.getElementById("docStats");
    if (statsEl) {
      statsEl.textContent = `${visibleTopics.length} หัวข้อ • ${totalExamples} ตัวอย่าง • ${totalProblems} ข้อโจทย์`;
    }

    // Bind inline toggle buttons
    root.querySelectorAll("[data-toggle-ex]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleEx;
        if (openInlineExamples.has(id)) openInlineExamples.delete(id);
        else openInlineExamples.add(id);
        renderWorksheet();
      });
    });
    root.querySelectorAll("[data-toggle-prob]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleProb;
        if (openInlineProblems.has(id)) openInlineProblems.delete(id);
        else openInlineProblems.add(id);
        renderWorksheet();
      });
    });

    hydrateSvgs(root);
    hydrateSimulators(root);
    renderKaTeX(root);
    setupScrollSpy();
  }

  // ---------- Navigation Builders (Sidebar, Topbar, Checklist) ----------
  function buildTopicNavs() {
    const sideList = document.getElementById("sidebarTopicList");
    const topSwitcher = document.getElementById("topTopicSwitcher");
    const qjTabs = document.getElementById("qjTopicTabs");

    if (sideList) {
      sideList.innerHTML = WINDOW_OPTIONS.map((w) => `
        <div class="sidebar-topic-row${w.id === state.activeTopicWindow ? " active" : ""}" data-win-id="${w.id}">
          <button type="button" class="sidebar-topic-btn" data-select-win="${w.id}">
            <span class="tp-code">${escapeHtml(w.code)}</span>
            <span class="tp-name">${escapeHtml(w.short)}</span>
          </button>
          <a class="sidebar-popout-btn" href="?topic=${w.id}" target="_blank" rel="noopener" title="เปิด ${w.full} ในหน้าต่างใหม่">↗</a>
        </div>
      `).join("");

      sideList.querySelectorAll("[data-select-win]").forEach((btn) => {
        btn.addEventListener("click", () => switchTopicWindow(btn.dataset.selectWin));
      });
    }

    if (topSwitcher) {
      topSwitcher.innerHTML = WINDOW_OPTIONS.map((w) => `
        <div class="topic-pill-group${w.id === state.activeTopicWindow ? " active" : ""}" data-win-id="${w.id}">
          <button type="button" class="topic-tab" data-select-win="${w.id}">${escapeHtml(w.code === "ทั้งหมด" ? "รวมทั้งบท" : w.code + " " + w.short)}</button>
          <a class="popout-link" href="?topic=${w.id}" target="_blank" rel="noopener" title="เปิด ${w.full} ในหน้าต่างใหม่">↗</a>
        </div>
      `).join("");

      topSwitcher.querySelectorAll("[data-select-win]").forEach((btn) => {
        btn.addEventListener("click", () => switchTopicWindow(btn.dataset.selectWin));
      });
    }

    if (qjTabs) {
      qjTabs.innerHTML = WINDOW_OPTIONS.map((w) => `
        <button type="button" class="qj-tp-tab${w.id === quickJumpFilterTopic ? " active" : ""}" data-qj-win="${w.id}">${escapeHtml(w.code)}</button>
      `).join("");

      qjTabs.querySelectorAll("[data-qj-win]").forEach((btn) => {
        btn.addEventListener("click", () => {
          quickJumpFilterTopic = btn.dataset.qjWin;
          syncQuickJumpTabs();
          renderQuickJumpList();
        });
      });
    }
  }

  function buildTopicChecklist() {
    const list = document.getElementById("topicChecklist");
    const panel = document.getElementById("checklistPanel");
    if (!list) return;
    if (panel) panel.style.display = state.activeTopicWindow === "all" ? "flex" : "none";

    list.innerHTML = CHAPTER.topics
      .map((t) => {
        const chk = state.selectedTopics.includes(t.id) ? "checked" : "";
        return `
          <label class="topic-check">
            <input type="checkbox" value="${t.id}" ${chk} />
            <span>${escapeHtml(t.shortTitle)}</span>
          </label>
        `;
      })
      .join("");

    list.querySelectorAll("input[type='checkbox']").forEach((inp) => {
      inp.addEventListener("change", () => {
        state.selectedTopics = Array.from(list.querySelectorAll("input:checked")).map((c) => c.value);
        renderWorksheet();
      });
    });
  }

  function syncControlsUI() {
    document.body.setAttribute("data-topic", state.activeTopicWindow);
    document.querySelectorAll("[data-win-id]").forEach((el) => {
      el.classList.toggle("active", el.dataset.winId === state.activeTopicWindow);
    });

    const opt = getWindowOpt(state.activeTopicWindow);
    const brandSub = document.getElementById("brandSub");
    if (brandSub) brandSub.textContent = `บทที่ 3 • ${opt.full}`;

    const setObj = CHAPTER.sets[state.activeSet];
    const setHint = document.getElementById("setHintText");
    if (setHint && setObj) setHint.textContent = setObj.hint;

    document.querySelectorAll("#setSwitcher .seg-btn").forEach((btn) => {
      const isAct = btn.dataset.set === state.activeSet;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });

    const mapCheck = {
      optShowNotes: "showNotes",
      optShowSims: "showSims",
      optShowExamples: "showExamples",
      optShowProblems: "showProblems",
      optShowLines: "showLines",
      optShowSolutions: "showSolutions",
      optPageBreak: "pageBreakTopics",
      optStudentBar: "showStudentBar"
    };
    Object.entries(mapCheck).forEach(([elId, key]) => {
      const el = document.getElementById(elId);
      if (el) el.checked = Boolean(state[key]);
    });

    // Preset highlight
    let currentPreset = "";
    if (state.showNotes && state.showProblems && !state.showSolutions && state.showLines) currentPreset = "student";
    else if (state.showNotes && state.showProblems && state.showSolutions) currentPreset = "teacher";
    else if (state.showNotes && !state.showProblems) currentPreset = "notes";

    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.preset === currentPreset);
    });

    const modeBadge = document.getElementById("activeModeBadge");
    if (modeBadge) {
      modeBadge.textContent = state.showSolutions ? "ชุดเฉลยครู" : state.showProblems ? "ชุดนักเรียน" : "สรุปเนื้อหา";
    }
    const quickSolText = document.getElementById("quickSolText");
    if (quickSolText) quickSolText.textContent = state.showSolutions ? "ซ่อนเฉลย" : "เปิดดูเฉลย";

    const popoutLink = document.getElementById("quickJumpPopoutLink");
    if (popoutLink) popoutLink.href = `?topic=${state.activeTopicWindow}`;
  }

  function switchTopicWindow(winId, { pushHistory = true, scrollToTop = true } = {}) {
    if (!WINDOW_OPTIONS.some((w) => w.id === winId)) return;
    state.activeTopicWindow = winId;
    quickJumpFilterTopic = winId;
    if (winId !== "all") {
      const t = getTopicById(winId);
      state.docSub = t ? `บทที่ 3 — ${t.title}` : state.docSub;
    } else {
      state.docSub = "บทที่ 3: พีชคณิตบูลีนและลอจิกเกท (Boolean Algebra & Logic Gates)";
    }
    const inpSub = document.getElementById("inputDocSub");
    if (inpSub) inpSub.value = state.docSub;

    syncUrlQuery(pushHistory);
    syncControlsUI();
    syncQuickJumpTabs();
    buildTopicChecklist();
    renderWorksheet();

    if (scrollToTop) window.scrollTo({ top: 0, behavior: "smooth" });
    const opt = getWindowOpt(winId);
    showToast(`สลับหน้าต่างเป็น: ${opt.full}`);
  }

  function applyPreset(preset, { skipRender = false } = {}) {
    if (preset === "student") {
      state.showNotes = true;
      state.showSims = true;
      state.showExamples = true;
      state.showProblems = true;
      state.showLines = true;
      state.showSolutions = false;
      state.showStudentBar = true;
    } else if (preset === "teacher") {
      state.showNotes = true;
      state.showSims = true;
      state.showExamples = true;
      state.showProblems = true;
      state.showLines = false;
      state.showSolutions = true;
      state.showStudentBar = false;
    } else if (preset === "notes") {
      state.showNotes = true;
      state.showSims = true;
      state.showExamples = true;
      state.showProblems = false;
      state.showLines = false;
      state.showSolutions = false;
      state.showStudentBar = false;
    }
    if (!skipRender) {
      syncControlsUI();
      renderWorksheet();
    }
  }

  // ---------- Quick-Jump Pop-up & Scrollspy ----------
  function syncQuickJumpTabs() {
    document.querySelectorAll("#qjTopicTabs .qj-tp-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.qjWin === quickJumpFilterTopic);
    });
  }

  function buildQuickJumpItems() {
    const activeSetObj = CHAPTER.sets[state.activeSet] || CHAPTER.sets.original;
    const topicsToIndex =
      quickJumpFilterTopic === "all"
        ? CHAPTER.topics
        : CHAPTER.topics.filter((t) => t.id === quickJumpFilterTopic);

    const items = [];
    topicsToIndex.forEach((topic) => {
      items.push({
        topicId: topic.id,
        anchorId: `sec-${topic.id}`,
        code: topic.code,
        title: topic.shortTitle,
        sub: topic.subtitle,
        group: topic.shortTitle,
        keywords: `${topic.code} ${topic.title} ${topic.subtitle}`
      });

      (topic.subtopics || []).forEach((st) => {
        items.push({
          topicId: topic.id,
          anchorId: st.id,
          code: st.code,
          title: st.title,
          sub: `หัวข้อย่อย • ${topic.shortTitle}`,
          group: topic.shortTitle,
          keywords: `${st.code} ${st.title} ${st.keywords || ""}`
        });
      });

      (topic.examples || []).forEach((ex) => {
        items.push({
          topicId: topic.id,
          anchorId: ex.id,
          code: ex.badge.replace("ตัวอย่างที่ ", "ตย.").replace("ตัวอย่างเสริม ", "เสริม"),
          title: ex.title,
          sub: ex.badge,
          group: topic.shortTitle,
          keywords: `${ex.badge} ${ex.title} ${ex.id}`
        });
      });

      const probs = (activeSetObj.sections && activeSetObj.sections[topic.id]) || [];
      probs.forEach((p) => {
        items.push({
          topicId: topic.id,
          anchorId: p.id,
          code: `ข้อ ${p.num}`,
          title: p.badge || `แบบฝึกหัดข้อ ${p.num}`,
          sub: topic.isExerciseSection ? "แบบฝึกหัดท้ายบทที่ 3" : `โจทย์หัวข้อ ${topic.code}`,
          group: topic.shortTitle,
          keywords: `${p.num} ${p.badge || ""} ${p.id}`
        });
      });
    });

    return items;
  }

  function renderQuickJumpList() {
    const listEl = document.getElementById("quickJumpList");
    const searchEl = document.getElementById("quickJumpSearch");
    if (!listEl) return;

    const query = (searchEl ? searchEl.value : "").trim().toLowerCase();
    const items = buildQuickJumpItems().filter((it) => {
      if (!query) return true;
      return `${it.code} ${it.title} ${it.sub} ${it.keywords}`.toLowerCase().includes(query);
    });

    if (items.length === 0) {
      listEl.innerHTML = `<div class="qj-empty">ไม่พบหัวข้อหรือโจทย์ที่ตรงกับ "${escapeHtml(query)}"</div>`;
      return;
    }

    let lastGroup = "";
    listEl.innerHTML = items
      .map((it) => {
        const groupHeader =
          it.group !== lastGroup ? `<div class="qj-group-label">${escapeHtml(it.group)}</div>` : "";
        lastGroup = it.group;
        const isCurrent = it.anchorId === `sec-${activeScrollSectionId}`;
        return `
          ${groupHeader}
          <button type="button" class="qj-item${isCurrent ? " active" : ""}" data-qj-topic="${it.topicId}" data-qj-anchor="${it.anchorId}" role="listitem">
            <span class="qj-item-code">${escapeHtml(it.code)}</span>
            <span class="qj-item-body">
              <div class="qj-item-title">${escapeHtml(it.title)}</div>
              <div class="qj-item-sub">${escapeHtml(it.sub)}</div>
            </span>
          </button>
        `;
      })
      .join("");

    listEl.querySelectorAll(".qj-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        jumpToAnchor(btn.dataset.qjTopic, btn.dataset.qjAnchor, { closePopup: true });
      });
    });
  }

  function jumpToAnchor(topicId, anchorId, { closePopup = true } = {}) {
    let switched = false;
    // If currently looking at a different single topic window, switch to the target topic window
    if (state.activeTopicWindow !== "all" && state.activeTopicWindow !== topicId) {
      switchTopicWindow(topicId, { pushHistory: true, scrollToTop: false });
      switched = true;
    } else if (state.activeTopicWindow === "all" && !state.selectedTopics.includes(topicId)) {
      state.selectedTopics.push(topicId);
      buildTopicChecklist();
      renderWorksheet();
      switched = true;
    }

    // Ensure the section containing target is visible if user turned off notes/examples/problems
    if (anchorId.startsWith("ex") && anchorId !== "sec-ex3" && !anchorId.startsWith("ex3-q")) {
      if (!state.showExamples) { state.showExamples = true; switched = true; }
    } else if (anchorId.includes("-q") || anchorId.startsWith("orig-") || anchorId.startsWith("prac-")) {
      if (!state.showProblems) { state.showProblems = true; switched = true; }
    } else if (!state.showNotes && !anchorId.startsWith("sec-")) {
      state.showNotes = true;
      switched = true;
    }
    if (switched) {
      syncControlsUI();
      renderWorksheet();
    }

    setTimeout(() => {
      const target = document.getElementById(anchorId) || document.getElementById(`sec-${topicId}`);
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
        setActiveScrollSection(topicId);

        document.querySelectorAll(".jump-highlight").forEach((el) => el.classList.remove("jump-highlight"));
        void target.offsetWidth;
        target.classList.add("jump-highlight");
        clearTimeout(jumpHighlightTimer);
        jumpHighlightTimer = setTimeout(() => target.classList.remove("jump-highlight"), 1600);
      }
    }, 30);

    if (closePopup && quickJumpOpen) closeQuickJump();
  }

  function setActiveScrollSection(topicId) {
    activeScrollSectionId = topicId;
    const t = getTopicById(topicId);
    const badge = document.getElementById("quickJumpCurrentCode");
    if (badge && t) badge.textContent = t.code;
  }

  function setupScrollSpy() {
    if (scrollSpyObserver) scrollSpyObserver.disconnect();
    const sections = document.querySelectorAll("#worksheetRoot .topic-section");
    if (!sections.length) return;
    setActiveScrollSection(sections[0].dataset.topicId);

    if ("IntersectionObserver" in window) {
      scrollSpyObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          if (visible.length > 0) {
            setActiveScrollSection(visible[0].target.dataset.topicId);
          }
        },
        { rootMargin: "-80px 0px -65% 0px", threshold: 0.01 }
      );
      sections.forEach((sec) => scrollSpyObserver.observe(sec));
    }
  }

  function openQuickJump() {
    const popup = document.getElementById("quickJumpPopup");
    const fab = document.getElementById("btnQuickJumpFab");
    const topBtn = document.getElementById("btnTopQuickJump");
    const searchEl = document.getElementById("quickJumpSearch");
    if (!popup || !fab) return;

    quickJumpOpen = true;
    syncQuickJumpTabs();
    renderQuickJumpList();
    popup.classList.add("open");
    popup.setAttribute("aria-hidden", "false");
    fab.classList.add("open");
    fab.setAttribute("aria-expanded", "true");
    if (topBtn) { topBtn.classList.add("active"); topBtn.setAttribute("aria-expanded", "true"); }
    if (searchEl) setTimeout(() => searchEl.focus(), 40);
  }

  function closeQuickJump() {
    const popup = document.getElementById("quickJumpPopup");
    const fab = document.getElementById("btnQuickJumpFab");
    const topBtn = document.getElementById("btnTopQuickJump");
    if (!popup || !fab) return;
    quickJumpOpen = false;
    popup.classList.remove("open");
    popup.setAttribute("aria-hidden", "true");
    fab.classList.remove("open");
    fab.setAttribute("aria-expanded", "false");
    if (topBtn) { topBtn.classList.remove("active"); topBtn.setAttribute("aria-expanded", "false"); }
  }

  function toggleQuickJump() {
    if (quickJumpOpen) closeQuickJump();
    else openQuickJump();
  }

  // ---------- Toast & A4 PDF Export ----------
  function showToast(msg, type = "") {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.className = `toast no-print show ${type}`;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  function exportCurrentPdf() {
    if (getVisibleTopics().length === 0) {
      showToast("กรุณาเลือกอย่างน้อย 1 หัวข้อก่อน Export PDF", "error");
      return;
    }
    const prevTitle = document.title;
    const opt = getWindowOpt(state.activeTopicWindow);
    const modeTag = state.showSolutions ? "เฉลยครู" : state.showProblems ? "ชุดนักเรียน" : "สรุปเนื้อหา";
    document.title = `Digital_บทที่3_${opt.code}_${modeTag}`;

    const restore = () => {
      document.title = prevTitle;
      window.removeEventListener("afterprint", restore);
    };
    window.addEventListener("afterprint", restore);
    window.print();
    setTimeout(restore, 1500);
  }

  function exportFullChapterPdf() {
    const prevWin = state.activeTopicWindow;
    const prevSelected = [...state.selectedTopics];
    const prevSub = state.docSub;
    const prevTitle = document.title;
    const prevScroll = window.scrollY;
    const modeTag = state.showSolutions ? "เฉลยครู" : state.showProblems ? "ชุดนักเรียน" : "สรุปเนื้อหา";

    state.activeTopicWindow = "all";
    state.selectedTopics = CHAPTER.topics.map((t) => t.id);
    state.docSub = "บทที่ 3: พีชคณิตบูลีนและลอจิกเกท (ฉบับเต็มทุกหัวข้อ)";
    document.title = `Digital_บทที่3_ฉบับเต็ม_${modeTag}`;
    renderWorksheet();

    let restored = false;
    const restore = () => {
      if (restored) return;
      restored = true;
      window.removeEventListener("afterprint", restore);
      state.activeTopicWindow = prevWin;
      state.selectedTopics = prevSelected;
      state.docSub = prevSub;
      document.title = prevTitle;
      syncControlsUI();
      buildTopicChecklist();
      renderWorksheet();
      window.scrollTo(0, prevScroll);
    };

    window.addEventListener("afterprint", restore);
    setTimeout(() => {
      window.print();
      setTimeout(restore, 1800);
    }, 120);
  }

  // ---------- Events ----------
  function bindEvents() {
    window.addEventListener("popstate", () => {
      const params = new URLSearchParams(window.location.search);
      const t = params.get("topic") || "all";
      if (WINDOW_OPTIONS.some((w) => w.id === t)) {
        switchTopicWindow(t, { pushHistory: false, scrollToTop: false });
      }
    });

    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyPreset(btn.dataset.preset));
    });

    document.querySelectorAll("#setSwitcher .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeSet = btn.dataset.set;
        syncUrlQuery(false);
        syncControlsUI();
        renderWorksheet();
      });
    });

    const toggleBindings = [
      ["optShowNotes", "showNotes"],
      ["optShowSims", "showSims"],
      ["optShowExamples", "showExamples"],
      ["optShowProblems", "showProblems"],
      ["optShowLines", "showLines"],
      ["optShowSolutions", "showSolutions"],
      ["optPageBreak", "pageBreakTopics"],
      ["optStudentBar", "showStudentBar"]
    ];
    toggleBindings.forEach(([elId, key]) => {
      const el = document.getElementById(elId);
      if (!el) return;
      el.addEventListener("change", () => {
        state[key] = el.checked;
        syncControlsUI();
        renderWorksheet();
      });
    });

    document.getElementById("btnSelectAll")?.addEventListener("click", () => {
      state.selectedTopics = CHAPTER.topics.map((t) => t.id);
      buildTopicChecklist();
      renderWorksheet();
    });
    document.getElementById("btnSelectNone")?.addEventListener("click", () => {
      state.selectedTopics = [];
      buildTopicChecklist();
      renderWorksheet();
    });

    [
      ["inputDocTitle", "docTitle"],
      ["inputDocOrg", "docOrg"],
      ["inputDocSub", "docSub"]
    ].forEach(([elId, key]) => {
      document.getElementById(elId)?.addEventListener("input", (e) => {
        state[key] = e.target.value;
        renderWorksheet();
      });
    });

    document.getElementById("btnQuickToggleSol")?.addEventListener("click", () => {
      state.showSolutions = !state.showSolutions;
      syncControlsUI();
      renderWorksheet();
    });

    document.getElementById("btnExportPdf")?.addEventListener("click", exportCurrentPdf);
    document.getElementById("btnTopExport")?.addEventListener("click", exportCurrentPdf);
    document.getElementById("btnExportFullPdf")?.addEventListener("click", exportFullChapterPdf);

    document.getElementById("btnQuickJumpFab")?.addEventListener("click", toggleQuickJump);
    document.getElementById("btnTopQuickJump")?.addEventListener("click", toggleQuickJump);
    document.getElementById("btnCloseQuickJump")?.addEventListener("click", closeQuickJump);
    document.getElementById("quickJumpSearch")?.addEventListener("input", renderQuickJumpList);
    document.getElementById("btnScrollTop")?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      closeQuickJump();
    });

    document.addEventListener("click", (e) => {
      if (!quickJumpOpen) return;
      const widget = document.getElementById("quickJumpWidget");
      const topBtn = document.getElementById("btnTopQuickJump");
      if (widget && !widget.contains(e.target) && (!topBtn || !topBtn.contains(e.target))) {
        closeQuickJump();
      }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggleQuickJump();
      } else if (e.key === "Escape" && quickJumpOpen) {
        closeQuickJump();
      }
    });
  }

  function init() {
    const initialSub = loadStateFromQuery();
    if (state.activeTopicWindow !== "all") {
      const t = getTopicById(state.activeTopicWindow);
      if (t) state.docSub = `บทที่ 3 — ${t.title}`;
      const inpSub = document.getElementById("inputDocSub");
      if (inpSub) inpSub.value = state.docSub;
    }
    buildTopicNavs();
    buildTopicChecklist();
    syncControlsUI();
    bindEvents();
    renderWorksheet();

    if (initialSub) {
      setTimeout(() => jumpToAnchor(state.activeTopicWindow, initialSub, { closePopup: false }), 120);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

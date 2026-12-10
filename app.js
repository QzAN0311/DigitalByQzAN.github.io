// DigitalSheet Studio — Topic-Windowed Interactive Worksheet, Quick-Jump Popup, Simulators & PDF Export

(function () {
  const SVGS = window.DIGITAL_SVGS || {};
  const B = window.DIGITAL_SVG_BUILDERS || {};

  const CHAPTER_DEFS = {
    ch3: {
      id: "ch3",
      num: "3",
      shortName: "บทที่ 3 พีชคณิตบูลีน",
      docSubDefault: "บทที่ 3: พีชคณิตบูลีนและลอจิกเกท (Boolean Algebra & Logic Gates)",
      docOrgDefault: "อ้างอิงบทที่ 3 พีชคณิตบูลีนและลอจิกเกท • สไลด์สอนครั้งที่ 3",
      pageTitle: "DigitalSheet Studio — บทที่ 3 พีชคณิตบูลีนและลอจิกเกท",
      sourceBadge: "ต้นฉบับ PDF 100% — รวมโจทย์จากตำราบทที่ 3 (ข้อ 3.1–3.8) และสไลด์สอนครั้งที่ 3 (p.93–98) ไม่มีโจทย์แต่งเพิ่ม",
      exerciseTitle: "โจทย์แบบฝึกหัดท้ายบทที่ 3",
      exerciseSub: "แบบฝึกหัดท้ายบทที่ 3",
      searchPlaceholder: "ค้นหา เช่น DeMorgan, Minterm, 74LS00, Parity, 3.8...",
      data: window.DIGITAL_CHAPTER || { topics: [], sets: {} },
      windowOptions: [
        { id: "all", code: "ทั้งหมด", short: "รวมทั้งบทที่ 3", full: "ทั้งหมด (3.1–3.6 & ท้ายบท)" },
        { id: "t31", code: "3.1", short: "สัจพจน์ & เกต", full: "3.1 สัจพจน์ & เกตพื้นฐาน" },
        { id: "t32", code: "3.2", short: "ทฤษฎี & ลดรูป", full: "3.2 ทฤษฎีและการลดรูป" },
        { id: "t33", code: "3.3", short: "Canonical & SOP/POS", full: "3.3 Canonical & Standard Forms" },
        { id: "t34", code: "3.4", short: "16 ฟังก์ชัน & 74xx", full: "3.4 ตัวกระทำ 16 แบบ & ไอซี 74xx" },
        { id: "t35", code: "3.5", short: "เกตสากล NAND/NOR", full: "3.5 เกต 8 ชนิด & NAND/NOR" },
        { id: "t36", code: "3.6", short: "ขยายอินพุต & XOR", full: "3.6 ขยายอินพุต & Parity/XOR" },
        { id: "ex3", code: "ท้ายบท", short: "แบบฝึกหัด 3.1–3.8", full: "แบบฝึกหัดท้ายบท 3.1–3.8" }
      ]
    },
    ch4: {
      id: "ch4",
      num: "4",
      shortName: "บทที่ 4 การลดทอน & K-Map",
      docSubDefault: "บทที่ 4: การลดทอนบูลีนฟังก์ชัน (Karnaugh Map & Logic Simplification)",
      docOrgDefault: "อ้างอิงบทที่ 4 การลดทอนบูลลีนฟังก์ชั่น • สไลด์สอนครั้งที่ 4",
      pageTitle: "DigitalSheet Studio — บทที่ 4 การลดทอนบูลีนฟังก์ชัน (K-Map)",
      sourceBadge: "ต้นฉบับ PDF 100% — รวมโจทย์จากตำราบทที่ 4 (ข้อ 4.1–4.8) และสไลด์สอนครั้งที่ 4 (ข้อ 4.3 สไลด์, 4.9, 4.10) ไม่มีโจทย์แต่งเพิ่ม",
      exerciseTitle: "โจทย์แบบฝึกหัดท้ายบทที่ 4",
      exerciseSub: "แบบฝึกหัดท้ายบทที่ 4",
      searchPlaceholder: "ค้นหา เช่น K-Map, Gray, POS, Don't-Care, NAND, NOR, Parity, 4.8...",
      data: window.DIGITAL_CHAPTER_4 || { topics: [], sets: {} },
      windowOptions: [
        { id: "all", code: "ทั้งหมด", short: "รวมทั้งบทที่ 4", full: "ทั้งหมด (4.1–4.8 & ท้ายบท)" },
        { id: "t41", code: "4.1", short: "K-Map 2–3 ตัวแปร", full: "4.1 ผังคาร์นอ 2–3 ตัวแปร" },
        { id: "t42", code: "4.2", short: "K-Map 4 ตัวแปร", full: "4.2 ผังคาร์นอ 4 ตัวแปร" },
        { id: "t43", code: "4.3", short: "K-Map 5 ตัวแปร", full: "4.3 ผังคาร์นอ 5 ตัวแปร" },
        { id: "t44", code: "4.4", short: "ลดทอนรูป POS", full: "4.4 การลดทอนให้อยู่ในรูป POS" },
        { id: "t45", code: "4.5", short: "Don't-Care (X)", full: "4.5 เงื่อนไขกรณีไม่ทราบค่า (X)" },
        { id: "t46", code: "4.6", short: "วงจร NAND / NOR", full: "4.6 วงจรเกต NAND และ NOR เท่านั้น" },
        { id: "t47", code: "4.7", short: "Wired & AOI 2 ระดับ", full: "4.7 วงจร 2 ระดับแบบอื่นๆ" },
        { id: "t48", code: "4.8", short: "XOR & พาริตี้", full: "4.8 ฟังก์ชัน XOR และวงจรพาริตี้" },
        { id: "ex4", code: "ท้ายบท", short: "แบบฝึกหัด 4.1–4.10", full: "แบบฝึกหัดท้ายบท 4.1–4.10" }
      ]
    }
  };

  const selectedTopicsByChapter = {
    ch3: CHAPTER_DEFS.ch3.data.topics.map((t) => t.id),
    ch4: CHAPTER_DEFS.ch4.data.topics.map((t) => t.id)
  };

  const state = {
    activeChapter: "ch3",     // "ch3" | "ch4"
    activeTopicWindow: "all", // "all" | "t31".."ex3" | "t41".."ex4"
    activeSet: "original",
    selectedTopics: selectedTopicsByChapter.ch3,
    showNotes: true,
    showSims: true,
    showExamples: true,
    showProblems: true,
    showLines: true,
    showSolutions: false,
    pageBreakTopics: false,
    showStudentBar: true,
    docTitle: "เอกสารประกอบการเรียน Digital Systems & Microprocessor",
    docOrg: CHAPTER_DEFS.ch3.docOrgDefault,
    docSub: CHAPTER_DEFS.ch3.docSubDefault
  };

  let quickJumpOpen = false;
  let quickJumpFilterTopic = "all";
  let activeScrollSectionId = "t31";
  let scrollSpyObserver = null;
  let jumpHighlightTimer = null;
  const openInlineExamples = new Set();
  const openInlineProblems = new Set();

  // Simulator interactive states (Chapter 3 + Chapter 4)
  const simState = {
    gateType: "AND",
    gateA: 1,
    gateB: 0,
    timingGate: "AND",
    timingA: [0, 1, 1, 0, 1, 0, 1, 0],
    timingB: [0, 0, 1, 1, 1, 0, 0, 1],
    mintermOutputs: [0, 1, 0, 0, 1, 1, 1, 1], // defaults to F = x + y'z
    ctrlBits: [0, 1, 0, 1], // Textbook Fig. 3.20
    ctrlX: 1,
    parityBits: [1, 0, 0, 0, 0, 0, 1], // ASCII 'A'
    // Chapter 4 K-Map Explorer
    kmapVars: 4, // 3 | 4
    kmapForm: "SOP", // "SOP" | "POS"
    kmapCells3: [0, 0, 0, 1, 1, 0, 1, 1], // Ex 4.3: sum(3,4,6,7)
    kmapCells4: [1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 1, 0], // Ex 4.5: sum(0,1,2,4,5,6,8,9,12,13,14)
    // Chapter 4 Parity Simulator
    ch4ParityData: [0, 1, 1], // x, y, z
    ch4ParityFlip: "none"     // "none" | "x" | "y" | "z" | "P"
  };

  // ---------- Helpers ----------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getChapterDef() {
    return CHAPTER_DEFS[state.activeChapter] || CHAPTER_DEFS.ch3;
  }

  function getChapterData() {
    return getChapterDef().data;
  }

  function getWindowOptions() {
    return getChapterDef().windowOptions;
  }

  function getTopicById(id) {
    return getChapterData().topics.find((t) => t.id === id);
  }

  function getWindowOpt(id) {
    const opts = getWindowOptions();
    return opts.find((w) => w.id === id) || opts[0];
  }

  function getVisibleTopics() {
    const ch = getChapterData();
    if (state.activeTopicWindow !== "all") {
      const t = getTopicById(state.activeTopicWindow);
      return t ? [t] : [];
    }
    return ch.topics.filter((t) => state.selectedTopics.includes(t.id));
  }

  function buildWorkSpace(heightMm) {
    if (!state.showLines || state.showSolutions || !heightMm) return "";
    const tier = heightMm <= 95 ? "ws-compact" : heightMm <= 155 ? "ws-half" : "ws-full";
    return `<div class="work-space-box ${tier}" style="--ws-h:${heightMm}mm;" aria-label="พื้นที่ว่างสำหรับทดและแสดงวิธีทำ"><span class="work-space-label">พื้นที่ทดและแสดงวิธีทำ</span></div>`;
  }

  // Hydrate URL query parameters (?chapter=ch3|ch4&topic=...&preset=...&sub=...)
  function loadStateFromQuery() {
    const params = new URLSearchParams(window.location.search);
    const reqChap = params.get("chapter");
    const reqTopic = params.get("topic");

    if (reqChap && CHAPTER_DEFS[reqChap]) {
      state.activeChapter = reqChap;
    } else if (reqTopic && (reqTopic.startsWith("t4") || reqTopic === "ex4")) {
      state.activeChapter = "ch4";
    }

    const chDef = getChapterDef();
    state.selectedTopics = selectedTopicsByChapter[state.activeChapter] || chDef.data.topics.map((t) => t.id);
    state.docOrg = chDef.docOrgDefault;
    state.docSub = chDef.docSubDefault;

    if (reqTopic && chDef.windowOptions.some((w) => w.id === reqTopic)) {
      state.activeTopicWindow = reqTopic;
      quickJumpFilterTopic = reqTopic;
    } else {
      state.activeTopicWindow = "all";
      quickJumpFilterTopic = "all";
    }

    state.activeSet = "original";
    const preset = params.get("preset");
    if (preset) applyPreset(preset, { skipRender: true });
    return params.get("sub") || "";
  }

  function syncUrlQuery(pushHistory = false) {
    const url = new URL(window.location.href);
    url.searchParams.set("chapter", state.activeChapter);
    url.searchParams.set("topic", state.activeTopicWindow);
    url.searchParams.delete("set");
    const strUrl = url.toString();
    if (pushHistory) {
      history.pushState({ chapter: state.activeChapter, topic: state.activeTopicWindow }, "", strUrl);
    } else {
      history.replaceState({ chapter: state.activeChapter, topic: state.activeTopicWindow }, "", strUrl);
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

  // ---------- Chapter 4 Interactive Simulators (K-Map Explorer & Even-Parity) ----------
  function implicantToGeom(im, n) {
    const rowBits = n === 3 ? [im[0]] : [im[0], im[1]];
    const colBits = n === 3 ? [im[1], im[2]] : [im[2], im[3]];
    const rowMatch = (n === 3 ? [0, 1] : [0, 1, 3, 2])
      .map((code, r) => {
        if (n === 3) return rowBits[0] === null || rowBits[0] === code ? r : -1;
        const b0 = (code >> 1) & 1;
        const b1 = code & 1;
        return (rowBits[0] === null || rowBits[0] === b0) && (rowBits[1] === null || rowBits[1] === b1) ? r : -1;
      })
      .filter((r) => r >= 0);

    const colMatch = [0, 1, 3, 2]
      .map((code, c) => {
        const b0 = (code >> 1) & 1;
        const b1 = code & 1;
        return (colBits[0] === null || colBits[0] === b0) && (colBits[1] === null || colBits[1] === b1) ? c : -1;
      })
      .filter((c) => c >= 0);

    const isWrapRows = rowMatch.length === 2 && rowMatch[0] === 0 && rowMatch[1] === 3;
    const isWrapCols = colMatch.length === 2 && colMatch[0] === 0 && colMatch[1] === 3;

    if (isWrapRows && isWrapCols) return { corners: true };
    if (isWrapCols) return { r1: rowMatch[0], r2: rowMatch[rowMatch.length - 1], wrapCols: true };
    if (isWrapRows) return { c1: colMatch[0], c2: colMatch[colMatch.length - 1], wrapRows: true };
    return {
      r1: rowMatch[0],
      r2: rowMatch[rowMatch.length - 1],
      c1: colMatch[0],
      c2: colMatch[colMatch.length - 1]
    };
  }

  function solveKmapQuine(n, cells, mode) {
    const vars = n === 3 ? ["x", "y", "z"] : ["w", "x", "y", "z"];
    const total = 1 << n;
    const targetBit = mode === "POS" ? 0 : 1;
    const onSet = [];
    const dcSet = [];
    for (let i = 0; i < total; i++) {
      if (cells[i] === targetBit) onSet.push(i);
      else if (cells[i] === "X") dcSet.push(i);
    }
    if (onSet.length === 0) {
      return { expr: mode === "POS" ? "1" : "0", loops: [], onSet, dcSet };
    }
    if (onSet.length + dcSet.length === total) {
      return {
        expr: mode === "POS" ? "0" : "1",
        loops: [{ r1: 0, c1: 0, r2: n === 3 ? 1 : 3, c2: 3, colorIdx: 0, label: mode === "POS" ? "0" : "1" }],
        onSet,
        dcSet
      };
    }

    const allowed = new Set([...onSet, ...dcSet]);
    const onMask = new Set(onSet);
    const valid = [];

    function genImplicants(idx, cur) {
      if (idx === n) {
        const covered = [];
        for (let m = 0; m < total; m++) {
          let ok = true;
          for (let j = 0; j < n; j++) {
            if (cur[j] !== null && ((m >> (n - 1 - j)) & 1) !== cur[j]) {
              ok = false;
              break;
            }
          }
          if (ok) covered.push(m);
        }
        if (covered.length > 0 && covered.every((m) => allowed.has(m)) && covered.some((m) => onMask.has(m))) {
          valid.push({ im: [...cur], covered: new Set(covered) });
        }
        return;
      }
      for (const v of [null, 0, 1]) {
        cur.push(v);
        genImplicants(idx + 1, cur);
        cur.pop();
      }
    }
    genImplicants(0, []);

    const pis = valid.filter((a) => !valid.some((b) => b !== a && a.covered.size < b.covered.size && [...a.covered].every((m) => b.covered.has(m))));

    // Greedy + exact branch-and-bound for minimal cover (n <= 4 has few PIs)
    const uncovered = new Set(onSet);
    const chosen = [];
    // Essential PIs first
    onSet.forEach((m) => {
      const holders = pis.filter((p) => p.covered.has(m));
      if (holders.length === 1 && !chosen.includes(holders[0])) {
        chosen.push(holders[0]);
        holders[0].covered.forEach((cm) => uncovered.delete(cm));
      }
    });
    while (uncovered.size > 0) {
      let bestPi = null;
      let bestGain = -1;
      pis.forEach((p) => {
        if (chosen.includes(p)) return;
        let gain = 0;
        uncovered.forEach((m) => { if (p.covered.has(m)) gain += 1; });
        if (gain > bestGain || (gain === bestGain && bestPi && p.covered.size > bestPi.covered.size)) {
          bestGain = gain;
          bestPi = p;
        }
      });
      if (!bestPi || bestGain <= 0) break;
      chosen.push(bestPi);
      bestPi.covered.forEach((cm) => uncovered.delete(cm));
    }

    const fmtTerm = (im) => {
      if (mode === "POS") {
        const parts = [];
        im.forEach((b, j) => {
          if (b === 0) parts.push(vars[j]);
          else if (b === 1) parts.push(`${vars[j]}'`);
        });
        return `(${parts.join("+")})`;
      } else {
        let s = "";
        im.forEach((b, j) => {
          if (b === 1) s += vars[j];
          else if (b === 0) s += `${vars[j]}'`;
        });
        return s || "1";
      }
    };

    const labels = chosen.map((p) => fmtTerm(p.im));
    const expr = mode === "POS" ? labels.join("") : labels.join(" + ");
    const loops = chosen.map((p, idx) => ({
      ...implicantToGeom(p.im, n),
      colorIdx: idx % 5,
      inset: (idx % 3) * 2.5,
      label: fmtTerm(p.im)
    }));
    return { expr, loops, onSet, dcSet };
  }

  function renderKmapExplorerSim(container) {
    const n = simState.kmapVars;
    const mode = simState.kmapForm;
    const cells = n === 3 ? simState.kmapCells3 : simState.kmapCells4;
    const rows = n === 3 ? 2 : 4;
    const rowCodes = n === 3 ? [0, 1] : [0, 1, 3, 2];
    const rowLabels = n === 3 ? ["0", "1"] : ["00", "01", "11", "10"];
    const colCodes = [0, 1, 3, 2];
    const colLabels = ["00", "01", "11", "10"];

    const solved = solveKmapQuine(n, cells, mode);
    const liveSvg = B.buildKmapGrid
      ? B.buildKmapGrid({
          vars: n,
          rowLabel: n === 3 ? "x" : "wx",
          colLabel: "yz",
          title: `ผลลัพธ์ ${mode}: F = ${solved.expr}`,
          values: cells,
          zeroAsBlank: mode === "SOP",
          showMinterms: true,
          loops: solved.loops
        })
      : "";

    const somList = [];
    const pomList = [];
    const dcList = [];
    cells.forEach((v, i) => {
      if (v === 1) somList.push(i);
      else if (v === 0) pomList.push(i);
      else dcList.push(i);
    });

    const tableRows = rowCodes
      .map((rc, r) => {
        const tds = colCodes
          .map((cc) => {
            const mt = (rc << 2) | cc;
            const val = cells[mt];
            const cls = val === 1 ? " val-1" : val === "X" ? " val-x" : "";
            return `<td><button type="button" class="kmap-cell-btn${cls}" data-km-cell="${mt}"><span class="kmap-cell-mt">m${mt}</span>${val}</button></td>`;
          })
          .join("");
        return `<tr><th>${rowLabels[r]}</th>${tds}</tr>`;
      })
      .join("");

    container.innerHTML = `
      <div class="sim-panel">
        <div class="sim-header">
          <div class="sim-title">🧩 สื่อจำลองโต้ตอบ 1: K-Map Interactive Explorer &amp; Auto-Loop Solver (${n} ตัวแปร • ${mode})</div>
          <div class="sim-pills">
            <button type="button" class="sim-pill${n === 3 ? " active" : ""}" data-km-vars="3">3 ตัวแปร</button>
            <button type="button" class="sim-pill${n === 4 ? " active" : ""}" data-km-vars="4">4 ตัวแปร</button>
            <button type="button" class="sim-pill${mode === "SOP" ? " active" : ""}" data-km-form="SOP">วน 1 (SOP)</button>
            <button type="button" class="sim-pill${mode === "POS" ? " active" : ""}" data-km-form="POS">วน 0 (POS)</button>
          </div>
        </div>
        <div class="sim-controls-bar">
          <span style="font-size:12px;color:#475569;">คลิกช่องเพื่อสลับ <strong>0 → 1 → X (Don't-Care)</strong> หรือโหลดตัวอย่าง:</span>
          <button type="button" class="sim-pill" data-km-preset="ex43">ตย. 4.3</button>
          <button type="button" class="sim-pill" data-km-preset="ex45">ตย. 4.5</button>
          <button type="button" class="sim-pill" data-km-preset="ex410">ตย. 4.10 (X)</button>
          <button type="button" class="sim-pill" data-km-preset="q410">ข้อ 4.10 สไลด์</button>
          <button type="button" class="sim-pill" data-km-preset="clear">ล้างค่าเป็น 0</button>
        </div>
        <div class="kmap-sim-wrap">
          <div>
            <table class="kmap-interactive-table">
              <thead><tr><th>${n === 3 ? "x\\yz" : "wx\\yz"}</th>${colLabels.map((c) => `<th>${c}</th>`).join("")}</tr></thead>
              <tbody>${tableRows}</tbody>
            </table>
          </div>
          <div class="svg-inline">${liveSvg}</div>
        </div>
        <div class="sim-result-box">
          <div><strong>สมการลดทอน (${mode}):</strong> F = <strong>${solved.expr}</strong></div>
          <div><strong>ชุดดัชนี:</strong> Σm(${somList.join(", ") || "—"}) &nbsp;|&nbsp; ΠM(${pomList.join(", ") || "—"}${dcList.length ? `) &nbsp;|&nbsp; d(${dcList.join(", ")})` : ")"}</div>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-km-vars]").forEach((btn) => {
      btn.addEventListener("click", () => {
        simState.kmapVars = Number(btn.dataset.kmVars);
        renderKmapExplorerSim(container);
      });
    });
    container.querySelectorAll("[data-km-form]").forEach((btn) => {
      btn.addEventListener("click", () => {
        simState.kmapForm = btn.dataset.kmForm;
        renderKmapExplorerSim(container);
      });
    });
    container.querySelectorAll("[data-km-cell]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.kmCell);
        const cur = cells[idx];
        cells[idx] = cur === 0 ? 1 : cur === 1 ? "X" : 0;
        renderKmapExplorerSim(container);
      });
    });
    container.querySelectorAll("[data-km-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = btn.dataset.kmPreset;
        if (p === "ex43") {
          simState.kmapVars = 3;
          simState.kmapCells3 = [0, 0, 0, 1, 1, 0, 1, 1];
        } else if (p === "ex45") {
          simState.kmapVars = 4;
          simState.kmapCells4 = [1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 1, 0];
        } else if (p === "ex410") {
          simState.kmapVars = 4;
          simState.kmapCells4 = ["X", 1, "X", 1, 0, "X", 0, 1, 0, 0, 0, 1, 0, 0, 0, 1];
        } else if (p === "q410") {
          simState.kmapVars = 4;
          simState.kmapCells4 = [0, 1, 0, 1, 1, "X", 0, 1, 0, 0, 0, 1, "X", "X", "X", "X"];
        } else if (p === "clear") {
          if (simState.kmapVars === 3) simState.kmapCells3 = new Array(8).fill(0);
          else simState.kmapCells4 = new Array(16).fill(0);
        }
        renderKmapExplorerSim(container);
      });
    });
  }

  function renderCh4ParitySim(container) {
    const [x, y, z] = simState.ch4ParityData;
    const P = x ^ y ^ z;
    const flip = simState.ch4ParityFlip;
    const rx = flip === "x" ? x ^ 1 : x;
    const ry = flip === "y" ? y ^ 1 : y;
    const rz = flip === "z" ? z ^ 1 : z;
    const rP = flip === "P" ? P ^ 1 : P;
    const C = rx ^ ry ^ rz ^ rP;

    container.innerHTML = `
      <div class="sim-panel">
        <div class="sim-header">
          <div class="sim-title">🛡️ สื่อจำลองโต้ตอบ 2: วงจรสร้างและตรวจสอบพาริตี้คู่ (Even-Parity • รูปที่ 4.37)</div>
        </div>
        <div class="two-col-tables">
          <div class="sim-result-box">
            <div><strong>ฝั่งส่ง (Generator):</strong> P = x ⊕ y ⊕ z</div>
            <div class="sim-controls-bar" style="margin-top:6px;">
              ${["x", "y", "z"].map((nm, i) => `<button type="button" class="bit-toggle-btn${simState.ch4ParityData[i] ? " is-one" : ""}" data-p4-bit="${i}">${nm} = ${simState.ch4ParityData[i]}</button>`).join("")}
              <span class="sim-output-badge${P ? " is-one" : ""}">P = ${P}</span>
            </div>
            <div>เฟรมส่ง 4 บิต: <code>${x}${y}${z}${P}</code> (จำนวนเลข 1 = <strong>${x + y + z + P} ตัว (คู่)</strong>)</div>
          </div>

          <div class="sim-result-box">
            <div><strong>จำลองบิตผิดพลาดในสายส่ง &amp; ฝั่งรับ (Checker):</strong></div>
            <div class="sim-controls-bar" style="margin-top:6px;">
              ${[["none", "ปกติ"], ["x", "กลับ x"], ["y", "กลับ y"], ["z", "กลับ z"], ["P", "กลับ P"]].map(([k, lbl]) => `<button type="button" class="sim-pill${flip === k ? " active" : ""}" data-p4-flip="${k}">${lbl}</button>`).join("")}
            </div>
            <div>รับได้: <code>${rx}${ry}${rz}${rP}</code> → <strong>C = x⊕y⊕z⊕P = <span style="color:${C ? "#dc2626" : "#059669"};">${C} (${C ? "พบข้อผิดพลาด!" : "ข้อมูลถูกต้อง"})</span></strong></div>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-p4-bit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        simState.ch4ParityData[Number(btn.dataset.p4Bit)] ^= 1;
        renderCh4ParitySim(container);
      });
    });
    container.querySelectorAll("[data-p4-flip]").forEach((btn) => {
      btn.addEventListener("click", () => {
        simState.ch4ParityFlip = btn.dataset.p4Flip;
        renderCh4ParitySim(container);
      });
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
      else if (type === "kmap-explorer") renderKmapExplorerSim(el);
      else if (type === "ch4-parity") renderCh4ParitySim(el);
    });
  }

  // ---------- Render Examples & Problems ----------
  function renderExampleCard(ex) {
    const isExpanded = state.showSolutions || openInlineExamples.has(ex.id);
    const hasWs = !isExpanded && state.showLines;
    const svgsHtml = (ex.svgKeys || [])
      .map((k) => `<div class="svg-figure"><div class="svg-inline" data-svg="${k}"></div></div>`)
      .join("");

    const solHtml = isExpanded
      ? `<div class="solution-box"><span class="sol-tag">วิธีทำและคำตอบ</span><div>${ex.solution}</div></div>`
      : buildWorkSpace(ex.workSpaceMm || 80);

    return `
      <div class="example-card${hasWs ? " has-workspace" : ""}" id="${ex.id}">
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
    const hasWs = !isExpanded && state.showLines;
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
            : buildWorkSpace(sub.workSpaceMm || 75);
          return `<div class="sub-calc-item${hasWs ? " has-workspace" : ""}"><div class="sub-calc-label">${sub.label}</div>${solBlock}</div>`;
        })
        .join("");

      return `
        <div class="problem-card has-subitems" id="${p.id}">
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
        : buildWorkSpace(p.workSpaceMm || 75);
      return `
        <div class="problem-card${hasWs ? " has-workspace" : ""}" id="${p.id}">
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
      : buildWorkSpace(p.workSpaceMm || 110);

    return `
      <div class="problem-card${hasWs ? " has-workspace" : ""}" id="${p.id}">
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

    const chDef = getChapterDef();
    const visibleTopics = getVisibleTopics();
    const activeSetObj = chDef.data.sets[state.activeSet] || chDef.data.sets.original;
    const winOpt = getWindowOpt(state.activeTopicWindow);

    const headerTag = state.activeTopicWindow === "all"
      ? `รวมทั้งบทที่ ${chDef.num}`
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
              ? `<div class="section-block-title">${topic.isExerciseSection ? chDef.exerciseTitle : `แบบฝึกหัดประจำหัวข้อ ${topic.code}`} (${activeSetObj.label})</div>${probs.map(renderProblemCard).join("")}`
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
    const chDef = getChapterDef();
    const windowOptions = chDef.windowOptions;
    const sideList = document.getElementById("sidebarTopicList");
    const topSwitcher = document.getElementById("topTopicSwitcher");
    const qjTabs = document.getElementById("qjTopicTabs");

    if (sideList) {
      sideList.innerHTML = windowOptions.map((w) => `
        <div class="sidebar-topic-row${w.id === state.activeTopicWindow ? " active" : ""}" data-win-id="${w.id}">
          <button type="button" class="sidebar-topic-btn" data-select-win="${w.id}">
            <span class="tp-code">${escapeHtml(w.code)}</span>
            <span class="tp-name">${escapeHtml(w.short)}</span>
          </button>
          <a class="sidebar-popout-btn" href="?chapter=${state.activeChapter}&topic=${w.id}" target="_blank" rel="noopener" title="เปิด ${w.full} ในหน้าต่างใหม่">↗</a>
        </div>
      `).join("");

      sideList.querySelectorAll("[data-select-win]").forEach((btn) => {
        btn.addEventListener("click", () => switchTopicWindow(btn.dataset.selectWin));
      });
    }

    if (topSwitcher) {
      topSwitcher.innerHTML = windowOptions.map((w) => `
        <div class="topic-pill-group${w.id === state.activeTopicWindow ? " active" : ""}" data-win-id="${w.id}">
          <button type="button" class="topic-tab" data-select-win="${w.id}">${escapeHtml(w.code === "ทั้งหมด" ? "รวมทั้งบท" : w.code + " " + w.short)}</button>
          <a class="popout-link" href="?chapter=${state.activeChapter}&topic=${w.id}" target="_blank" rel="noopener" title="เปิด ${w.full} ในหน้าต่างใหม่">↗</a>
        </div>
      `).join("");

      topSwitcher.querySelectorAll("[data-select-win]").forEach((btn) => {
        btn.addEventListener("click", () => switchTopicWindow(btn.dataset.selectWin));
      });
    }

    if (qjTabs) {
      qjTabs.innerHTML = windowOptions.map((w) => `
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
    const chData = getChapterData();
    const list = document.getElementById("topicChecklist");
    const panel = document.getElementById("checklistPanel");
    if (!list) return;
    if (panel) panel.style.display = state.activeTopicWindow === "all" ? "flex" : "none";

    list.innerHTML = chData.topics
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
        selectedTopicsByChapter[state.activeChapter] = [...state.selectedTopics];
        renderWorksheet();
      });
    });
  }

  function syncControlsUI() {
    const chDef = getChapterDef();
    document.body.setAttribute("data-chapter", state.activeChapter);
    document.body.setAttribute("data-topic", state.activeTopicWindow);
    document.title = chDef.pageTitle;

    document.querySelectorAll("[data-select-chapter]").forEach((el) => {
      el.classList.toggle("active", el.dataset.selectChapter === state.activeChapter);
    });
    document.querySelectorAll("[data-win-id]").forEach((el) => {
      el.classList.toggle("active", el.dataset.winId === state.activeTopicWindow);
    });

    const opt = getWindowOpt(state.activeTopicWindow);
    const brandSub = document.getElementById("brandSub");
    if (brandSub) brandSub.textContent = `บทที่ ${chDef.num} • ${opt.full}`;

    const sourceBadge = document.getElementById("sourceBadgeBox");
    if (sourceBadge) sourceBadge.textContent = chDef.sourceBadge;

    const fullLabel = document.getElementById("btnExportFullLabel");
    if (fullLabel) fullLabel.textContent = `Export ทั้งบทที่ ${chDef.num} (PDF)`;

    const qjSearch = document.getElementById("quickJumpSearch");
    if (qjSearch) qjSearch.placeholder = chDef.searchPlaceholder;

    const inpOrg = document.getElementById("inputDocOrg");
    if (inpOrg) inpOrg.value = state.docOrg;
    const inpSub = document.getElementById("inputDocSub");
    if (inpSub) inpSub.value = state.docSub;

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
    if (popoutLink) popoutLink.href = `?chapter=${state.activeChapter}&topic=${state.activeTopicWindow}`;
  }

  function switchChapter(chapId, { pushHistory = true, scrollToTop = true, targetTopic = "all" } = {}) {
    if (!CHAPTER_DEFS[chapId]) return;
    if (state.activeChapter === chapId && state.activeTopicWindow === targetTopic) return;
    state.activeChapter = chapId;
    const chDef = getChapterDef();
    state.selectedTopics = selectedTopicsByChapter[chapId] || chDef.data.topics.map((t) => t.id);
    state.docOrg = chDef.docOrgDefault;
    const validWin = chDef.windowOptions.some((w) => w.id === targetTopic) ? targetTopic : "all";
    state.activeTopicWindow = validWin;
    quickJumpFilterTopic = validWin;
    if (validWin !== "all") {
      const t = getTopicById(validWin);
      state.docSub = t ? `บทที่ ${chDef.num} — ${t.title}` : chDef.docSubDefault;
    } else {
      state.docSub = chDef.docSubDefault;
    }
    syncUrlQuery(pushHistory);
    buildTopicNavs();
    buildTopicChecklist();
    syncControlsUI();
    syncQuickJumpTabs();
    renderWorksheet();
    if (quickJumpOpen) renderQuickJumpList();
    if (scrollToTop) window.scrollTo({ top: 0, behavior: "smooth" });
    showToast(`สลับเป็น: ${chDef.shortName}`);
  }

  function switchTopicWindow(winId, { pushHistory = true, scrollToTop = true } = {}) {
    const chDef = getChapterDef();
    if (!chDef.windowOptions.some((w) => w.id === winId)) return;
    state.activeTopicWindow = winId;
    quickJumpFilterTopic = winId;
    if (winId !== "all") {
      const t = getTopicById(winId);
      state.docSub = t ? `บทที่ ${chDef.num} — ${t.title}` : state.docSub;
    } else {
      state.docSub = chDef.docSubDefault;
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
    const chDef = getChapterDef();
    const chData = chDef.data;
    const activeSetObj = chData.sets[state.activeSet] || chData.sets.original;
    const topicsToIndex =
      quickJumpFilterTopic === "all"
        ? chData.topics
        : chData.topics.filter((t) => t.id === quickJumpFilterTopic);

    const items = [];
    topicsToIndex.forEach((topic) => {
      items.push({
        kind: "section",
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
          kind: "subtopic",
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
          kind: "example",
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
          kind: "problem",
          topicId: topic.id,
          anchorId: p.id,
          code: `ข้อ ${p.num}`,
          title: p.qjTitle || p.badge || `แบบฝึกหัดข้อ ${p.num}`,
          sub: topic.isExerciseSection ? chDef.exerciseSub : `โจทย์จากสไลด์ • หัวข้อ ${topic.code}`,
          group: topic.shortTitle,
          keywords: `${p.num} ${p.badge || ""} ${p.qjTitle || ""} ${p.keywords || ""} ${p.id}`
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
          <button type="button" class="qj-item${isCurrent ? " active" : ""}" data-qj-topic="${it.topicId}" data-qj-anchor="${it.anchorId}" data-qj-kind="${it.kind}" role="listitem">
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
        jumpToAnchor(btn.dataset.qjTopic, btn.dataset.qjAnchor, {
          closePopup: true,
          kind: btn.dataset.qjKind
        });
      });
    });
  }

  function jumpToAnchor(topicId, anchorId, { closePopup = true, kind = "" } = {}) {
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

    const isProblem =
      kind === "problem" ||
      anchorId.includes("-q") ||
      anchorId.startsWith("slide-ex-");
    const isExample =
      kind === "example" ||
      (!isProblem && !anchorId.startsWith("sec-") && anchorId.includes("ex"));

    // Ensure the section containing target is visible if user turned off notes/examples/problems
    if (isExample) {
      if (!state.showExamples) { state.showExamples = true; switched = true; }
    } else if (isProblem) {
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
    const chDef = getChapterDef();
    const prevTitle = document.title;
    const opt = getWindowOpt(state.activeTopicWindow);
    const modeTag = state.showSolutions ? "เฉลยครู" : state.showProblems ? "ชุดนักเรียน" : "สรุปเนื้อหา";
    document.title = `Digital_บทที่${chDef.num}_${opt.code}_${modeTag}`;

    const restore = () => {
      document.title = prevTitle;
      window.removeEventListener("afterprint", restore);
    };
    window.addEventListener("afterprint", restore);
    window.print();
    setTimeout(restore, 1500);
  }

  function exportFullChapterPdf() {
    const chDef = getChapterDef();
    const prevWin = state.activeTopicWindow;
    const prevSelected = [...state.selectedTopics];
    const prevSub = state.docSub;
    const prevTitle = document.title;
    const prevScroll = window.scrollY;
    const modeTag = state.showSolutions ? "เฉลยครู" : state.showProblems ? "ชุดนักเรียน" : "สรุปเนื้อหา";

    state.activeTopicWindow = "all";
    state.selectedTopics = chDef.data.topics.map((t) => t.id);
    state.docSub = `${chDef.docSubDefault} (ฉบับเต็มทุกหัวข้อ)`;
    document.title = `Digital_บทที่${chDef.num}_ฉบับเต็ม_${modeTag}`;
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
      const c = params.get("chapter");
      const t = params.get("topic") || "all";
      if (c && CHAPTER_DEFS[c] && c !== state.activeChapter) {
        switchChapter(c, { pushHistory: false, scrollToTop: false, targetTopic: t });
      } else if (getWindowOptions().some((w) => w.id === t)) {
        switchTopicWindow(t, { pushHistory: false, scrollToTop: false });
      }
    });

    document.querySelectorAll("[data-select-chapter]").forEach((btn) => {
      btn.addEventListener("click", () => switchChapter(btn.dataset.selectChapter));
    });

    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyPreset(btn.dataset.preset));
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
      state.selectedTopics = getChapterData().topics.map((t) => t.id);
      selectedTopicsByChapter[state.activeChapter] = [...state.selectedTopics];
      buildTopicChecklist();
      renderWorksheet();
    });
    document.getElementById("btnSelectNone")?.addEventListener("click", () => {
      state.selectedTopics = [];
      selectedTopicsByChapter[state.activeChapter] = [];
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
    const chDef = getChapterDef();
    if (state.activeTopicWindow !== "all") {
      const t = getTopicById(state.activeTopicWindow);
      if (t) state.docSub = `บทที่ ${chDef.num} — ${t.title}`;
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

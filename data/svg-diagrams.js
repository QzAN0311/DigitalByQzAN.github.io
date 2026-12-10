(() => {
  // DigitalSheet Studio — Clean Vector SVG Circuit, Gate, IC Pinout & Timing Diagram Library
  // No duplicate <defs> IDs across SVGs; crisp dark strokes (#1e293b) ideal for both screen & A4 print.

  const NS = {
    stroke: "#1e293b",
    wire: "#334155",
    wireHi: "#16a34a",
    wireLo: "#64748b",
    fillGate: "#ffffff",
    fillAccent: "#eef2ff",
    accent: "#2563eb",
    indigo: "#4f46e5",
    teal: "#0d9488",
    amber: "#d97706",
    rose: "#e11d48",
    muted: "#64748b"
  };

  /**
   * Draw a standard logic gate anchored by its left-edge X (lx) and vertical center Y (cy).
   * Standard unit width = 44 (body) + bubble(8 if inverted), height = 34 (y: cy-17 .. cy+17).
   * Inputs connect at x = lx (for AND/NAND/BUF/NOT) or x = lx+6 (curved OR/NOR/XOR/XNOR).
   * Output connects at outX returned by getGatePortX.
   */
  function drawGate(type, lx, cy, opts = {}) {
    const stroke = opts.stroke || NS.stroke;
    const fill = opts.fill || NS.fillGate;
    const sw = opts.sw || 2;
    const top = cy - 17;
    const bot = cy + 17;
    const label = opts.tag ? `<text x="${lx + 20}" y="${cy + 3.5}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${stroke}">${opts.tag}</text>` : "";

    switch (type) {
      case "AND":
        return `<path d="M${lx},${top} L${lx + 24},${top} A17,17 0 0,1 ${lx + 24},${bot} L${lx},${bot} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>${label}`;
      case "NAND":
        return `<path d="M${lx},${top} L${lx + 24},${top} A17,17 0 0,1 ${lx + 24},${bot} L${lx},${bot} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/><circle cx="${lx + 45}" cy="${cy}" r="4" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>${label}`;
      case "OR":
        return `<path d="M${lx},${top} Q${lx + 10},${cy} ${lx},${bot} L${lx + 15},${bot} Q${lx + 34},${bot} ${lx + 44},${cy} Q${lx + 34},${top} ${lx + 15},${top} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>${label}`;
      case "NOR":
        return `<path d="M${lx},${top} Q${lx + 10},${cy} ${lx},${bot} L${lx + 15},${bot} Q${lx + 34},${bot} ${lx + 44},${cy} Q${lx + 34},${top} ${lx + 15},${top} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/><circle cx="${lx + 48}" cy="${cy}" r="4" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>${label}`;
      case "XOR":
        return `<path d="M${lx - 6},${top} Q${lx + 4},${cy} ${lx - 6},${bot}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/><path d="M${lx},${top} Q${lx + 10},${cy} ${lx},${bot} L${lx + 15},${bot} Q${lx + 34},${bot} ${lx + 44},${cy} Q${lx + 34},${top} ${lx + 15},${top} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>${label}`;
      case "XNOR":
        return `<path d="M${lx - 6},${top} Q${lx + 4},${cy} ${lx - 6},${bot}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/><path d="M${lx},${top} Q${lx + 10},${cy} ${lx},${bot} L${lx + 15},${bot} Q${lx + 34},${bot} ${lx + 44},${cy} Q${lx + 34},${top} ${lx + 15},${top} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/><circle cx="${lx + 48}" cy="${cy}" r="4" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>${label}`;
      case "NOT":
        return `<polygon points="${lx},${cy - 13} ${lx + 26},${cy} ${lx},${cy + 13}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/><circle cx="${lx + 30}" cy="${cy}" r="4" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
      case "BUF":
        return `<polygon points="${lx},${cy - 13} ${lx + 28},${cy} ${lx},${cy + 13}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
      default:
        return "";
    }
  }

  function wire(d, opts = {}) {
    const stroke = opts.stroke || NS.wire;
    const sw = opts.sw || 1.7;
    const dash = opts.dash ? ` stroke-dasharray="${opts.dash}"` : "";
    return `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${dash}/>`;
  }

  function dot(x, y, r = 2.8, fill = NS.stroke) {
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  }

  function txt(x, y, content, opts = {}) {
    const anchor = opts.anchor || "start";
    const size = opts.size || 12;
    const weight = opts.weight || 600;
    const fill = opts.fill || NS.stroke;
    const style = opts.italic ? ' font-style="italic"' : "";
    const family = opts.mono ? '"Consolas","Courier New",monospace' : '"Sarabun","Leelawadee UI",sans-serif';
    return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" font-family='${family}' fill="${fill}"${style}>${content}</text>`;
  }

  function wrapSvg(w, h, body, extraClass = "") {
    return `<svg class="digital-svg ${extraClass}" viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px;height:auto;" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  }

  /**
   * Clean square-wave Timing Diagram builder.
   * cfg: { width, xStart, slotW, labels: ["t0","t1",...], signals: [{ name, bits: [0,1,...], color, note }] }
   */
  function timingDiagram(cfg) {
    const slotW = cfg.slotW || 42;
    const x0 = cfg.xStart || 68;
    const n = cfg.signals[0].bits.length;
    const rightMargin = cfg.rightMargin || 26;
    const width = cfg.width || x0 + n * slotW + rightMargin;
    const rowH = cfg.rowH || 42;
    const topPad = 24;
    const height = topPad + cfg.signals.length * rowH + 20;

    let body = "";
    // Vertical dashed boundary lines + time slot labels
    for (let i = 0; i <= n; i++) {
      const gx = x0 + i * slotW;
      body += `<line x1="${gx}" y1="${topPad - 6}" x2="${gx}" y2="${height - 14}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>`;
      if (cfg.labels && cfg.labels[i] !== undefined) {
        body += txt(gx, height - 2, cfg.labels[i], { anchor: "middle", size: 10.5, weight: 600, fill: NS.muted });
      }
    }

    // Highlight intervals if specified
    if (cfg.highlights) {
      cfg.highlights.forEach((hi) => {
        const hx = x0 + hi.from * slotW;
        const hw = (hi.to - hi.from) * slotW;
        body += `<rect x="${hx}" y="${topPad - 6}" width="${hw}" height="${cfg.signals.length * rowH}" fill="${hi.fill || "rgba(37,99,235,0.08)"}"/>`;
      });
    }

    cfg.signals.forEach((sig, rowIdx) => {
      const yBase = topPad + rowIdx * rowH;
      const yHi = yBase + 6;
      const yLo = yBase + 28;

      // Baseline reference
      body += `<line x1="${x0}" y1="${yLo}" x2="${x0 + n * slotW}" y2="${yLo}" stroke="#e2e8f0" stroke-width="1"/>`;
      // Signal name
      body += txt(x0 - 10, yBase + 20, sig.name, { anchor: "end", size: 12.5, weight: 700, fill: sig.color || NS.stroke });

      let path = "";
      sig.bits.forEach((b, i) => {
        const xStart = x0 + i * slotW;
        const xEnd = xStart + slotW;
        const y = b ? yHi : yLo;
        if (i === 0) {
          path += `M${xStart},${y} L${xEnd},${y}`;
        } else {
          const prevY = sig.bits[i - 1] ? yHi : yLo;
          if (prevY !== y) path += ` L${xStart},${y}`;
          path += ` L${xEnd},${y}`;
        }
        if (cfg.showBitValues !== false) {
          body += txt(xStart + slotW / 2, b ? yHi + 13 : yLo - 4, String(b), {
            anchor: "middle",
            size: 10,
            weight: 700,
            fill: b ? (sig.color || NS.accent) : "#94a3b8"
          });
        }
      });

      body += `<path d="${path}" fill="none" stroke="${sig.color || NS.accent}" stroke-width="2.2" stroke-linejoin="miter"/>`;
      if (sig.note) {
        body += txt(x0 + n * slotW + 6, yBase + 20, sig.note, { size: 10.5, weight: 600, fill: NS.muted });
      }
    });

    return wrapSvg(width, height, body);
  }

  /**
   * Compact single gate icon for Table 3.9 & Explorers
   */
  function gateIcon(type) {
    let inner = "";
    if (type === "NOT" || type === "BUF") {
      inner += wire("M6,24 L20,24");
      inner += drawGate(type, 20, 24);
      const outX = type === "NOT" ? 54 : 48;
      inner += wire(`M${outX},24 L74,24`);
      inner += txt(3, 28, "A", { size: 11, fill: NS.muted });
      inner += txt(76, 28, "X", { size: 11, fill: NS.accent });
      return wrapSvg(86, 48, inner);
    }
    const isCurved = ["OR", "NOR", "XOR", "XNOR"].includes(type);
    const inX = type === "XOR" || type === "XNOR" ? 17 : isCurved ? 22 : 18;
    const outX =
      type === "AND" || type === "OR" || type === "XOR"
        ? 62
        : type === "NAND"
        ? 67
        : 70;
    inner += wire(`M6,15 L${inX},15`);
    inner += wire(`M6,33 L${inX},33`);
    inner += drawGate(type, 18, 24);
    inner += wire(`M${outX},24 L78,24`);
    inner += txt(2, 18, "A", { size: 10, fill: NS.muted });
    inner += txt(2, 36, "B", { size: 10, fill: NS.muted });
    inner += txt(79, 28, "X", { size: 10, fill: NS.accent });
    return wrapSvg(88, 48, inner);
  }

  /**
   * Electrical Switch Analogy (Series = AND, Parallel = OR)
   */
  function switchCircuit(mode) {
    let b = "";
    // Left battery +Vcc to ground loop simplified
    b += `<rect x="8" y="34" width="28" height="22" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>`;
    b += txt(22, 49, "5V", { anchor: "middle", size: 10.5, weight: 700, fill: "#b45309" });
    if (mode === "AND") {
      b += wire("M36,45 L58,45 M82,45 L108,45 M132,45 L162,45");
      // Switch A
      b += dot(58, 45, 2.5) + dot(82, 45, 2.5) + wire("M58,45 L79,33", { stroke: NS.accent, sw: 2 });
      b += txt(70, 26, "สวิตช์ A", { anchor: "middle", size: 10.5 });
      // Switch B
      b += dot(108, 45, 2.5) + dot(132, 45, 2.5) + wire("M108,45 L129,33", { stroke: NS.accent, sw: 2 });
      b += txt(120, 26, "สวิตช์ B", { anchor: "middle", size: 10.5 });
      // Lamp X
      b += `<circle cx="174" cy="45" r="12" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>`;
      b += wire("M166,37 L182,53 M166,53 L182,37", { stroke: "#d97706", sw: 1.4 });
      b += txt(174, 70, "หลอดไฟ X = A·B", { anchor: "middle", size: 10.5, fill: NS.accent });
      b += txt(110, 86, "ต่ออนุกรม: ติดเมื่อปิดทั้ง A และ B", { anchor: "middle", size: 10.5, fill: NS.muted });
      return wrapSvg(220, 96, b);
    } else {
      b += wire("M36,45 L58,45 L58,24 L76,24 M58,45 L58,64 L76,64 M102,24 L122,24 L122,45 M102,64 L122,64 L122,45 M122,45 L162,45");
      // Switch A top
      b += dot(76, 24, 2.5) + dot(102, 24, 2.5) + wire("M76,24 L98,13", { stroke: NS.accent, sw: 2 });
      b += txt(89, 11, "A", { anchor: "middle", size: 10.5 });
      // Switch B bot
      b += dot(76, 64, 2.5) + dot(102, 64, 2.5) + wire("M76,64 L98,53", { stroke: NS.accent, sw: 2 });
      b += txt(89, 77, "B", { anchor: "middle", size: 10.5 });
      // Lamp X
      b += `<circle cx="174" cy="45" r="12" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>`;
      b += wire("M166,37 L182,53 M166,53 L182,37", { stroke: "#d97706", sw: 1.4 });
      b += txt(174, 70, "X = A + B", { anchor: "middle", size: 10.5, fill: NS.accent });
      b += txt(110, 92, "ต่อขนาน: ติดเมื่อปิด A หรือ B", { anchor: "middle", size: 10.5, fill: NS.muted });
      return wrapSvg(220, 100, b);
    }
  }

  // Expose builders globally so interactive simulators in app.js can reuse them cleanly
  window.DIGITAL_SVG_BUILDERS = {
    drawGate,
    wire,
    dot,
    txt,
    wrapSvg,
    timingDiagram,
    gateIcon,
    NS
  };

  // Pre-rendered reference SVGs for all topics & exercises
  const S = {};

  // ---- Topic 3.1 SVGs ----
  S.switch_and = switchCircuit("AND");
  S.switch_or = switchCircuit("OR");

  S.fig31_and_timing = timingDiagram({
    labels: ["t₀", "t₁", "t₂", "t₃", "t₄"],
    signals: [
      { name: "A", bits: [0, 1, 0, 1], color: "#334155" },
      { name: "B", bits: [0, 0, 1, 1], color: "#334155" },
      { name: "X = AB", bits: [0, 0, 0, 1], color: "#2563eb" }
    ]
  });

  S.fig32_or_timing = timingDiagram({
    labels: ["t₀", "t₁", "t₂", "t₃", "t₄"],
    signals: [
      { name: "A", bits: [0, 1, 0, 1], color: "#334155" },
      { name: "B", bits: [0, 0, 1, 1], color: "#334155" },
      { name: "X = A+B", bits: [0, 1, 1, 1], color: "#0d9488" }
    ]
  });

  S.fig33_not_timing = timingDiagram({
    slotW: 54,
    labels: ["t₀", "t₁", "t₂", "t₃"],
    signals: [
      { name: "A", bits: [0, 1, 0], color: "#334155" },
      { name: "X = A'", bits: [1, 0, 1], color: "#e11d48" }
    ]
  });

  S.ex31_timing = timingDiagram({
    slotW: 40,
    labels: ["t₀", "t₁", "t₂", "t₃", "t₄", "t₅", "t₆"],
    signals: [
      { name: "A", bits: [0, 1, 1, 0, 0, 1], color: "#334155" },
      { name: "B", bits: [0, 0, 1, 1, 0, 0], color: "#334155" },
      { name: "X = A+B", bits: [0, 1, 1, 1, 0, 1], color: "#0d9488" }
    ]
  });

  S.ex32_timing = timingDiagram({
    slotW: 40,
    labels: ["t₀", "t₁", "t₂", "t₃", "t₄", "t₅", "t₆"],
    signals: [
      { name: "A", bits: [1, 1, 0, 1, 0, 1], color: "#334155" },
      { name: "B", bits: [0, 1, 1, 1, 0, 0], color: "#334155" },
      { name: "X = AB", bits: [0, 1, 0, 1, 0, 0], color: "#2563eb" }
    ]
  });

  S.slide_clock_and_or = timingDiagram({
    slotW: 22,
    xStart: 88,
    rightMargin: 118,
    showBitValues: false,
    highlights: [{ from: 3, to: 9, fill: "rgba(37,99,235,0.09)" }],
    labels: ["0", "", "1", "", "2", "", "3", "", "4", "", "5", "", "6"],
    signals: [
      { name: "A (Clock)", bits: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0], color: "#334155", note: "6 พัลส์" },
      { name: "B (Enable)", bits: [0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0], color: "#d97706", note: "ช่วงเปิด" },
      { name: "X (AND)", bits: [0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0], color: "#2563eb", note: "ผ่าน 3 พัลส์" },
      { name: "X (OR)", bits: [1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0], color: "#0d9488", note: "HIGH ตลอดช่วง B=1" }
    ]
  });

  S.slide_not_not_or = (() => {
    let b = "";
    b += txt(12, 32, "A") + wire("M26,28 L55,28") + drawGate("NOT", 55, 28) + wire("M89,28 L120,28 L120,42 L152,42");
    b += txt(98, 22, "A'", { size: 11, fill: NS.rose });
    b += txt(12, 74, "B") + wire("M26,70 L55,70") + drawGate("NOT", 55, 70) + wire("M89,70 L120,70 L120,56 L152,56");
    b += txt(98, 65, "B'", { size: 11, fill: NS.rose });
    b += drawGate("OR", 148, 49) + wire("M192,49 L226,49");
    b += txt(232, 53, "X = A' + B'", { fill: NS.accent });
    return wrapSvg(320, 96, b);
  })();

  S.fig34_circuit = (() => {
    let b = "";
    b += txt(10, 30, "A") + wire("M24,26 L68,26");
    b += txt(10, 74, "B") + wire("M24,70 L46,70 L46,44 L68,44");
    b += dot(46, 70) + wire("M46,70 L68,70") + drawGate("NOT", 68, 70);
    b += txt(110, 84, "B'", { size: 11, fill: NS.rose });
    b += drawGate("OR", 64, 35) + wire("M108,35 L138,35 L138,48 L158,48");
    b += txt(118, 28, "A+B", { size: 10.5, fill: NS.muted });
    b += wire("M102,70 L138,70 L138,62 L158,62");
    b += drawGate("AND", 158, 55) + wire("M199,55 L230,55");
    b += txt(236, 59, "X = (A+B)B' = AB'", { fill: NS.accent });
    return wrapSvg(360, 96, b);
  })();

  S.fig34_timing = timingDiagram({
    slotW: 40,
    xStart: 78,
    labels: ["t₀", "t₁", "t₂", "t₃", "t₄", "t₅"],
    signals: [
      { name: "A", bits: [0, 1, 1, 0, 1], color: "#334155" },
      { name: "B", bits: [0, 0, 1, 1, 0], color: "#334155" },
      { name: "B'", bits: [1, 1, 0, 0, 1], color: "#d97706" },
      { name: "A+B", bits: [0, 1, 1, 1, 1], color: "#0d9488" },
      { name: "X = AB'", bits: [0, 1, 0, 0, 1], color: "#2563eb" }
    ]
  });

  // ---- Topic 3.2 SVGs ----
  S.fig35_f1 = (() => {
    let b = "";
    b += txt(10, 26, "x") + wire("M24,22 L154,22");
    b += txt(10, 56, "y") + wire("M24,52 L48,52") + drawGate("NOT", 48, 52) + wire("M82,52 L98,52 L98,58 L108,58");
    b += txt(85, 45, "y'", { size: 10.5, fill: NS.rose });
    b += txt(10, 84, "z") + wire("M24,80 L98,80 L98,74 L108,74");
    b += drawGate("AND", 108, 66) + wire("M149,66 L152,66 L152,38 L156,38");
    b += txt(138, 84, "y'z", { size: 10.5, fill: NS.muted });
    b += drawGate("OR", 150, 30) + wire("M194,30 L224,30");
    b += txt(230, 34, "F₁ = x + y'z", { fill: NS.accent });
    return wrapSvg(320, 96, b);
  })();

  S.fig36_f2_compare = (() => {
    let b = "";
    // Left side: Before (3 terms, 8 literals)
    b += txt(150, 16, "ก่อนลดรูป: F₂ = x'y'z + x'yz + xy' (4 เกต + 3 NOT)", { anchor: "middle", size: 11.5, fill: NS.rose });
    b += txt(8, 42, "x") + wire("M22,38 L42,38") + drawGate("NOT", 42, 38) + txt(80, 32, "x'", { size: 10 });
    b += txt(8, 72, "y") + wire("M22,68 L42,68") + drawGate("NOT", 42, 68) + txt(80, 62, "y'", { size: 10 });
    b += txt(8, 102, "z") + wire("M22,98 L108,98");
    // 3 AND gates at x=108
    b += wire("M76,38 L94,38 L94,106") + dot(94, 38); // x' bus
    b += wire("M76,68 L88,68 L88,128") + dot(88, 68); // y' bus
    b += wire("M28,38 L28,118 L108,118") + dot(28, 38); // x to term3
    b += wire("M28,68 L34,68 L34,82 L108,82") + dot(28, 68); // y to term2
    // Term 1 (cy=40): x', y', z
    b += wire("M94,32 L108,32 M88,40 L108,40 M100,98 L100,48 L108,48");
    b += drawGate("AND", 108, 40) + wire("M149,40 L176,40 L176,66 L190,66");
    // Term 2 (cy=82): x', y, z
    b += wire("M94,74 L108,74 M100,90 L108,90") + dot(100, 90);
    b += drawGate("AND", 108, 82) + wire("M149,82 L190,82");
    // Term 3 (cy=122): x, y'
    b += wire("M88,128 L108,128");
    b += drawGate("AND", 108, 122) + wire("M149,122 L176,122 L176,92 L190,92");
    // Final OR
    b += drawGate("OR", 186, 78) + wire("M230,78 L260,78");
    b += txt(264, 82, "F₂", { fill: NS.rose });

    // Divider
    b += `<line x1="310" y1="12" x2="310" y2="146" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 4"/>`;

    // Right side: After (x'z + xy')
    b += txt(460, 16, "หลังลดรูป: F₂ = x'z + xy' (3 เกต + 2 NOT)", { anchor: "middle", size: 11.5, fill: NS.teal });
    b += txt(328, 44, "x") + wire("M340,40 L364,40") + drawGate("NOT", 364, 40) + wire("M398,40 L424,40");
    b += dot(352, 40) + wire("M352,40 L352,96 L424,96");
    b += txt(328, 74, "z") + wire("M340,70 L408,70 L408,56 L424,56");
    b += txt(328, 114, "y") + wire("M340,110 L364,110") + drawGate("NOT", 364, 110) + wire("M398,110 L424,110");
    b += drawGate("AND", 424, 48) + wire("M465,48 L484,48 L484,68 L502,68");
    b += drawGate("AND", 424, 103) + wire("M465,103 L484,103 L484,84 L502,84");
    b += drawGate("OR", 498, 76) + wire("M542,76 L572,76");
    b += txt(576, 80, "F₂", { fill: NS.teal });
    return wrapSvg(608, 154, b);
  })();

  S.slide_p20_compare = (() => {
    let b = "";
    b += txt(140, 16, "ก่อนลดรูป: A + A'B + AB'", { anchor: "middle", size: 11.5, fill: NS.rose });
    b += txt(10, 42, "A") + wire("M24,38 L166,38");
    b += txt(10, 100, "B") + wire("M24,96 L46,96");
    b += dot(34, 38) + wire("M34,38 L34,68 L52,68") + drawGate("NOT", 52, 68);
    b += dot(42, 96) + wire("M42,96 L42,126 L52,126") + drawGate("NOT", 52, 126);
    // A'B gate
    b += wire("M86,68 L104,68 M42,84 L104,84") + dot(42, 84) + drawGate("AND", 104, 76);
    // AB' gate
    b += wire("M34,112 L104,112 M86,126 L104,126") + dot(34, 112) + drawGate("AND", 104, 119);
    b += wire("M145,76 L166,76 M145,119 L156,119 L156,88 L166,88");
    b += drawGate("OR", 160, 64) + wire("M204,64 L232,64");
    b += txt(236, 68, "X", { fill: NS.rose });

    b += `<line x1="278" y1="12" x2="278" y2="144" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 4"/>`;
    b += txt(410, 16, "หลังลดรูป: X = A + B (1 เกต)", { anchor: "middle", size: 11.5, fill: NS.teal });
    b += txt(320, 62, "A") + wire("M334,58 L382,58");
    b += txt(320, 94, "B") + wire("M334,90 L382,90");
    b += drawGate("OR", 378, 74) + wire("M422,74 L462,74");
    b += txt(468, 78, "X = A + B", { fill: NS.teal });
    return wrapSvg(545, 148, b);
  })();

  S.slide_p23_compare = (() => {
    let b = "";
    b += txt(150, 16, "ก่อนลดรูป: X = AB(A' + BC)'", { anchor: "middle", size: 11.5, fill: NS.rose });
    b += txt(10, 42, "A") + wire("M24,38 L108,38") + dot(38, 38) + wire("M38,38 L38,84 L54,84") + drawGate("NOT", 54, 84);
    b += txt(10, 62, "B") + wire("M24,58 L108,58") + dot(46, 58) + wire("M46,58 L46,112 L94,112");
    b += txt(10, 132, "C") + wire("M24,128 L94,128");
    b += drawGate("AND", 108, 48) + wire("M149,48 L194,48 L194,68 L206,68");
    b += drawGate("AND", 94, 120) + wire("M135,120 L146,120 L146,100 L156,100");
    b += wire("M88,84 L156,84") + drawGate("NOR", 150, 92) + wire("M202,92 L206,92");
    b += drawGate("AND", 206, 80) + wire("M247,80 L272,80") + txt(276, 84, "X", { fill: NS.rose });

    b += `<line x1="306" y1="12" x2="306" y2="146" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 4"/>`;
    b += txt(435, 16, "หลังลดรูป: X = ABC' (2 เกต)", { anchor: "middle", size: 11.5, fill: NS.teal });
    b += txt(326, 58, "A") + wire("M340,54 L424,54");
    b += txt(326, 78, "B") + wire("M340,74 L424,74");
    b += txt(326, 102, "C") + wire("M340,98 L364,98") + drawGate("NOT", 364, 98) + wire("M398,98 L412,98 L412,86 L424,86");
    b += drawGate("AND", 424, 70) + wire("M465,70 L504,70") + txt(510, 74, "X = ABC'", { fill: NS.teal });
    return wrapSvg(575, 150, b);
  })();

  S.fig37_ex36 = (() => {
    let b = "";
    b += txt(150, 16, "วงจรเดิม (6 เกต): X = (A'B + C')'(A + C)", { anchor: "middle", size: 11.5, fill: NS.rose });
    b += txt(10, 38, "A=0", { size: 10.5 }) + wire("M36,34 L54,34") + drawGate("NOT", 54, 34);
    b += dot(44, 34) + wire("M44,34 L44,122 L152,122");
    b += txt(10, 62, "B=0", { size: 10.5 }) + wire("M36,58 L98,58");
    b += txt(10, 92, "C=1", { size: 10.5 }) + wire("M36,88 L54,88") + drawGate("NOT", 54, 88);
    b += dot(48, 88) + wire("M48,88 L48,136 L152,136");
    b += wire("M88,34 L98,34") + drawGate("AND", 98, 46) + wire("M139,46 L152,46");
    b += wire("M88,88 L140,88 L140,66 L152,66");
    b += drawGate("NOR", 146, 56) + wire("M198,56 L210,56 L210,80 L220,80");
    b += drawGate("OR", 148, 129) + wire("M192,129 L210,129 L210,96 L220,96");
    b += drawGate("AND", 220, 88) + wire("M261,88 L286,88") + txt(290, 92, "X=1", { fill: NS.rose });

    b += `<line x1="322" y1="12" x2="322" y2="148" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 4"/>`;
    b += txt(455, 16, "วงจรใหม่ (3 เกต): X = (A + B')C", { anchor: "middle", size: 11.5, fill: NS.teal });
    b += txt(334, 48, "A=0", { size: 10.5 }) + wire("M362,44 L434,44");
    b += txt(334, 78, "B=0", { size: 10.5 }) + wire("M362,74 L382,74") + drawGate("NOT", 382, 74) + wire("M416,74 L424,74 L424,62 L434,62");
    b += drawGate("OR", 428, 53) + wire("M472,53 L486,53 L486,68 L496,68");
    b += txt(334, 114, "C=1", { size: 10.5 }) + wire("M362,110 L486,110 L486,84 L496,84");
    b += drawGate("AND", 496, 76) + wire("M537,76 L562,76") + txt(566, 80, "X=1", { fill: NS.teal });
    return wrapSvg(600, 152, b);
  })();

  S.slide_p45_54_x = (() => {
    // x = [D + ((A+B)C)']E  (5 gates)
    let b = "";
    b += txt(160, 16, "โครงสร้าง 5 เกตตรงตามนิพจน์: x = [D + ((A+B)C)']E", { anchor: "middle", size: 11.5, fill: NS.accent });
    b += txt(12, 42, "A") + wire("M26,38 L62,38");
    b += txt(12, 66, "B") + wire("M26,62 L62,62");
    b += drawGate("OR", 58, 50) + wire("M102,50 L122,50 L122,58 L134,58");
    b += txt(12, 92, "C") + wire("M26,88 L122,88 L122,74 L134,74");
    b += drawGate("NAND", 134, 66) + wire("M183,66 L202,66 L202,76 L216,76");
    b += txt(12, 118, "D") + wire("M26,114 L202,114 L202,94 L216,94");
    b += drawGate("OR", 210, 85) + wire("M254,85 L270,85 L270,96 L284,96");
    b += txt(12, 142, "E") + wire("M26,138 L270,138 L270,112 L284,112");
    b += drawGate("AND", 284, 104) + wire("M325,104 L356,104");
    b += txt(362, 108, "x", { fill: NS.accent });
    return wrapSvg(410, 154, b);
  })();

  // ---- Topic 3.3 SVGs ----
  S.fig38_sop_pos = (() => {
    let b = "";
    // Fig 3.8a SOP
    b += txt(138, 16, "รูปที่ 3.8(a) SOP 2 ระดับ: F₁ = y' + xy + x'yz'", { anchor: "middle", size: 11, fill: NS.accent });
    b += txt(14, 42, "y'") + wire("M32,38 L166,38");
    b += txt(14, 72, "x") + wire("M32,68 L62,68");
    b += txt(14, 90, "y") + wire("M32,86 L62,86");
    b += drawGate("AND", 62, 77) + wire("M103,77 L166,77");
    b += txt(14, 114, "x'") + wire("M32,110 L62,110");
    b += txt(14, 128, "y") + wire("M32,124 L62,124");
    b += txt(14, 142, "z'") + wire("M32,138 L62,138");
    b += drawGate("AND", 62, 124) + wire("M103,124 L148,124 L148,92 L166,92");
    b += drawGate("OR", 160, 76) + wire("M204,76 L236,76") + txt(240, 80, "F₁", { fill: NS.accent });

    b += `<line x1="286" y1="12" x2="286" y2="152" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 4"/>`;

    // Fig 3.8b POS
    b += txt(445, 16, "รูปที่ 3.8(b) POS 2 ระดับ: F₂ = x(y'+z)(x'+y+z)", { anchor: "middle", size: 11, fill: NS.teal });
    b += txt(306, 42, "x") + wire("M324,38 L466,38");
    b += txt(306, 72, "y'") + wire("M324,68 L366,68");
    b += txt(306, 90, "z") + wire("M324,86 L366,86");
    b += drawGate("OR", 360, 77) + wire("M404,77 L466,77");
    b += txt(306, 114, "x'") + wire("M324,110 L366,110");
    b += txt(306, 128, "y") + wire("M324,124 L366,124");
    b += txt(306, 142, "z") + wire("M324,138 L366,138");
    b += drawGate("OR", 360, 124) + wire("M404,124 L448,124 L448,92 L466,92");
    b += drawGate("AND", 466, 76) + wire("M507,76 L538,76") + txt(542, 80, "F₂", { fill: NS.teal });
    return wrapSvg(585, 158, b);
  })();

  S.fig39_levels = (() => {
    let b = "";
    b += txt(138, 16, "รูปที่ 3.9(a) วงจร 3 ระดับ: AB + C(D+E)", { anchor: "middle", size: 11, fill: NS.rose });
    b += txt(10, 42, "A") + wire("M24,38 L88,38");
    b += txt(10, 62, "B") + wire("M24,58 L88,58");
    b += drawGate("AND", 88, 48) + wire("M129,48 L184,48 L184,64 L194,64");
    b += txt(10, 92, "C") + wire("M24,88 L120,88 L120,96 L132,96");
    b += txt(10, 116, "D") + wire("M24,112 L52,112");
    b += txt(10, 136, "E") + wire("M24,132 L52,132");
    b += drawGate("OR", 48, 122) + wire("M92,122 L120,122 L120,114 L132,114");
    b += drawGate("AND", 132, 105) + wire("M173,105 L184,105 L184,84 L194,84");
    b += drawGate("OR", 190, 74) + wire("M234,74 L262,74") + txt(266, 78, "F₃", { fill: NS.rose });

    b += `<line x1="296" y1="12" x2="296" y2="148" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 4"/>`;

    b += txt(445, 16, "รูปที่ 3.9(b) วงจร 2 ระดับ (SOP): AB + CD + CE", { anchor: "middle", size: 11, fill: NS.teal });
    b += txt(312, 40, "A") + wire("M326,36 L362,36");
    b += txt(312, 56, "B") + wire("M326,52 L362,52");
    b += drawGate("AND", 362, 44) + wire("M403,44 L444,44 L444,74 L454,74");
    b += txt(312, 82, "C") + wire("M326,78 L362,78") + dot(344, 78) + wire("M344,78 L344,116 L362,116");
    b += txt(312, 98, "D") + wire("M326,94 L362,94");
    b += drawGate("AND", 362, 86) + wire("M403,86 L454,86");
    b += txt(312, 136, "E") + wire("M326,132 L362,132");
    b += drawGate("AND", 362, 124) + wire("M403,124 L444,124 L444,98 L454,98");
    b += drawGate("OR", 450, 86) + wire("M494,86 L526,86") + txt(530, 90, "F₃", { fill: NS.teal });
    return wrapSvg(575, 152, b);
  })();

  // ---- Topic 3.4 SVGs ----
  S.fig310_74ls00 = (() => {
    let b = "";
    // DIP-14 IC Package centered (shifted down so title never overlaps top pins)
    b += txt(250, 16, "ไอซี 74LS00 — Quad 2-Input NAND Gate (DIP-14)", { anchor: "middle", size: 12.5, weight: 700, fill: NS.accent });
    b += `<rect x="135" y="42" width="230" height="172" rx="8" fill="#f8fafc" stroke="#1e293b" stroke-width="2.2"/>`;
    // Notch at left
    b += `<path d="M135,110 A16,16 0 0,1 135,146" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.8"/>`;

    // Top pins 14..8 (left to right)
    const topPins = [
      { n: 14, lbl: "Vcc (+5V)", color: NS.rose },
      { n: 13, lbl: "4B" },
      { n: 12, lbl: "4A" },
      { n: 11, lbl: "4Y" },
      { n: 10, lbl: "3B" },
      { n: 9, lbl: "3A" },
      { n: 8, lbl: "3Y" }
    ];
    topPins.forEach((p, idx) => {
      const px = 154 + idx * 32;
      b += `<rect x="${px - 8}" y="30" width="16" height="12" rx="2" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`;
      b += txt(px, 57, String(p.n), { anchor: "middle", size: 10.5, fill: p.color || NS.muted });
      b += txt(px, 70, p.lbl, { anchor: "middle", size: 9.5, fill: p.color || NS.stroke });
    });

    // Bottom pins 1..7 (left to right)
    const botPins = [
      { n: 1, lbl: "1A" },
      { n: 2, lbl: "1B" },
      { n: 3, lbl: "1Y" },
      { n: 4, lbl: "2A" },
      { n: 5, lbl: "2B" },
      { n: 6, lbl: "2Y" },
      { n: 7, lbl: "GND", color: NS.accent }
    ];
    botPins.forEach((p, idx) => {
      const px = 154 + idx * 32;
      b += `<rect x="${px - 8}" y="214" width="16" height="12" rx="2" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>`;
      b += txt(px, 206, String(p.n), { anchor: "middle", size: 10.5, fill: p.color || NS.muted });
      b += txt(px, 192, p.lbl, { anchor: "middle", size: 9.5, fill: p.color || NS.stroke });
    });

    // Mini NAND gates inside chip
    const miniNand = (cx, cy, rot = 0) => {
      return `<g transform="translate(${cx},${cy}) rotate(${rot}) scale(0.56)">${drawGate("NAND", -22, 0)}</g>`;
    };
    // Bottom-left Gate 1 (pins 1,2 -> 3)
    b += miniNand(186, 148, 0);
    b += wire("M154,180 L154,143 L174,143 M186,180 L186,154 L174,154 M198,148 L218,148 L218,180", { sw: 1.2 });
    // Bottom-right Gate 2 (pins 4,5 -> 6)
    b += miniNand(282, 148, 0);
    b += wire("M250,180 L250,143 L270,143 M282,180 L282,154 L270,154 M294,148 L314,148 L314,180", { sw: 1.2 });
    // Top-left Gate 4 (pins 12,13 -> 11)
    b += miniNand(202, 102, 0);
    b += wire("M186,74 L186,97 L190,97 M218,74 L218,88 L182,88 L182,107 L190,107 M215,102 L250,102 L250,74", { sw: 1.2 });
    // Top-right Gate 3 (pins 9,10 -> 8)
    b += miniNand(310, 102, 0);
    b += wire("M282,74 L282,97 L298,97 M314,74 L314,107 L298,107 M323,102 L346,102 L346,74", { sw: 1.2 });

    b += txt(250, 238, "แพ็กเกจมาตรฐาน: N (Plastic DIP), J (Ceramic DIP), D (SOIC Surface-Mount)", { anchor: "middle", size: 10.5, fill: NS.muted });
    return wrapSvg(500, 246, b);
  })();

  S.ieee_ansi_compare = (() => {
    let b = "";
    const cols = [
      { name: "NOT", sym: "1", bubble: true },
      { name: "AND", sym: "&", bubble: false },
      { name: "OR", sym: "≥1", bubble: false },
      { name: "NAND", sym: "&", bubble: true },
      { name: "NOR", sym: "≥1", bubble: true },
      { name: "XOR", sym: "=1", bubble: false }
    ];
    cols.forEach((c, i) => {
      const cx = 44 + i * 92;
      b += txt(cx, 16, c.name, { anchor: "middle", size: 11, fill: NS.accent });
      b += `<rect x="${cx - 18}" y="26" width="36" height="32" fill="#fff" stroke="${NS.stroke}" stroke-width="1.8"/>`;
      b += txt(cx, 46, c.sym, { anchor: "middle", size: 13, weight: 700 });
      b += wire(`M${cx - 30},35 L${cx - 18},35`);
      if (c.name !== "NOT") b += wire(`M${cx - 30},49 L${cx - 18},49`);
      if (c.bubble) {
        b += `<circle cx="${cx + 22}" cy="42" r="3.6" fill="#fff" stroke="${NS.stroke}" stroke-width="1.8"/>`;
        b += wire(`M${cx + 26},42 L${cx + 36},42`);
      } else {
        b += wire(`M${cx + 18},42 L${cx + 36},42`);
      }
    });
    return wrapSvg(560, 68, b);
  })();

  // ---- Topic 3.5 SVGs ----
  ["AND", "OR", "NOT", "BUF", "NAND", "NOR", "XOR", "XNOR"].forEach((g) => {
    S[`icon_${g.toLowerCase()}`] = gateIcon(g);
  });

  S.slide_nand_timing = timingDiagram({
    slotW: 40,
    labels: ["t₀", "t₁", "t₂", "t₃", "t₄", "t₅", "t₆"],
    signals: [
      { name: "A", bits: [1, 1, 0, 1, 0, 1], color: "#334155" },
      { name: "B", bits: [0, 1, 1, 1, 0, 0], color: "#334155" },
      { name: "X = (AB)'", bits: [1, 0, 1, 0, 1, 1], color: "#e11d48" }
    ]
  });

  S.fig312_nand_univ = (() => {
    let b = "";
    b += txt(305, 16, "เกตสากล NAND-only (รูปที่ 3.12): สร้าง NOT, AND, OR ด้วย NAND ล้วน", { anchor: "middle", size: 11.5, fill: NS.accent });
    // 1) NOT from NAND
    b += txt(76, 36, "1) NOT: A' = (A·A)'", { anchor: "middle", size: 10.5, fill: NS.muted });
    b += txt(10, 72, "A") + wire("M22,68 L40,68 M40,60 L40,76 M40,60 L54,60 M40,76 L54,76") + dot(40, 68);
    b += drawGate("NAND", 54, 68) + wire("M103,68 L128,68") + txt(132, 72, "A'", { size: 11, fill: NS.accent });
    // 2) AND from NAND
    b += txt(280, 36, "2) AND: AB = ((AB)')'", { anchor: "middle", size: 10.5, fill: NS.muted });
    b += txt(176, 62, "A") + wire("M188,58 L206,58");
    b += txt(176, 80, "B") + wire("M188,76 L206,76");
    b += drawGate("NAND", 206, 67) + wire("M255,67 L274,67 M274,59 L274,75 M274,59 L286,59 M274,75 L286,75") + dot(274, 67);
    b += drawGate("NAND", 286, 67) + wire("M335,67 L356,67") + txt(360, 71, "AB", { size: 11, fill: NS.accent });
    // 3) OR from NAND (DeMorgan: (A'B')')
    b += txt(505, 36, "3) OR: A+B = (A'·B')'", { anchor: "middle", size: 10.5, fill: NS.muted });
    b += txt(396, 64, "A") + wire("M408,60 L420,60 M420,53 L420,67 M420,53 L428,53 M420,67 L428,67");
    b += drawGate("NAND", 428, 60) + wire("M477,60 L494,60 L494,76 L506,76");
    b += txt(396, 110, "B") + wire("M408,106 L420,106 M420,99 L420,113 M420,99 L428,99 M420,113 L428,113");
    b += drawGate("NAND", 428, 106) + wire("M477,106 L494,106 L494,92 L506,92");
    b += drawGate("NAND", 506, 84) + wire("M555,84 L574,84") + txt(578, 88, "A+B", { size: 11, fill: NS.accent });
    return wrapSvg(620, 132, b);
  })();

  S.fig313_nor_univ = (() => {
    let b = "";
    b += txt(305, 16, "เกตสากล NOR-only (รูปที่ 3.13): สร้าง NOT, OR, AND ด้วย NOR ล้วน", { anchor: "middle", size: 11.5, fill: NS.teal });
    // 1) NOT from NOR
    b += txt(76, 36, "1) NOT: A' = (A+A)'", { anchor: "middle", size: 10.5, fill: NS.muted });
    b += txt(10, 72, "A") + wire("M22,68 L40,68 M40,60 L40,76 M40,60 L56,60 M40,76 L56,76") + dot(40, 68);
    b += drawGate("NOR", 52, 68) + wire("M104,68 L128,68") + txt(132, 72, "A'", { size: 11, fill: NS.teal });
    // 2) OR from NOR
    b += txt(280, 36, "2) OR: A+B = ((A+B)')'", { anchor: "middle", size: 10.5, fill: NS.muted });
    b += txt(176, 62, "A") + wire("M188,58 L210,58");
    b += txt(176, 80, "B") + wire("M188,76 L210,76");
    b += drawGate("NOR", 204, 67) + wire("M256,67 L274,67 M274,59 L274,75 M274,59 L288,59 M274,75 L288,75") + dot(274, 67);
    b += drawGate("NOR", 284, 67) + wire("M336,67 L356,67") + txt(360, 71, "A+B", { size: 11, fill: NS.teal });
    // 3) AND from NOR (DeMorgan: (A'+B')')
    b += txt(505, 36, "3) AND: AB = (A'+B')'", { anchor: "middle", size: 10.5, fill: NS.muted });
    b += txt(396, 64, "A") + wire("M408,60 L420,60 M420,53 L420,67 M420,53 L430,53 M420,67 L430,67");
    b += drawGate("NOR", 426, 60) + wire("M478,60 L494,60 L494,76 L508,76");
    b += txt(396, 110, "B") + wire("M408,106 L420,106 M420,99 L420,113 M420,99 L430,99 M420,113 L430,113");
    b += drawGate("NOR", 426, 106) + wire("M478,106 L494,106 L494,92 L508,92");
    b += drawGate("NOR", 504, 84) + wire("M556,84 L574,84") + txt(578, 88, "AB", { size: 11, fill: NS.teal });
    return wrapSvg(620, 132, b);
  })();

  S.ex313_nand = (() => {
    let b = "";
    b += txt(138, 16, "(ก) X = A + B + C = (A'B'C')' (4 NAND)", { anchor: "middle", size: 11, fill: NS.accent });
    ["A", "B", "C"].forEach((lbl, idx) => {
      const cy = 44 + idx * 42;
      b += txt(10, cy + 4, lbl) + wire(`M24,${cy} L42,${cy} M42,${cy - 7} L42,${cy + 7} M42,${cy - 7} L54,${cy - 7} M42,${cy + 7} L54,${cy + 7}`) + dot(42, cy);
      b += drawGate("NAND", 54, cy);
    });
    b += wire("M103,44 L144,44 L144,76 L158,76");
    b += wire("M103,86 L158,86");
    b += wire("M103,128 L144,128 L144,96 L158,96");
    b += drawGate("NAND", 158, 86) + wire("M207,86 L246,86") + txt(250, 90, "X", { fill: NS.accent });

    b += `<line x1="290" y1="12" x2="290" y2="148" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 4"/>`;

    b += txt(435, 16, "(ข) X = ABC = ((ABC)')' (2 NAND)", { anchor: "middle", size: 11, fill: NS.teal });
    b += txt(314, 70, "A") + wire("M328,66 L362,66");
    b += txt(314, 88, "B") + wire("M328,84 L362,84");
    b += txt(314, 106, "C") + wire("M328,102 L362,102");
    b += drawGate("NAND", 362, 84) + wire("M411,84 L434,84 M434,76 L434,92 M434,76 L448,76 M434,92 L448,92") + dot(434, 84);
    b += drawGate("NAND", 448, 84) + wire("M497,84 L536,84") + txt(540, 88, "X = ABC", { fill: NS.teal });
    return wrapSvg(600, 154, b);
  })();

  S.ex314_nor = (() => {
    let b = "";
    b += txt(240, 16, "วงจร NOR ที่ลดรูปแล้ว (7 ตัว): X = AC + BC' = ((A'+C')' + (B'+C)')", { anchor: "middle", size: 11.5, fill: NS.teal });
    // Top inverters A', C'
    b += txt(12, 42, "A") + wire("M26,38 L42,38 M42,31 L42,45 M42,31 L54,31 M42,45 L54,45") + dot(42, 38) + drawGate("NOR", 50, 38);
    b += txt(12, 82, "C") + wire("M26,78 L42,78 M42,71 L42,85 M42,71 L54,71 M42,85 L54,85") + dot(42, 78) + drawGate("NOR", 50, 78);
    b += dot(34, 78) + wire("M34,78 L34,154 L132,154"); // C directly to bottom NOR
    b += txt(12, 124, "B") + wire("M26,120 L42,120 M42,113 L42,127 M42,113 L54,113 M42,127 L54,127") + dot(42, 120) + drawGate("NOR", 50, 120);
    // NOR1 (A'+C')' = AC
    b += wire("M102,38 L132,38 M102,78 L116,78 L116,54 L132,54");
    b += drawGate("NOR", 128, 46) + wire("M180,46 L208,46 L208,78 L224,78");
    b += txt(186, 36, "AC", { size: 10.5, fill: NS.muted });
    // NOR2 (B'+C)' = BC'
    b += wire("M102,120 L118,120 L118,136 L132,136");
    b += drawGate("NOR", 128, 144) + wire("M180,144 L208,144 L208,96 L224,96");
    b += txt(186, 158, "BC'", { size: 10.5, fill: NS.muted });
    // Output OR from 2 NORs
    b += drawGate("NOR", 220, 87) + wire("M272,87 L292,87 M292,79 L292,95 M292,79 L304,79 M292,95 L304,95") + dot(292, 87);
    b += drawGate("NOR", 300, 87) + wire("M352,87 L382,87") + txt(386, 91, "X = AC + BC'", { fill: NS.teal });
    return wrapSvg(490, 174, b);
  })();

  S.slide_xor_6nor = (() => {
    let b = "";
    b += txt(230, 16, "วงจร XOR ด้วย NOR ล้วน (6 ตัว): Y = ((A + B')' + (A' + B)')' = A'B + AB'", { anchor: "middle", size: 11.5, fill: NS.accent });
    b += txt(12, 44, "A") + wire("M26,40 L52,40 M52,33 L52,47 M52,33 L64,33 M52,47 L64,47") + dot(52, 40) + drawGate("NOR", 60, 40);
    b += dot(38, 40) + wire("M38,40 L38,122 L140,122");
    b += txt(12, 92, "B") + wire("M26,88 L52,88 M52,81 L52,95 M52,81 L64,81 M52,95 L64,95") + dot(52, 88) + drawGate("NOR", 60, 88);
    b += dot(44, 88) + wire("M44,88 L44,58 L140,58");
    // Top NOR: (A'+B)' = AB'
    b += wire("M112,40 L140,40") + drawGate("NOR", 136, 49) + wire("M188,49 L212,49 L212,72 L226,72");
    // Bot NOR: (A+B')' = A'B
    b += wire("M112,88 L124,88 L124,138 L140,138") + drawGate("NOR", 136, 130) + wire("M188,130 L212,130 L212,88 L226,88");
    // Output OR via 2 NORs
    b += drawGate("NOR", 222, 80) + wire("M274,80 L294,80 M294,72 L294,88 M294,72 L306,72 M294,88 L306,88") + dot(294, 80);
    b += drawGate("NOR", 302, 80) + wire("M354,80 L384,80") + txt(388, 84, "Y = A ⊕ B", { fill: NS.accent });
    return wrapSvg(475, 160, b);
  })();

  S.slide_xor_5nand = (() => {
    let b = "";
    b += txt(230, 16, "โจทย์สไลด์ p.93 (Exercises 3.1): วงจร XOR ด้วย NAND Gate 5 ตัว", { anchor: "middle", size: 11.5, fill: NS.accent });
    // Inputs A, B
    b += txt(12, 42, "A") + wire("M26,38 L52,38 M52,31 L52,45 M52,31 L64,31 M52,45 L64,45") + dot(52, 38) + drawGate("NAND", 64, 38);
    b += dot(38, 38) + wire("M38,38 L38,128 L142,128");
    b += txt(12, 92, "B") + wire("M26,88 L52,88 M52,81 L52,95 M52,81 L64,81 M52,95 L64,95") + dot(52, 88) + drawGate("NAND", 64, 88);
    b += dot(44, 88) + wire("M44,88 L44,56 L142,56");
    // NAND top: (A'B)'
    b += wire("M113,38 L142,38") + drawGate("NAND", 142, 47) + wire("M191,47 L218,47 L218,74 L234,74");
    b += txt(198, 38, "(A'B)'", { size: 10, fill: NS.muted });
    // NAND bot: (AB')'
    b += wire("M113,88 L128,88 L128,112 L142,112") + drawGate("NAND", 142, 120) + wire("M191,120 L218,120 L218,92 L234,92");
    b += txt(198, 134, "(AB')'", { size: 10, fill: NS.muted });
    // Final NAND
    b += drawGate("NAND", 234, 83) + wire("M283,83 L318,83") + txt(324, 87, "Y = A'B + AB' = A ⊕ B", { fill: NS.accent });
    return wrapSvg(465, 152, b);
  })();

  S.slide_ex32_nand = (() => {
    let b = "";
    b += txt(210, 16, "แบบ NAND ล้วน (4 ตัว): F = x'z + xy = ((x'z)'(xy)')'", { anchor: "middle", size: 11.5, fill: NS.accent });
    b += txt(12, 42, "x") + wire("M24,38 L50,38 M50,31 L50,45 M50,31 L62,31 M50,45 L62,45") + dot(50, 38) + drawGate("NAND", 62, 38);
    b += dot(36, 38) + wire("M36,38 L36,112 L134,112");
    b += txt(12, 74, "z") + wire("M24,70 L120,70 L120,56 L134,56");
    b += wire("M111,38 L134,38") + drawGate("NAND", 134, 47) + wire("M183,47 L210,47 L210,74 L226,74");
    b += txt(188, 38, "(x'z)'", { size: 10, fill: NS.muted });
    b += txt(12, 132, "y") + wire("M24,128 L134,128");
    b += drawGate("NAND", 134, 120) + wire("M183,120 L210,120 L210,92 L226,92");
    b += txt(188, 134, "(xy)'", { size: 10, fill: NS.muted });
    b += drawGate("NAND", 226, 83) + wire("M275,83 L312,83") + txt(318, 87, "F = x'z + xy", { fill: NS.accent });
    return wrapSvg(420, 150, b);
  })();

  S.slide_ex32_nor = (() => {
    let b = "";
    b += txt(245, 16, "แบบ NOR ล้วน (7 ตัว): F = (x+z')' + (x'+y')'", { anchor: "middle", size: 11.5, fill: NS.teal });
    // x direct + x' inverter
    b += txt(12, 42, "x") + wire("M24,38 L132,38");
    b += dot(36, 38) + wire("M36,38 L36,80 L50,80 M50,73 L50,87 M50,73 L62,73 M50,87 L62,87") + dot(50, 80) + drawGate("NOR", 58, 80);
    // z' inverter
    b += txt(12, 122, "z") + wire("M24,118 L50,118 M50,111 L50,125 M50,111 L62,111 M50,125 L62,125") + dot(50, 118) + drawGate("NOR", 58, 118);
    // y' inverter
    b += txt(12, 164, "y") + wire("M24,160 L50,160 M50,153 L50,167 M50,153 L62,153 M50,167 L62,167") + dot(50, 160) + drawGate("NOR", 58, 160);
    // Top NOR: (x + z')' = x'z
    b += wire("M110,118 L122,118 L122,54 L132,54");
    b += drawGate("NOR", 128, 46) + wire("M180,46 L208,46 L208,82 L224,82");
    b += txt(185, 36, "x'z", { size: 10.5, fill: NS.muted });
    // Bot NOR: (x' + y')' = xy
    b += wire("M110,80 L118,80 L118,136 L132,136 M110,160 L122,160 L122,152 L132,152");
    b += drawGate("NOR", 128, 144) + wire("M180,144 L208,144 L208,100 L224,100");
    b += txt(185, 158, "xy", { size: 10.5, fill: NS.muted });
    // Output OR via 2 NORs
    b += drawGate("NOR", 220, 91) + wire("M272,91 L292,91 M292,83 L292,99 M292,83 L304,83 M292,99 L304,99") + dot(292, 91);
    b += drawGate("NOR", 300, 91) + wire("M352,91 L384,91") + txt(388, 95, "F = x'z + xy", { fill: NS.teal });
    return wrapSvg(490, 182, b);
  })();

  // ---- Topic 3.6 SVGs ----
  S.fig315_non_assoc = (() => {
    let b = "";
    b += txt(145, 16, "รูปที่ 3.15: ต่อ NOR แบบเรียงต่อ ❌ ไม่ใช่ NOR 3 อินพุต", { anchor: "middle", size: 11, fill: NS.rose });
    b += txt(10, 44, "x") + wire("M24,40 L52,40");
    b += txt(10, 62, "y") + wire("M24,58 L52,58");
    b += drawGate("NOR", 48, 49) + wire("M100,49 L130,49 L130,62 L144,62");
    b += txt(108, 38, "(x+y)'", { size: 10.5, fill: NS.muted });
    b += txt(10, 92, "z") + wire("M24,88 L130,88 L130,78 L144,78");
    b += drawGate("NOR", 140, 70) + wire("M192,70 L214,70");
    b += txt(218, 74, "(x+y)z' ≠ (x+y+z)'", { size: 11, fill: NS.rose });

    b += `<line x1="322" y1="12" x2="322" y2="112" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 4"/>`;
    b += txt(455, 16, "รูปที่ 3.17: เกตที่ขยายอินพุตได้ (AND/OR/XOR)", { anchor: "middle", size: 11, fill: NS.teal });
    b += txt(338, 44, "x") + wire("M352,40 L376,40");
    b += txt(338, 62, "y") + wire("M352,58 L376,58");
    b += drawGate("XOR", 374, 49) + wire("M418,49 L444,49 L444,62 L458,62");
    b += txt(338, 92, "z") + wire("M352,88 L444,88 L444,78 L458,78");
    b += drawGate("XOR", 456, 70) + wire("M500,70 L524,70") + txt(528, 74, "x ⊕ y ⊕ z", { size: 11, fill: NS.teal });
    return wrapSvg(600, 118, b);
  })();

  S.fig319_parity_gen = (() => {
    let b = "";
    b += txt(240, 16, "รูปที่ 3.19: วงจรสร้างบิตพาริตี้คี่ (8-bit Odd Parity Generator) เช่น 'A' = 100 0001 → 1100 0001", { anchor: "middle", size: 11, fill: NS.accent });
    b += `<rect x="20" y="34" width="110" height="122" rx="6" fill="#f8fafc" stroke="#1e293b" stroke-width="1.8"/>`;
    b += txt(75, 52, "7-Bit ASCII Reg", { anchor: "middle", size: 10.5, fill: NS.muted });
    const bits = ["1 (b₆)", "0 (b₅)", "0 (b₄)", "0 (b₃)", "0 (b₂)", "0 (b₁)", "1 (b₀)"];
    bits.forEach((lbl, idx) => {
      const y = 68 + idx * 13;
      b += txt(75, y, lbl, { anchor: "middle", size: 10, mono: true });
      b += wire(`M130,${y - 3} L196,${y - 3}`);
    });
    // Tall multi-input XOR
    b += `<path d="M188,52 Q200,104 188,156" fill="none" stroke="${NS.stroke}" stroke-width="2"/>`;
    b += `<path d="M196,52 Q208,104 196,156 L216,156 Q242,156 254,104 Q242,52 216,52 Z" fill="#fff" stroke="${NS.stroke}" stroke-width="2"/>`;
    b += txt(222, 108, "XOR", { anchor: "middle", size: 10.5 });
    b += wire("M254,104 L286,104") + txt(270, 96, "0", { anchor: "middle", size: 11, fill: NS.muted });
    b += drawGate("NOT", 286, 104) + wire("M320,104 L366,104");
    b += txt(372, 100, "P = 1 (Odd Parity Bit)", { fill: NS.accent, size: 11.5 });
    b += txt(372, 118, "รวมทั้งหมด = 1100 0001 (มี 1 อยู่ 3 ตัว = คี่)", { fill: NS.teal, size: 10.5 });
    return wrapSvg(580, 172, b);
  })();

  S.fig320_ctrl_inv = (() => {
    let b = "";
    b += txt(190, 16, "รูปที่ 3.20: 4-Bit Controlled Inverter (X=0 → Y=A, X=1 → Y=A')", { anchor: "middle", size: 11.5, fill: NS.accent });
    b += txt(16, 40, "Control X") + wire("M74,36 L98,36 L98,176") + dot(98, 36);
    for (let i = 0; i < 4; i++) {
      const cy = 58 + i * 38;
      const bitIdx = 3 - i;
      b += txt(30, cy - 4, `A${bitIdx}`) + wire(`M48,${cy - 8} L126,${cy - 8}`);
      b += wire(`M98,${cy + 8} L126,${cy + 8}`) + (i < 3 ? dot(98, cy + 8) : "");
      b += drawGate("XOR", 124, cy) + wire(`M168,${cy} L204,${cy}`);
      b += txt(210, cy + 4, `Y${bitIdx} = A${bitIdx} ⊕ X`, { fill: NS.teal, size: 11.5 });
    }
    return wrapSvg(350, 198, b);
  })();

  // ---- Exercise 3.7 & 3.8 SVGs ----
  S.ex37_circuits = (() => {
    let b = "";
    // 3.7.1: BC' + AB + ACD
    b += txt(95, 16, "3.7.1: BC' + AB + ACD", { anchor: "middle", size: 11, fill: NS.accent });
    b += txt(6, 40, "B") + wire("M18,36 L54,36");
    b += txt(6, 56, "C'") + wire("M18,52 L54,52");
    b += drawGate("AND", 54, 44) + wire("M95,44 L118,44 L118,68 L130,68");
    b += txt(6, 78, "A") + wire("M18,74 L54,74");
    b += txt(6, 94, "B") + wire("M18,90 L54,90");
    b += drawGate("AND", 54, 82) + wire("M95,82 L130,82");
    b += txt(6, 114, "A") + wire("M18,110 L54,110");
    b += txt(6, 126, "C") + wire("M18,122 L54,122");
    b += txt(6, 138, "D") + wire("M18,134 L54,134");
    b += drawGate("AND", 54, 122) + wire("M95,122 L118,122 L118,94 L130,94");
    b += drawGate("OR", 126, 82) + wire("M170,82 L188,82");

    b += `<line x1="200" y1="10" x2="200" y2="148" stroke="#cbd5e1" stroke-dasharray="4 4"/>`;

    // 3.7.2: (A+B)(C+D)(A'+B+D)
    b += txt(300, 16, "3.7.2: (A+B)(C+D)(A'+B+D)", { anchor: "middle", size: 11, fill: NS.accent });
    b += txt(210, 40, "A") + wire("M222,36 L254,36");
    b += txt(210, 56, "B") + wire("M222,52 L254,52");
    b += drawGate("OR", 250, 44) + wire("M294,44 L318,44 L318,68 L330,68");
    b += txt(210, 78, "C") + wire("M222,74 L254,74");
    b += txt(210, 94, "D") + wire("M222,90 L254,90");
    b += drawGate("OR", 250, 82) + wire("M294,82 L330,82");
    b += txt(208, 114, "A'") + wire("M222,110 L254,110");
    b += txt(210, 126, "B") + wire("M222,122 L254,122");
    b += txt(210, 138, "D") + wire("M222,134 L254,134");
    b += drawGate("OR", 250, 122) + wire("M294,122 L318,122 L318,94 L330,94");
    b += drawGate("AND", 330, 82) + wire("M371,82 L390,82");

    b += `<line x1="402" y1="10" x2="402" y2="148" stroke="#cbd5e1" stroke-dasharray="4 4"/>`;

    // 3.7.3: (AB + A'B')(CD' + C'D)
    b += txt(525, 16, "3.7.3: (AB+A'B')(CD'+C'D)", { anchor: "middle", size: 11, fill: NS.accent });
    b += txt(410, 38, "A,B") + wire("M432,34 L454,34") + drawGate("AND", 454, 40);
    b += txt(410, 62, "A',B'") + wire("M432,58 L454,58") + drawGate("AND", 454, 62);
    b += wire("M495,40 L514,40 M495,62 L514,62") + drawGate("OR", 510, 51) + wire("M554,51 L574,51 L574,76 L584,76");
    b += txt(410, 98, "C,D'") + wire("M432,94 L454,94") + drawGate("AND", 454, 98);
    b += txt(410, 124, "C',D") + wire("M432,120 L454,120") + drawGate("AND", 454, 122);
    b += wire("M495,98 L514,98 M495,122 L514,122") + drawGate("OR", 510, 110) + wire("M554,110 L574,110 L574,90 L584,90");
    b += drawGate("AND", 584, 83) + wire("M625,83 L640,83");
    return wrapSvg(652, 152, b);
  })();

  S.ex37_1 = (() => {
    let b = "";
    b += txt(155, 16, "3.7.1) BC' + AB + ACD (ไม่ลดรูป)", { anchor: "middle", size: 11.5, fill: NS.accent });
    b += txt(12, 42, "B") + wire("M26,38 L104,38");
    b += txt(12, 66, "C") + wire("M26,62 L44,62") + drawGate("NOT", 44, 62) + wire("M78,62 L104,62");
    b += dot(34, 62) + wire("M34,62 L34,126 L104,126");
    b += txt(90, 56, "C'", { size: 10, fill: NS.rose });
    b += drawGate("AND", 104, 50) + wire("M145,50 L176,50 L176,78 L192,78");
    b += txt(12, 86, "A") + wire("M26,82 L104,82");
    b += dot(38, 38) + wire("M38,38 L38,98 L104,98");
    b += drawGate("AND", 104, 90) + wire("M145,90 L192,90");
    b += dot(42, 82) + wire("M42,82 L42,114 L104,114");
    b += txt(12, 142, "D") + wire("M26,138 L104,138");
    b += drawGate("AND", 104, 126) + wire("M145,126 L176,126 L176,102 L192,102");
    b += drawGate("OR", 188, 90) + wire("M232,90 L268,90") + txt(274, 94, "F = BC' + AB + ACD", { fill: NS.accent });
    return wrapSvg(410, 156, b);
  })();

  S.ex37_2 = (() => {
    let b = "";
    b += txt(165, 16, "3.7.2) (A + B)(C + D)(A' + B + D) (ไม่ลดรูป)", { anchor: "middle", size: 11.5, fill: NS.accent });
    b += txt(12, 42, "A") + wire("M26,38 L104,38");
    b += dot(34, 38) + wire("M34,38 L34,118 L48,118") + drawGate("NOT", 48, 118) + wire("M82,118 L104,118");
    b += txt(92, 112, "A'", { size: 10, fill: NS.rose });
    b += txt(12, 58, "B") + wire("M26,54 L104,54");
    b += dot(40, 54) + wire("M40,54 L40,130 L104,130");
    b += drawGate("OR", 100, 46) + wire("M144,46 L176,46 L176,78 L190,78");
    b += txt(12, 82, "C") + wire("M26,78 L104,78");
    b += txt(12, 98, "D") + wire("M26,94 L104,94");
    b += dot(44, 94) + wire("M44,94 L44,142 L104,142");
    b += drawGate("OR", 100, 86) + wire("M144,86 L190,86");
    b += drawGate("OR", 100, 130) + wire("M144,130 L176,130 L176,98 L190,98");
    b += drawGate("AND", 190, 88) + wire("M231,88 L266,88") + txt(272, 92, "F = (A+B)(C+D)(A'+B+D)", { fill: NS.accent });
    return wrapSvg(445, 158, b);
  })();

  S.ex37_3 = (() => {
    let b = "";
    b += txt(190, 16, "3.7.3) (AB + A'B')(CD' + C'D) (ไม่ลดรูป)", { anchor: "middle", size: 11.5, fill: NS.accent });
    b += txt(10, 42, "A, B") + wire("M34,38 L100,38");
    b += txt(10, 66, "A', B'") + wire("M38,62 L100,62");
    b += drawGate("AND", 100, 38) + wire("M141,38 L164,38 L164,46 L176,46");
    b += drawGate("AND", 100, 66) + wire("M141,66 L164,66 L164,58 L176,58");
    b += drawGate("OR", 172, 52) + wire("M216,52 L242,52 L242,78 L256,78");
    b += txt(146, 33, "AB", { size: 9.5, fill: NS.muted });
    b += txt(146, 78, "A'B'", { size: 9.5, fill: NS.muted });

    b += txt(10, 108, "C, D'") + wire("M38,104 L100,104");
    b += txt(10, 134, "C', D") + wire("M38,130 L100,130");
    b += drawGate("AND", 100, 104) + wire("M141,104 L164,104 L164,112 L176,112");
    b += drawGate("AND", 100, 130) + wire("M141,130 L164,130 L164,124 L176,124");
    b += drawGate("OR", 172, 118) + wire("M216,118 L242,118 L242,92 L256,92");
    b += txt(146, 98, "CD'", { size: 9.5, fill: NS.muted });
    b += txt(146, 144, "C'D", { size: 9.5, fill: NS.muted });

    b += drawGate("AND", 256, 85) + wire("M297,85 L326,85") + txt(332, 89, "F = (AB+A'B')(CD'+C'D)", { fill: NS.accent });
    return wrapSvg(500, 158, b);
  })();

  S.ex38_latch = (() => {
    let b = "";
    b += txt(245, 16, "แบบฝึกหัด 3.8: วงจร Bistable SR Latch (แหล่งจ่าย 9V, NAND IC 4011B)", { anchor: "middle", size: 12, fill: NS.accent });
    // 9V rail
    b += wire("M40,34 L420,34", { stroke: NS.rose, sw: 2 }) + txt(26, 38, "9V", { fill: NS.rose, size: 11.5, weight: 700 });
    // Pull-up R1 (SW1 Set)
    b += wire("M80,34 L80,48") + `<rect x="74" y="48" width="12" height="24" fill="#fff" stroke="#334155" stroke-width="1.5"/>` + txt(64, 62, "R1 100K", { anchor: "end", size: 9.5, fill: NS.muted });
    b += wire("M80,72 L80,104") + dot(80, 90) + wire("M80,90 L166,90");
    b += `<circle cx="80" cy="108" r="3" fill="#fff" stroke="#1e293b"/>` + `<circle cx="80" cy="126" r="3" fill="#fff" stroke="#1e293b"/>` + wire("M72,108 L72,126", { stroke: NS.accent, sw: 2 });
    b += txt(62, 120, "Set SW1", { anchor: "end", size: 10, fill: NS.accent });
    b += wire("M80,129 L80,142");

    // Pull-up R2 (SW2 Reset)
    b += wire("M124,34 L124,48") + `<rect x="118" y="48" width="12" height="24" fill="#fff" stroke="#334155" stroke-width="1.5"/>` + txt(138, 62, "R2 100K", { size: 9.5, fill: NS.muted });
    b += wire("M124,72 L124,166") + dot(124, 166) + wire("M124,166 L166,166");
    b += `<circle cx="124" cy="182" r="3" fill="#fff" stroke="#1e293b"/>` + `<circle cx="124" cy="200" r="3" fill="#fff" stroke="#1e293b"/>` + wire("M116,182 L116,200", { stroke: NS.teal, sw: 2 });
    b += txt(110, 195, "Reset SW2", { anchor: "end", size: 10, fill: NS.teal });
    b += wire("M124,203 L124,214");

    // GND rail
    b += wire("M55,142 L95,142 M55,214 L145,214", { stroke: "#64748b", sw: 1.8 });
    b += txt(42, 146, "0V", { size: 10, fill: NS.muted }) + txt(42, 218, "0V", { size: 10, fill: NS.muted });

    // Top NAND (IC1 4011B) & Bot NAND (IC2 4011B)
    b += drawGate("NAND", 166, 98, { tag: "IC1" }) + wire("M215,98 L312,98");
    b += txt(188, 76, "IC1 4011B", { anchor: "middle", size: 9.5, fill: NS.muted });
    b += drawGate("NAND", 166, 158, { tag: "IC2" }) + wire("M215,158 L312,158");
    b += txt(188, 187, "IC2 4011B", { anchor: "middle", size: 9.5, fill: NS.muted });

    // Cross-coupling wires
    b += dot(246, 98) + wire("M246,98 L246,120 L150,138 L150,150 L166,150");
    b += dot(260, 158) + wire("M260,158 L260,136 L150,118 L150,106 L166,106");

    // Outputs Q, Q' + R3/R4 680Ω + LEDs D1, D2 to 0V
    b += txt(285, 92, "Q", { size: 11.5, fill: NS.accent });
    b += `<rect x="312" y="92" width="26" height="12" fill="#fff" stroke="#334155" stroke-width="1.4"/>` + txt(325, 86, "R3 680Ω", { anchor: "middle", size: 9.5, fill: NS.muted });
    b += wire("M338,98 L358,98") + `<polygon points="358,90 374,98 358,106" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>` + wire("M374,90 L374,106 M374,98 L398,98 L398,116");
    b += txt(396, 86, "D1 (Q)", { size: 10.5, fill: NS.accent });

    b += txt(285, 152, "Q'", { size: 11.5, fill: NS.teal });
    b += `<rect x="312" y="152" width="26" height="12" fill="#fff" stroke="#334155" stroke-width="1.4"/>` + txt(325, 146, "R4 680Ω", { anchor: "middle", size: 9.5, fill: NS.muted });
    b += wire("M338,158 L358,158") + `<polygon points="358,150 374,158 358,166" fill="#fecdd3" stroke="#e11d48" stroke-width="1.5"/>` + wire("M374,150 L374,166 M374,158 L398,158 L398,176");
    b += txt(396, 146, "D2 (Q')", { size: 10.5, fill: NS.rose });
    b += wire("M386,116 L410,116 M386,176 L410,176") + txt(414, 120, "0V", { size: 9.5, fill: NS.muted }) + txt(414, 180, "0V", { size: 9.5, fill: NS.muted });

    return wrapSvg(490, 224, b);
  })();

  window.DIGITAL_SVGS = S;
})();

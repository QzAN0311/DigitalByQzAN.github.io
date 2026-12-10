(() => {
  // DigitalSheet Studio — Chapter 4 Vector SVG K-Maps, Gates, Timing & Parity Circuits
  const B = window.DIGITAL_SVG_BUILDERS || {};
  const S = window.DIGITAL_SVGS || {};
  const { drawGate, wire, dot, txt, wrapSvg, timingDiagram, NS } = B;

  const LOOP_PALETTE = [
    { stroke: "#2563eb", fill: "rgba(37, 99, 235, 0.13)", text: "#1d4ed8" },
    { stroke: "#0d9488", fill: "rgba(13, 148, 136, 0.13)", text: "#0f766e" },
    { stroke: "#d97706", fill: "rgba(217, 119, 6, 0.13)", text: "#b45309" },
    { stroke: "#e11d48", fill: "rgba(225, 29, 72, 0.12)", text: "#be123c" },
    { stroke: "#7c3aed", fill: "rgba(124, 58, 237, 0.12)", text: "#6d28d9" }
  ];

  // Gate with input inversion bubbles (Invert-OR for NAND, Invert-AND for NOR)
  function drawGateInvIn(type, lx, cy, opts = {}) {
    const stroke = opts.stroke || NS.stroke;
    const fill = opts.fill || NS.fillGate;
    const sw = opts.sw || 2;
    const top = cy - 17;
    const bot = cy + 17;
    const bTop = cy - 9;
    const bBot = cy + 9;
    if (type === "INV_OR") {
      return (
        `<path d="M${lx + 6},${top} Q${lx + 15},${cy} ${lx + 6},${bot} L${lx + 18},${bot} Q${lx + 36},${bot} ${lx + 46},${cy} Q${lx + 36},${top} ${lx + 18},${top} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>` +
        `<circle cx="${lx + 3}" cy="${bTop}" r="3.6" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>` +
        `<circle cx="${lx + 3}" cy="${bBot}" r="3.6" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
      );
    }
    if (type === "INV_AND") {
      return (
        `<path d="M${lx + 5},${top} L${lx + 27},${top} A17,17 0 0,1 ${lx + 27},${bot} L${lx + 5},${bot} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>` +
        `<circle cx="${lx + 1}" cy="${bTop}" r="3.6" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>` +
        `<circle cx="${lx + 1}" cy="${bBot}" r="3.6" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
      );
    }
    return drawGate(type, lx, cy, opts);
  }

  /**
   * Parametric K-Map Builder (returns { body, w, h } or wrapped SVG when returnRaw !== true)
   * cfg: {
   *   vars: 2|3|4, rowLabel, colLabel, rowCodes, colCodes,
   *   title, caption, cellW, cellH, offsetX, offsetY,
   *   values: [] (indexed by minterm 0..2^n-1 OR row-major if rowMajor:true),
   *   exprs: [] (optional custom text per cell instead of value),
   *   showMinterms: boolean, mintermBase: 0,
   *   zeroAsBlank: true,
   *   loops: [{ r1, c1, r2, c2, wrapCols, wrapRows, corners, colorIdx, inset, label, dashed }],
   *   hideLegend: boolean
   * }
   */
  function buildKmapInner(cfg) {
    const vars = cfg.vars || 4;
    const rows = vars === 2 ? 2 : vars === 3 ? 2 : 4;
    const cols = vars === 2 ? 2 : 4;
    const rowCode = rows === 2 ? [0, 1] : [0, 1, 3, 2];
    const colCode = cols === 2 ? [0, 1] : [0, 1, 3, 2];
    const rowLabels = cfg.rowCodes || (rows === 2 ? ["0", "1"] : ["00", "01", "11", "10"]);
    const colLabels = cfg.colCodes || (cols === 2 ? ["0", "1"] : ["00", "01", "11", "10"]);
    const cw = cfg.cellW || (cfg.exprs ? 54 : 40);
    const ch = cfg.cellH || (cfg.exprs ? 38 : 34);
    const baseGx = cfg.gx !== undefined ? cfg.gx : 58;
    const gy = cfg.gy !== undefined ? cfg.gy : (cfg.title ? 48 : 34);
    const base = cfg.mintermBase || 0;
    const gw = cols * cw;
    const gh = rows * ch;
    const estTitleW = cfg.title ? cfg.title.length * 6.8 + 26 : 0;
    const minNeededHalf = estTitleW / 2 - gw / 2;
    const gx = Math.max(baseGx, Math.ceil(minNeededHalf));
    const rightPad = Math.max(22, Math.ceil(minNeededHalf));

    let b = "";
    if (cfg.title) {
      b += txt(gx + gw / 2, 16, cfg.title, { anchor: "middle", size: 11.5, weight: 700, fill: NS.accent });
    }

    // Diagonal axis label
    b += wire(`M${gx - 24},${gy - 22} L${gx},${gy}`, { stroke: "#475569", sw: 1.4 });
    b += txt(gx - 24, gy - 4, cfg.rowLabel || "AB", { anchor: "end", size: 11, weight: 700, fill: NS.stroke, italic: true });
    b += txt(gx - 4, gy - 17, cfg.colLabel || "CD", { anchor: "start", size: 11, weight: 700, fill: NS.stroke, italic: true });

    // Header Gray codes
    for (let c = 0; c < cols; c++) {
      b += txt(gx + c * cw + cw / 2, gy - 6, colLabels[c], { anchor: "middle", size: 11, weight: 700, fill: "#334155", mono: true });
    }
    for (let r = 0; r < rows; r++) {
      b += txt(gx - 7, gy + r * ch + ch / 2 + 4, rowLabels[r], { anchor: "end", size: 11, weight: 700, fill: "#334155", mono: true });
    }

    // Background + grid
    b += `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="#ffffff" stroke="#1e293b" stroke-width="1.8"/>`;
    for (let c = 1; c < cols; c++) {
      b += `<line x1="${gx + c * cw}" y1="${gy}" x2="${gx + c * cw}" y2="${gy + gh}" stroke="#94a3b8" stroke-width="1.2"/>`;
    }
    for (let r = 1; r < rows; r++) {
      b += `<line x1="${gx}" y1="${gy + r * ch}" x2="${gx + gw}" y2="${gy + r * ch}" stroke="#94a3b8" stroke-width="1.2"/>`;
    }

    // Loops behind text
    const loops = cfg.loops || [];
    loops.forEach((lp, idx) => {
      const pal = LOOP_PALETTE[(lp.colorIdx !== undefined ? lp.colorIdx : idx) % LOOP_PALETTE.length];
      const pad = 4 + (lp.inset !== undefined ? lp.inset : (idx % 3) * 2.2);
      const dash = lp.dashed ? ' stroke-dasharray="4 2.5"' : "";

      if (lp.corners) {
        // 4 corners of 4x4 (rows 0,3 cols 0,3)
        const d1 = `M${gx - 3},${gy + ch - pad} L${gx + cw - pad},${gy + ch - pad} Q${gx + cw - pad},${gy + ch - pad} ${gx + cw - pad},${gy + ch - pad} L${gx + cw - pad},${gy - 3}`;
        const corners = [
          `M${gx - 2},${gy + ch - pad} H${gx + cw - pad} V${gy - 2}`,
          `M${gx + gw + 2},${gy + ch - pad} H${gx + (cols - 1) * cw + pad} V${gy - 2}`,
          `M${gx - 2},${gy + (rows - 1) * ch + pad} H${gx + cw - pad} V${gy + gh + 2}`,
          `M${gx + gw + 2},${gy + (rows - 1) * ch + pad} H${gx + (cols - 1) * cw + pad} V${gy + gh + 2}`
        ];
        // Fill rectangles
        [[0, 0], [0, cols - 1], [rows - 1, 0], [rows - 1, cols - 1]].forEach(([rr, cc]) => {
          b += `<rect x="${gx + cc * cw + (cc === 0 ? 1 : pad)}" y="${gy + rr * ch + (rr === 0 ? 1 : pad)}" width="${cw - pad - 1}" height="${ch - pad - 1}" rx="6" fill="${pal.fill}"/>`;
        });
        corners.forEach((d) => {
          b += `<path d="${d}" fill="none" stroke="${pal.stroke}" stroke-width="2" stroke-linecap="round"${dash}/>`;
        });
      } else if (lp.wrapCols) {
        const yTop = gy + lp.r1 * ch + pad;
        const hBox = (lp.r2 - lp.r1 + 1) * ch - pad * 2;
        const wSide = cw - pad;
        // Left open bracket
        b += `<rect x="${gx}" y="${yTop}" width="${wSide}" height="${hBox}" fill="${pal.fill}"/>`;
        b += `<path d="M${gx - 4},${yTop} L${gx + wSide},${yTop} A6,6 0 0,1 ${gx + wSide + 0},${yTop + 6} V${yTop + hBox - 6} A6,6 0 0,1 ${gx + wSide},${yTop + hBox} L${gx - 4},${yTop + hBox}" fill="none" stroke="${pal.stroke}" stroke-width="2"${dash}/>`;
        // Right open bracket
        const rx = gx + gw - wSide;
        b += `<rect x="${rx}" y="${yTop}" width="${wSide}" height="${hBox}" fill="${pal.fill}"/>`;
        b += `<path d="M${gx + gw + 4},${yTop} L${rx},${yTop} A6,6 0 0,0 ${rx},${yTop + 6} V${yTop + hBox - 6} A6,6 0 0,0 ${rx},${yTop + hBox} L${gx + gw + 4},${yTop + hBox}" fill="none" stroke="${pal.stroke}" stroke-width="2"${dash}/>`;
      } else if (lp.wrapRows) {
        const xLeft = gx + lp.c1 * cw + pad;
        const wBox = (lp.c2 - lp.c1 + 1) * cw - pad * 2;
        const hSide = ch - pad;
        // Top open bracket
        b += `<rect x="${xLeft}" y="${gy}" width="${wBox}" height="${hSide}" fill="${pal.fill}"/>`;
        b += `<path d="M${xLeft},${gy - 4} V${gy + hSide} H${xLeft + wBox} V${gy - 4}" fill="none" stroke="${pal.stroke}" stroke-width="2" stroke-linejoin="round"${dash}/>`;
        // Bottom open bracket
        const by = gy + gh - hSide;
        b += `<rect x="${xLeft}" y="${by}" width="${wBox}" height="${hSide}" fill="${pal.fill}"/>`;
        b += `<path d="M${xLeft},${gy + gh + 4} V${by} H${xLeft + wBox} V${gy + gh + 4}" fill="none" stroke="${pal.stroke}" stroke-width="2" stroke-linejoin="round"${dash}/>`;
      } else {
        const xBox = gx + lp.c1 * cw + pad;
        const yBox = gy + lp.r1 * ch + pad;
        const wBox = (lp.c2 - lp.c1 + 1) * cw - pad * 2;
        const hBox = (lp.r2 - lp.r1 + 1) * ch - pad * 2;
        b += `<rect x="${xBox}" y="${yBox}" width="${wBox}" height="${hBox}" rx="8" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="2"${dash}/>`;
      }
    });

    // Cell contents
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const shift = cols === 2 ? 1 : 2;
        const mt = (rowCode[r] << shift) | colCode[c];
        const cellX = gx + c * cw;
        const cellY = gy + r * ch;
        if (cfg.showMinterms) {
          b += txt(cellX + 3, cellY + 10, `m${mt + base}`, { size: 8.5, weight: 600, fill: "#94a3b8" });
        }
        if (cfg.exprs && cfg.exprs[mt] !== undefined) {
          b += txt(cellX + cw / 2, cellY + ch / 2 + 4, cfg.exprs[mt], {
            anchor: "middle",
            size: cfg.exprSize || 10.5,
            weight: 600,
            fill: "#1e293b",
            italic: true
          });
        } else if (cfg.values) {
          const v = cfg.values[mt];
          const show = v !== undefined && !(cfg.zeroAsBlank !== false && v === 0);
          if (show) {
            const fillCol = v === 1 ? "#0f172a" : v === "X" ? "#b45309" : "#475569";
            b += txt(cellX + cw / 2, cellY + ch / 2 + 5, String(v), {
              anchor: "middle",
              size: 13.5,
              weight: 700,
              fill: fillCol
            });
          }
        }
      }
    }

    // Loop Legend below grid
    const labeledLoops = loops.filter((lp) => lp.label);
    let extraH = 14;
    if (labeledLoops.length > 0 && !cfg.hideLegend) {
      let curX = gx;
      let curY = gy + gh + 18;
      labeledLoops.forEach((lp) => {
        const idx = loops.indexOf(lp);
        const pal = LOOP_PALETTE[(lp.colorIdx !== undefined ? lp.colorIdx : idx) % LOOP_PALETTE.length];
        const estW = 24 + lp.label.length * 7.2;
        if (curX > gx && curX + estW > gx + gw + 45) {
          curX = gx;
          curY += 18;
        }
        b += `<rect x="${curX}" y="${curY - 10}" width="11" height="11" rx="3" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="1.6"/>`;
        b += txt(curX + 15, curY - 1, lp.label, { size: 11, weight: 700, fill: pal.text });
        curX += estW;
      });
      extraH = curY - (gy + gh) + 10;
    }
    if (cfg.caption) {
      b += txt(gx + gw / 2, gy + gh + extraH + 8, cfg.caption, { anchor: "middle", size: 11, weight: 600, fill: "#334155" });
      extraH += 18;
    }

    return { body: b, w: gx + gw + rightPad, h: gy + gh + extraH };
  }

  function buildKmapGrid(cfg) {
    const res = buildKmapInner(cfg);
    return wrapSvg(res.w, res.h, res.body);
  }

  /**
   * 5-variable K-Map (two 4x4 maps side by side: A=0 [0..15] and A=1 [16..31])
   */
  function buildKmap5(cfg) {
    const cw = cfg.cellW || 36;
    const ch = cfg.cellH || 30;
    const vals0 = (cfg.values || []).slice(0, 16);
    const vals1 = (cfg.values || []).slice(16, 32);
    const expr0 = cfg.exprs ? cfg.exprs.slice(0, 16) : undefined;
    const expr1 = cfg.exprs ? cfg.exprs.slice(16, 32) : undefined;

    const left = buildKmapInner({
      vars: 4,
      rowLabel: cfg.rowLabel || "BC",
      colLabel: cfg.colLabel || "DE",
      title: cfg.title0 || "A = 0 (m₀ – m₁₅)",
      gx: 50,
      gy: 44,
      cellW: cw,
      cellH: ch,
      values: vals0,
      exprs: expr0,
      showMinterms: cfg.showMinterms,
      mintermBase: 0,
      zeroAsBlank: cfg.zeroAsBlank,
      loops: cfg.loops0 || [],
      hideLegend: true
    });

    const rightGx = left.w + 42;
    const right = buildKmapInner({
      vars: 4,
      rowLabel: cfg.rowLabel || "BC",
      colLabel: cfg.colLabel || "DE",
      title: cfg.title1 || "A = 1 (m₁₆ – m₃₁)",
      gx: rightGx,
      gy: 44,
      cellW: cw,
      cellH: ch,
      values: vals1,
      exprs: expr1,
      showMinterms: cfg.showMinterms,
      mintermBase: 16,
      zeroAsBlank: cfg.zeroAsBlank,
      loops: cfg.loops1 || [],
      hideLegend: true
    });

    let b = left.body + right.body;
    const gridBottom = 44 + 4 * ch;
    const legend = cfg.legend || [];
    let yOff = gridBottom + 20;
    if (legend.length > 0) {
      let cx = 24;
      legend.forEach((item, idx) => {
        const pal = LOOP_PALETTE[(item.colorIdx !== undefined ? item.colorIdx : idx) % LOOP_PALETTE.length];
        const estW = 24 + item.label.length * 7.2;
        if (cx > 24 && cx + estW > right.w - 10) {
          cx = 24;
          yOff += 18;
        }
        b += `<rect x="${cx}" y="${yOff - 10}" width="11" height="11" rx="3" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="1.6"/>`;
        b += txt(cx + 15, yOff - 1, item.label, { size: 11, weight: 700, fill: pal.text });
        cx += estW;
      });
      yOff += 14;
    } else {
      yOff = gridBottom + 16;
    }
    return wrapSvg(right.w + 8, yOff, b);
  }

  // Side-by-side combiner helper
  function sideBySide(svgParts, gap = 24) {
    let b = "";
    let curX = 0;
    let maxH = 0;
    svgParts.forEach((part) => {
      b += `<g transform="translate(${curX}, 0)">${part.body}</g>`;
      curX += part.w + gap;
      if (part.h > maxH) maxH = part.h;
    });
    return wrapSvg(curX - gap, maxH, b);
  }

  // Expose Chapter 4 SVG builders so app.js simulators can call them
  B.drawGateInvIn = drawGateInvIn;
  B.buildKmapInner = buildKmapInner;
  B.buildKmapGrid = buildKmapGrid;
  B.buildKmap5 = buildKmap5;
  B.LOOP_PALETTE = LOOP_PALETTE;

  // Helper to create 16/8/4 value array from minterm list
  function mkVals(n, ones = [], dc = [], fillZero = false) {
    const len = 1 << n;
    const arr = new Array(len).fill(fillZero ? 0 : undefined);
    ones.forEach((i) => { if (i < len) arr[i] = 1; });
    dc.forEach((i) => { if (i < len) arr[i] = "X"; });
    return arr;
  }
  function mkMaxVals(n, zeros = [], dc = []) {
    const len = 1 << n;
    const arr = new Array(len).fill(undefined);
    zeros.forEach((i) => { if (i < len) arr[i] = 0; });
    dc.forEach((i) => { if (i < len) arr[i] = "X"; });
    return arr;
  }

  // =========================================================================
  // Section 4.1 SVGs
  // =========================================================================
  S.ch4_fig41 = sideBySide([
    buildKmapInner({
      vars: 2, rowLabel: "x", colLabel: "y",
      title: "(ก) ลำดับช่อง", gx: 42, gy: 46, cellW: 48, cellH: 38,
      exprs: ["m₀", "m₁", "m₂", "m₃"]
    }),
    buildKmapInner({
      vars: 2, rowLabel: "x", colLabel: "y",
      title: "(ข) มินเทอม", gx: 42, gy: 46, cellW: 48, cellH: 38,
      exprs: ["x'y'", "x'y", "xy'", "xy"]
    }),
    buildKmapInner({
      vars: 2, rowLabel: "x", colLabel: "y",
      title: "(ค) แมกซ์เทอม", gx: 42, gy: 46, cellW: 54, cellH: 38,
      exprs: ["x+y", "x+y'", "x'+y", "x'+y'"]
    })
  ], 18);

  S.ch4_fig42 = sideBySide([
    buildKmapInner({
      vars: 2, rowLabel: "x", colLabel: "y",
      title: "(ก) F = xy", gx: 38, gy: 44, cellW: 40, cellH: 34,
      values: mkVals(2, [3]), loops: [{ r1: 1, c1: 1, r2: 1, c2: 1, colorIdx: 0, label: "xy" }]
    }),
    buildKmapInner({
      vars: 2, rowLabel: "x", colLabel: "y",
      title: "(ข) F = x + y", gx: 38, gy: 44, cellW: 40, cellH: 34,
      values: mkVals(2, [1, 2, 3]),
      loops: [
        { r1: 1, c1: 0, r2: 1, c2: 1, colorIdx: 0, label: "x" },
        { r1: 0, c1: 1, r2: 1, c2: 1, colorIdx: 1, label: "y" }
      ]
    }),
    buildKmapInner({
      vars: 2, rowLabel: "x", colLabel: "y",
      title: "(ค) F = x'+y' (แมกซ์เทอม)", gx: 38, gy: 44, cellW: 40, cellH: 34,
      values: mkMaxVals(2, [3]), zeroAsBlank: false,
      loops: [{ r1: 1, c1: 1, r2: 1, c2: 1, colorIdx: 2, label: "x'+y'" }]
    }),
    buildKmapInner({
      vars: 2, rowLabel: "x", colLabel: "y",
      title: "(ง) F = x'y' (POS)", gx: 38, gy: 44, cellW: 40, cellH: 34,
      values: mkMaxVals(2, [1, 2, 3]), zeroAsBlank: false,
      loops: [
        { r1: 0, c1: 1, r2: 1, c2: 1, colorIdx: 2, label: "y'" },
        { r1: 1, c1: 0, r2: 1, c2: 1, colorIdx: 3, label: "x'" }
      ]
    })
  ], 10);

  S.ch4_slide_goodbad = sideBySide([
    buildKmapInner({
      vars: 3, rowLabel: "x", colLabel: "yz",
      title: "❌ ไม่เหมาะสม (แยกกลุ่มย่อยโดยไม่จำเป็น)", gx: 48, gy: 46, cellW: 40, cellH: 34,
      values: mkVals(3, [0, 1, 3, 5, 7]), showMinterms: true,
      loops: [
        { r1: 0, c1: 0, r2: 0, c2: 1, colorIdx: 3, label: "x'y'" },
        { r1: 0, c1: 1, r2: 1, c2: 1, colorIdx: 2, label: "y'z (ซ้ำซ้อน)" },
        { r1: 0, c1: 2, r2: 1, c2: 2, colorIdx: 0, label: "yz (ควรรวมเป็น 4)" }
      ]
    }),
    buildKmapInner({
      vars: 3, rowLabel: "x", colLabel: "yz",
      title: "✓ เหมาะสมที่สุด (วง 4 ช่องใหญ่สุด)", gx: 48, gy: 46, cellW: 40, cellH: 34,
      values: mkVals(3, [0, 1, 3, 5, 7]), showMinterms: true,
      loops: [
        { r1: 0, c1: 0, r2: 0, c2: 1, colorIdx: 1, label: "x'y'" },
        { r1: 0, c1: 1, r2: 1, c2: 2, colorIdx: 0, label: "z (รวม 4 ช่อง)" }
      ]
    })
  ], 18);

  S.ch4_fig43 = (() => {
    const p1 = buildKmapInner({
      vars: 3, rowLabel: "x", colLabel: "yz",
      title: "(ก) ลำดับช่อง m₀ – m₇", gx: 48, gy: 46, cellW: 42, cellH: 36,
      exprs: ["m₀", "m₁", "m₂", "m₃", "m₄", "m₅", "m₆", "m₇"]
    });
    const p2 = buildKmapInner({
      vars: 3, rowLabel: "x", colLabel: "yz",
      title: "(ข) มินเทอม 3 ตัวแปร", gx: 48, gy: 46, cellW: 46, cellH: 36,
      exprs: ["x'y'z'", "x'y'z", "x'yz'", "x'yz", "xy'z'", "xy'z", "xyz'", "xyz"]
    });
    const p3 = buildKmapInner({
      vars: 3, rowLabel: "x", colLabel: "yz",
      title: "(ค) แมกซ์เทอม + ตัวอย่างการจับกลุ่ม", gx: 52, gy: 46, cellW: 56, cellH: 36,
      exprs: ["x+y+z", "x+y+z'", "x+y'+z", "x+y'+z'", "x'+y+z", "x'+y+z'", "x'+y'+z", "x'+y'+z'"],
      exprSize: 9.8,
      loops: [
        { r1: 0, c1: 1, r2: 1, c2: 2, colorIdx: 0, label: "z' (4 ช่อง)" },
        { r1: 0, c1: 2, r2: 1, c2: 2, colorIdx: 1, inset: 6, label: "y'+z' (2 ช่อง)" }
      ]
    });
    let b = `<g transform="translate(0,0)">${p1.body}</g>`;
    b += `<g transform="translate(${p1.w + 18},0)">${p2.body}</g>`;
    b += `<g transform="translate(80,${Math.max(p1.h, p2.h) + 10})">${p3.body}</g>`;
    return wrapSvg(Math.max(p1.w + p2.w + 18, p3.w + 90), Math.max(p1.h, p2.h) + p3.h + 14, b);
  })();

  S.ch4_wrap3 = sideBySide([
    buildKmapInner({
      vars: 3, rowLabel: "x", colLabel: "yz",
      title: "m₀ + m₂ = x'z'", gx: 44, gy: 44, cellW: 36, cellH: 32,
      values: mkVals(3, [0, 2]),
      loops: [{ r1: 0, r2: 0, wrapCols: true, colorIdx: 0, label: "x'z'" }]
    }),
    buildKmapInner({
      vars: 3, rowLabel: "x", colLabel: "yz",
      title: "m₄ + m₆ = xz'", gx: 44, gy: 44, cellW: 36, cellH: 32,
      values: mkVals(3, [4, 6]),
      loops: [{ r1: 1, r2: 1, wrapCols: true, colorIdx: 1, label: "xz'" }]
    }),
    buildKmapInner({
      vars: 3, rowLabel: "x", colLabel: "yz",
      title: "m₀+m₂+m₄+m₆ = z'", gx: 44, gy: 44, cellW: 36, cellH: 32,
      values: mkVals(3, [0, 2, 4, 6]),
      loops: [{ r1: 0, r2: 1, wrapCols: true, colorIdx: 2, label: "z'" }]
    })
  ], 14);

  S.ch4_ex41_pos = buildKmapGrid({
    vars: 3, rowLabel: "x", colLabel: "yz",
    title: "รูปที่ 4.4 POS: F(x,y,z) = Π(0,1,3,4,5)",
    values: mkMaxVals(3, [0, 1, 3, 4, 5]), zeroAsBlank: false, showMinterms: true,
    loops: [
      { r1: 0, c1: 0, r2: 1, c2: 1, colorIdx: 2, label: "y" },
      { r1: 0, c1: 1, r2: 0, c2: 2, colorIdx: 3, inset: 6, label: "(x + z')" }
    ]
  });

  S.ch4_ex41_sop = buildKmapGrid({
    vars: 3, rowLabel: "x", colLabel: "yz",
    title: "รูปที่ 4.5 ตรวจด้วย SOP: F = Σ(2,6,7)",
    values: mkVals(3, [2, 6, 7]), showMinterms: true,
    loops: [
      { r1: 0, c1: 3, r2: 1, c2: 3, colorIdx: 0, label: "yz'" },
      { r1: 1, c1: 2, r2: 1, c2: 3, colorIdx: 1, inset: 6, label: "xy" }
    ]
  });

  S.ch4_ex42 = buildKmapGrid({
    vars: 3, rowLabel: "x", colLabel: "yz",
    title: "รูปที่ 4.6 F(x,y,z) = Σ(2,3,4,5) = x'y + xy'",
    values: mkVals(3, [2, 3, 4, 5]), showMinterms: true,
    loops: [
      { r1: 0, c1: 2, r2: 0, c2: 3, colorIdx: 0, label: "x'y" },
      { r1: 1, c1: 0, r2: 1, c2: 1, colorIdx: 1, label: "xy'" }
    ]
  });

  S.ch4_ex43_sop = buildKmapGrid({
    vars: 3, rowLabel: "x", colLabel: "yz",
    title: "รูปที่ 4.7 SOP: F = Σ(3,4,6,7) = yz + xz'",
    values: mkVals(3, [3, 4, 6, 7]), showMinterms: true,
    loops: [
      { r1: 0, c1: 2, r2: 1, c2: 2, colorIdx: 0, label: "yz" },
      { r1: 1, r2: 1, wrapCols: true, colorIdx: 1, label: "xz'" }
    ]
  });

  S.ch4_ex43_pos = buildKmapGrid({
    vars: 3, rowLabel: "x", colLabel: "yz",
    title: "รูปที่ 4.8 ตรวจด้วย POS: Π(0,1,2,5) = (y+z')(x+z)",
    values: mkMaxVals(3, [0, 1, 2, 5]), zeroAsBlank: false, showMinterms: true,
    loops: [
      { r1: 0, c1: 1, r2: 1, c2: 1, colorIdx: 2, label: "(y + z')" },
      { r1: 0, r2: 0, wrapCols: true, colorIdx: 3, inset: 6, label: "(x + z)" }
    ]
  });

  S.ch4_ex44 = buildKmapGrid({
    vars: 3, rowLabel: "A", colLabel: "BC",
    title: "รูปที่ 4.9 F(A,B,C) = Σ(1,2,3,5,7) = A'B + C",
    values: mkVals(3, [1, 2, 3, 5, 7]), showMinterms: true,
    loops: [
      { r1: 0, c1: 1, r2: 1, c2: 2, colorIdx: 0, label: "C" },
      { r1: 0, c1: 2, r2: 0, c2: 3, colorIdx: 1, inset: 6, label: "A'B" }
    ]
  });

  S.ch4_slide_ex3v = buildKmapGrid({
    vars: 3, rowLabel: "A", colLabel: "BC",
    title: "ตัวอย่างเสริม (สไลด์ p.25–26): Σ(0,1,3,5,7) = A'B' + C",
    values: mkVals(3, [0, 1, 3, 5, 7]), showMinterms: true,
    loops: [
      { r1: 0, c1: 1, r2: 1, c2: 2, colorIdx: 0, label: "C" },
      { r1: 0, c1: 0, r2: 0, c2: 1, colorIdx: 1, inset: 6, label: "A'B'" }
    ]
  });

  // =========================================================================
  // Section 4.2 SVGs (4 Variables)
  // =========================================================================
  S.ch4_fig410 = (() => {
    const eMin = [
      "w'x'y'z'", "w'x'y'z", "w'x'yz'", "w'x'yz",
      "w'xy'z'", "w'xy'z", "w'xyz'", "w'xyz",
      "wx'y'z'", "wx'y'z", "wx'yz'", "wx'yz",
      "wxy'z'", "wxy'z", "wxyz'", "wxyz"
    ];
    const eMax = [
      "w+x+y+z", "w+x+y+z'", "w+x+y'+z", "w+x+y'+z'",
      "w+x'+y+z", "w+x'+y+z'", "w+x'+y'+z", "w+x'+y'+z'",
      "w'+x+y+z", "w'+x+y+z'", "w'+x+y'+z", "w'+x+y'+z'",
      "w'+x'+y+z", "w'+x'+y+z'", "w'+x'+y'+z", "w'+x'+y'+z'"
    ];
    const p1 = buildKmapInner({
      vars: 4, rowLabel: "wx", colLabel: "yz",
      title: "(ก) ลำดับช่อง m₀ – m₁₅", gx: 48, gy: 44, cellW: 40, cellH: 30,
      exprs: Array.from({ length: 16 }, (_, i) => `m${i}`)
    });
    const p2 = buildKmapInner({
      vars: 4, rowLabel: "wx", colLabel: "yz",
      title: "(ข) มินเทอม 4 ตัวแปร", gx: 48, gy: 44, cellW: 48, cellH: 30,
      exprs: eMin, exprSize: 9.5
    });
    const p3 = buildKmapInner({
      vars: 4, rowLabel: "wx", colLabel: "yz",
      title: "(ค) แมกซ์เทอม 4 ตัวแปร", gx: 52, gy: 44, cellW: 62, cellH: 30,
      exprs: eMax, exprSize: 8.8
    });
    let b = `<g transform="translate(0,0)">${p1.body}</g>`;
    b += `<g transform="translate(${p1.w + 18},0)">${p2.body}</g>`;
    b += `<g transform="translate(65,${Math.max(p1.h, p2.h) + 12})">${p3.body}</g>`;
    return wrapSvg(Math.max(p1.w + p2.w + 18, p3.w + 80), Math.max(p1.h, p2.h) + p3.h + 14, b);
  })();

  S.ch4_wrap4 = sideBySide([
    buildKmapInner({
      vars: 4, rowLabel: "wx", colLabel: "yz",
      title: "4 มุม = x'z' + wy'z'", gx: 44, gy: 44, cellW: 34, cellH: 28,
      values: mkVals(4, [0, 2, 8, 10, 12]),
      loops: [
        { corners: true, colorIdx: 0, label: "x'z'" },
        { r1: 2, c1: 0, r2: 3, c2: 0, colorIdx: 1, inset: 6, label: "wy'z'" }
      ]
    }),
    buildKmapInner({
      vars: 4, rowLabel: "wx", colLabel: "yz",
      title: "ม้วนคอลัมน์ซ้าย–ขวา = z'", gx: 44, gy: 44, cellW: 34, cellH: 28,
      values: mkVals(4, [0, 2, 4, 6, 8, 10, 12, 14]),
      loops: [{ r1: 0, r2: 3, wrapCols: true, colorIdx: 2, label: "z'" }]
    }),
    buildKmapInner({
      vars: 4, rowLabel: "wx", colLabel: "yz",
      title: "ม้วนแถวบน–ล่าง = x'", gx: 44, gy: 44, cellW: 34, cellH: 28,
      values: mkVals(4, [0, 1, 2, 3, 8, 9, 10, 11]),
      loops: [{ c1: 0, c2: 3, wrapRows: true, colorIdx: 3, label: "x'" }]
    })
  ], 12);

  S.ch4_ex45 = buildKmapGrid({
    vars: 4, rowLabel: "wx", colLabel: "yz",
    title: "รูปที่ 4.11 F(w,x,y,z) = Σ(0,1,2,4,5,6,8,9,12,13,14)",
    values: mkVals(4, [0, 1, 2, 4, 5, 6, 8, 9, 12, 13, 14]), showMinterms: true,
    loops: [
      { r1: 0, c1: 0, r2: 3, c2: 1, colorIdx: 0, label: "y' (8 ช่อง)" },
      { r1: 0, r2: 1, wrapCols: true, colorIdx: 1, inset: 6, label: "w'z'" },
      { r1: 1, r2: 2, wrapCols: true, colorIdx: 2, inset: 8, label: "xz'" }
    ]
  });

  S.ch4_ex46 = buildKmapGrid({
    vars: 4, rowLabel: "AB", colLabel: "CD",
    title: "รูปที่ 4.12 F(A,B,C,D) = B'D' + B'C' + A'CD'",
    values: mkVals(4, [0, 1, 2, 6, 8, 9, 10]), showMinterms: true,
    loops: [
      { c1: 0, c2: 1, wrapRows: true, colorIdx: 0, label: "B'C'" },
      { corners: true, colorIdx: 1, inset: 6, label: "B'D'" },
      { r1: 0, c1: 3, r2: 1, c2: 3, colorIdx: 2, inset: 7, label: "A'CD'" }
    ]
  });

  S.ch4_ex47 = sideBySide([
    buildKmapInner({
      vars: 4, rowLabel: "AB", colLabel: "CD",
      title: "(ก) แยกใส่ 1 ตามแต่ละพจน์ในโจทย์", gx: 48, gy: 46, cellW: 38, cellH: 30,
      values: mkVals(4, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 14]), showMinterms: true,
      loops: [
        { r1: 0, c1: 0, r2: 0, c2: 0, colorIdx: 3, label: "A'B'C'D'" },
        { r1: 1, c1: 0, r2: 1, c2: 3, colorIdx: 1, inset: 5, label: "A'B" },
        { c1: 0, c2: 3, wrapRows: true, colorIdx: 0, inset: 7, label: "B'" },
        { r1: 2, c1: 3, r2: 3, c2: 3, colorIdx: 2, inset: 6, label: "ACD'" }
      ]
    }),
    buildKmapInner({
      vars: 4, rowLabel: "AB", colLabel: "CD",
      title: "(ข) วนรอบใหม่ให้ใหญ่สุดได้ A' + B' + CD'", gx: 48, gy: 46, cellW: 38, cellH: 30,
      values: mkVals(4, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 14]), showMinterms: true,
      loops: [
        { r1: 0, c1: 0, r2: 1, c2: 3, colorIdx: 0, label: "A' (8 ช่อง)" },
        { c1: 0, c2: 3, wrapRows: true, colorIdx: 1, inset: 6, label: "B' (8 ช่อง)" },
        { r1: 0, c1: 3, r2: 3, c2: 3, colorIdx: 2, inset: 8, label: "CD' (4 ช่อง)" }
      ]
    })
  ], 18);

  S.ch4_slide_ex4v = buildKmapGrid({
    vars: 4, rowLabel: "AB", colLabel: "CD",
    title: "ตัวอย่างเสริม (สไลด์ p.35): Σ(1,3,4,5,7,9,10,11,12,13,15) = AB'C + BC' + D",
    values: mkVals(4, [1, 3, 4, 5, 7, 9, 10, 11, 12, 13, 15]), showMinterms: true,
    loops: [
      { r1: 0, c1: 1, r2: 3, c2: 2, colorIdx: 0, label: "D (8 ช่อง)" },
      { r1: 1, c1: 0, r2: 2, c2: 1, colorIdx: 1, inset: 6, label: "BC' (4 ช่อง)" },
      { r1: 3, c1: 2, r2: 3, c2: 3, colorIdx: 2, inset: 7, label: "AB'C (2 ช่อง)" }
    ]
  });

  // =========================================================================
  // Section 4.3 SVGs (5 Variables)
  // =========================================================================
  S.ch4_fig414 = buildKmap5({
    exprs: Array.from({ length: 32 }, (_, i) => String(i))
  });

  S.ch4_ex48 = buildKmap5({
    values: mkVals(5, [0, 2, 4, 6, 9, 13, 21, 23, 25, 29, 31]),
    showMinterms: true,
    loops0: [
      { r1: 0, r2: 1, wrapCols: true, colorIdx: 0 }, // 0,2,4,6 -> A'B'E'
      { r1: 2, c1: 1, r2: 3, c2: 1, colorIdx: 1, inset: 5 } // 13,9 -> BD'E (half 1)
    ],
    loops1: [
      { r1: 2, c1: 1, r2: 3, c2: 1, colorIdx: 1, inset: 5 }, // 29,25 -> BD'E (half 2)
      { r1: 1, c1: 1, r2: 2, c2: 2, colorIdx: 2, inset: 7 } // 21,23,29,31 -> ACE
    ],
    legend: [
      { colorIdx: 0, label: "A'B'E' (แผ่น A=0: ช่อง 0,2,4,6)" },
      { colorIdx: 1, label: "BD'E (ซ้อนทะลุ 2 แผ่น: 9,13 กับ 25,29)" },
      { colorIdx: 2, label: "ACE (แผ่น A=1: ช่อง 21,23,29,31)" }
    ]
  });

  // =========================================================================
  // Section 4.4 SVGs (POS & Complement)
  // =========================================================================
  S.ch4_ex49_kmap = sideBySide([
    buildKmapInner({
      vars: 4, rowLabel: "AB", colLabel: "CD",
      title: "(ก) SOP (วน 1): F = B'D' + B'C' + A'C'D", gx: 46, gy: 44, cellW: 38, cellH: 30,
      values: mkVals(4, [0, 1, 2, 5, 8, 9, 10]), showMinterms: true,
      loops: [
        { corners: true, colorIdx: 0, label: "B'D'" },
        { c1: 0, c2: 1, wrapRows: true, colorIdx: 1, inset: 6, label: "B'C'" },
        { r1: 0, c1: 1, r2: 1, c2: 1, colorIdx: 2, inset: 8, label: "A'C'D" }
      ]
    }),
    buildKmapInner({
      vars: 4, rowLabel: "AB", colLabel: "CD",
      title: "(ข) POS (วน 0): F = (A'+B')(C'+D')(B'+D)", gx: 46, gy: 44, cellW: 38, cellH: 30,
      values: mkMaxVals(4, [3, 4, 6, 7, 11, 12, 13, 14, 15]), zeroAsBlank: false, showMinterms: true,
      loops: [
        { r1: 2, c1: 0, r2: 2, c2: 3, colorIdx: 3, label: "(A'+B')" },
        { r1: 0, c1: 2, r2: 3, c2: 2, colorIdx: 2, inset: 6, label: "(C'+D')" },
        { r1: 1, r2: 2, wrapCols: true, colorIdx: 4, inset: 8, label: "(B'+D)" }
      ]
    })
  ], 18);

  S.ch4_ex49_circ = (() => {
    let b = "";
    // Left (a) AND-OR 2-level
    b += txt(125, 16, "(ก) วงจรแบบ SOP (AND-OR): F = B'D' + B'C' + A'C'D", { anchor: "middle", size: 11, fill: NS.accent });
    b += txt(12, 42, "B'") + txt(12, 58, "D'") + wire("M30,38 L64,38 M30,54 L64,54");
    b += txt(12, 82, "B'") + txt(12, 98, "C'") + wire("M30,78 L64,78 M30,94 L64,94");
    b += txt(10, 122, "A',C'") + txt(12, 138, "D") + wire("M42,118 L64,118 M30,134 L64,134");
    b += drawGate("AND", 64, 46) + wire("M105,46 L140,46 L140,76 L156,76");
    b += drawGate("AND", 64, 86) + wire("M105,86 L156,86");
    b += drawGate("AND", 64, 126) + wire("M105,126 L140,126 L140,96 L156,96");
    b += drawGate("OR", 150, 86) + wire("M194,86 L220,86") + txt(225, 90, "F", { fill: NS.accent });

    // Right (b) OR-AND 2-level
    const rx = 250;
    b += txt(rx + 125, 16, "(ข) วงจรแบบ POS (OR-AND): F = (A'+B')(C'+D')(B'+D)", { anchor: "middle", size: 11, fill: NS.teal });
    b += txt(rx + 8, 42, "A'") + txt(rx + 8, 58, "B'") + wire(`M${rx + 26},38 L${rx + 66},38 M${rx + 26},54 L${rx + 66},54`);
    b += txt(rx + 8, 82, "C'") + txt(rx + 8, 98, "D'") + wire(`M${rx + 26},78 L${rx + 66},78 M${rx + 26},94 L${rx + 66},94`);
    b += txt(rx + 8, 122, "B'") + txt(rx + 8, 138, "D") + wire(`M${rx + 26},118 L${rx + 66},118 M${rx + 26},134 L${rx + 66},134`);
    b += drawGate("OR", rx + 60, 46) + wire(`M${rx + 104},46 L${rx + 140},46 L${rx + 140},76 L${rx + 152},76`);
    b += drawGate("OR", rx + 60, 86) + wire(`M${rx + 104},86 L${rx + 152},86`);
    b += drawGate("OR", rx + 60, 126) + wire(`M${rx + 104},126 L${rx + 140},126 L${rx + 140},96 L${rx + 152},96`);
    b += drawGate("AND", rx + 152, 86) + wire(`M${rx + 193},86 L${rx + 220},86`) + txt(rx + 225, 90, "F", { fill: NS.teal });
    return wrapSvg(500, 158, b);
  })();

  S.ch4_fig418 = sideBySide([
    buildKmapInner({
      vars: 3, rowLabel: "x", colLabel: "yz",
      title: "(ก) F₁(x,y,z) รูป SOP: x'z + xz'", gx: 44, gy: 44, cellW: 40, cellH: 34,
      values: mkVals(3, [1, 3, 4, 6]), showMinterms: true,
      loops: [
        { r1: 0, c1: 1, r2: 0, c2: 2, colorIdx: 0, label: "x'z" },
        { r1: 1, r2: 1, wrapCols: true, colorIdx: 1, label: "xz'" }
      ]
    }),
    buildKmapInner({
      vars: 3, rowLabel: "x", colLabel: "yz",
      title: "(ข) F₁(x,y,z) รูป POS: (x'+z')(x+z)", gx: 44, gy: 44, cellW: 40, cellH: 34,
      values: mkMaxVals(3, [0, 2, 5, 7]), zeroAsBlank: false, showMinterms: true,
      loops: [
        { r1: 0, r2: 0, wrapCols: true, colorIdx: 2, label: "x+z" },
        { r1: 1, c1: 1, r2: 1, c2: 2, colorIdx: 3, label: "x'+z'" }
      ]
    })
  ], 18);

  S.ch4_fig419 = buildKmapGrid({
    vars: 3, rowLabel: "x", colLabel: "yz",
    title: "รูปที่ 4.19 หา F₁' (แปลงช่อง 0 เป็น 1) = xz + x'z' → ใช้เดอมอร์แกนได้ F₁ = (x'+z')(x+z)",
    values: mkVals(3, [0, 2, 5, 7]), showMinterms: true,
    loops: [
      { r1: 0, r2: 0, wrapCols: true, colorIdx: 2, label: "x'z'" },
      { r1: 1, c1: 1, r2: 1, c2: 2, colorIdx: 3, label: "xz" }
    ]
  });

  // =========================================================================
  // Section 4.5 SVGs (Don't-Care)
  // =========================================================================
  S.ch4_ex410 = sideBySide([
    buildKmapInner({
      vars: 4, rowLabel: "wx", colLabel: "yz",
      title: "(ก) F = yz + w'x'", gx: 46, gy: 44, cellW: 38, cellH: 30,
      values: mkVals(4, [1, 3, 7, 11, 15], [0, 2, 5]), showMinterms: true,
      loops: [
        { r1: 0, c1: 2, r2: 3, c2: 2, colorIdx: 0, label: "yz" },
        { r1: 0, c1: 0, r2: 0, c2: 3, colorIdx: 1, inset: 6, label: "w'x'" }
      ]
    }),
    buildKmapInner({
      vars: 4, rowLabel: "wx", colLabel: "yz",
      title: "(ข) F = yz + w'z", gx: 46, gy: 44, cellW: 38, cellH: 30,
      values: mkVals(4, [1, 3, 7, 11, 15], [0, 2, 5]), showMinterms: true,
      loops: [
        { r1: 0, c1: 2, r2: 3, c2: 2, colorIdx: 0, label: "yz" },
        { r1: 0, c1: 1, r2: 1, c2: 2, colorIdx: 2, inset: 6, label: "w'z" }
      ]
    })
  ], 18);

  S.ch4_slide_dc = (() => {
    const km = buildKmapInner({
      vars: 4, rowLabel: "AB", colLabel: "CD",
      title: "สไลด์ p.41–44: X = Σ(1,2,4) + d(3,5,6,7,11,13,14,15)", gx: 46, gy: 44, cellW: 38, cellH: 30,
      values: mkVals(4, [1, 2, 4], [3, 5, 6, 7, 11, 13, 14, 15]), showMinterms: true,
      loops: [
        { r1: 0, c1: 1, r2: 1, c2: 2, colorIdx: 0, label: "A'D" },
        { r1: 0, c1: 2, r2: 1, c2: 3, colorIdx: 1, inset: 6, label: "A'C" },
        { r1: 1, c1: 0, r2: 1, c2: 3, colorIdx: 2, inset: 8, label: "A'B" }
      ]
    });
    let cb = txt(95, 20, "วงจรจัดรูป X = A'(B + C + D)", { anchor: "middle", size: 11.5, fill: NS.accent });
    cb += txt(12, 50, "A") + wire("M28,46 L52,46") + drawGate("NOT", 52, 46) + wire("M86,46 L118,46 L118,74 L132,74");
    cb += txt(12, 86, "B") + txt(12, 102, "C") + txt(12, 118, "D");
    cb += wire("M28,82 L58,82 M28,98 L58,98 M28,114 L58,114");
    cb += drawGate("OR", 52, 98) + wire("M96,98 L118,98 L118,92 L132,92");
    cb += drawGate("AND", 132, 83) + wire("M173,83 L195,83") + txt(200, 87, "X", { fill: NS.accent });

    let b = `<g transform="translate(0,0)">${km.body}</g>`;
    b += `<g transform="translate(${km.w + 18}, 26)">${cb}</g>`;
    return wrapSvg(km.w + 240, Math.max(km.h, 195), b);
  })();

  // =========================================================================
  // Section 4.6 SVGs (NAND & NOR Universal Implementation)
  // =========================================================================
  S.ch4_fig421 = (() => {
    let b = "";
    b += txt(240, 16, "รูปที่ 4.21 การประยุกต์ใช้เกตแบบแนนด์ (NAND) เป็นเกตพื้นฐาน", { anchor: "middle", size: 11.5, fill: NS.accent });
    // NOT
    b += txt(12, 46, "A") + wire("M28,42 L56,42 L56,34 L70,34 M56,42 L56,50 L70,50") + dot(56, 42);
    b += drawGate("NAND", 70, 42) + wire("M119,42 L152,42") + txt(158, 46, "A' (NOT)");
    // AND
    b += txt(12, 88, "A") + txt(12, 104, "B") + wire("M28,84 L70,84 M28,100 L70,100");
    b += drawGate("NAND", 70, 92) + wire("M119,92 L148,92 L148,84 L160,84 M148,92 L148,100 L160,100") + dot(148, 92);
    b += drawGate("NAND", 160, 92) + wire("M209,92 L242,92") + txt(248, 96, "AB (AND)");
    // OR
    b += txt(12, 146, "A") + txt(12, 194, "B");
    b += wire("M28,142 L56,142 L56,134 L70,134 M56,142 L56,150 L70,150") + dot(56, 142);
    b += drawGate("NAND", 70, 142) + wire("M119,142 L146,142 L146,158 L160,158");
    b += wire("M28,190 L56,190 L56,182 L70,182 M56,190 L56,198 L70,198") + dot(56, 190);
    b += drawGate("NAND", 70, 190) + wire("M119,190 L146,190 L146,174 L160,174");
    b += drawGate("NAND", 160, 166) + wire("M209,166 L242,166") + txt(248, 170, "(A'B')' = A + B (OR)");
    return wrapSvg(480, 218, b);
  })();

  S.ch4_fig422 = (() => {
    let b = "";
    b += txt(110, 18, "(ก) แอนด์-อินเวอร์ท (AND-Invert)", { anchor: "middle", size: 11, fill: NS.accent });
    b += txt(12, 46, "x") + txt(12, 58, "y") + txt(12, 70, "z") + wire("M26,42 L56,42 M26,54 L56,54 M26,66 L56,66");
    b += drawGate("NAND", 56, 54) + wire("M105,54 L132,54") + txt(138, 58, "(xyz)'");

    const rx = 240;
    b += txt(rx + 115, 18, "(ข) อินเวอร์ท-ออร์ (Invert-OR)", { anchor: "middle", size: 11, fill: NS.teal });
    b += txt(rx + 12, 46, "x") + txt(rx + 12, 58, "y") + txt(rx + 12, 70, "z");
    b += wire(`M${rx + 26},45 L${rx + 56},45 M${rx + 26},54 L${rx + 60},54 M${rx + 26},63 L${rx + 56},63`);
    b += drawGateInvIn("INV_OR", rx + 56, 54) + wire(`M${rx + 102},54 L${rx + 126},54`) + txt(rx + 131, 58, "x'+y'+z' = (xyz)'");
    return wrapSvg(500, 92, b);
  })();

  S.ch4_fig423 = (() => {
    let b = "";
    // (a) AND-OR
    b += txt(82, 16, "(ก) AND-OR", { anchor: "middle", size: 11, fill: NS.muted });
    b += txt(6, 38, "A") + txt(6, 52, "B") + wire("M20,34 L42,34 M20,48 L42,48");
    b += drawGate("AND", 42, 41) + wire("M83,41 L102,41 L102,55 L114,55");
    b += txt(6, 78, "C") + txt(6, 92, "D") + wire("M20,74 L42,74 M20,88 L42,88");
    b += drawGate("AND", 42, 81) + wire("M83,81 L102,81 L102,71 L114,71");
    b += drawGate("OR", 108, 63) + wire("M152,63 L166,63") + txt(169, 67, "F");

    // (b) NAND + Invert-OR (bubbles cancel on wires)
    const bx = 185;
    b += txt(bx + 85, 16, "(ข) แปลงเป็น Invert-OR", { anchor: "middle", size: 11, fill: NS.teal });
    b += txt(bx + 6, 38, "A") + txt(bx + 6, 52, "B") + wire(`M${bx + 20},34 L${bx + 42},34 M${bx + 20},48 L${bx + 42},48`);
    b += drawGate("NAND", bx + 42, 41) + wire(`M${bx + 91},41 L${bx + 104},41 L${bx + 104},54 L${bx + 114},54`);
    b += txt(bx + 6, 78, "C") + txt(bx + 6, 92, "D") + wire(`M${bx + 20},74 L${bx + 42},74 M${bx + 20},88 L${bx + 42},88`);
    b += drawGate("NAND", bx + 42, 81) + wire(`M${bx + 91},81 L${bx + 104},81 L${bx + 104},72 L${bx + 114},72`);
    b += drawGateInvIn("INV_OR", bx + 114, 63) + wire(`M${bx + 160},63 L${bx + 174},63`) + txt(bx + 177, 67, "F");

    // (c) All NAND
    const cx = 180;
    b += txt(cx + 85, 118, "(ค) วงจรเกตแบบ NAND อย่างเดียว: F = ((AB)'(CD)')'", { anchor: "middle", size: 11, fill: NS.accent });
    b += txt(cx + 6, 140, "A") + txt(cx + 6, 154, "B") + wire(`M${cx + 20},136 L${cx + 42},136 M${cx + 20},150 L${cx + 42},150`);
    b += drawGate("NAND", cx + 42, 143) + wire(`M${cx + 91},143 L${cx + 106},143 L${cx + 106},156 L${cx + 116},156`);
    b += txt(cx + 6, 180, "C") + txt(cx + 6, 194, "D") + wire(`M${cx + 20},176 L${cx + 42},176 M${cx + 20},190 L${cx + 42},190`);
    b += drawGate("NAND", cx + 42, 183) + wire(`M${cx + 91},183 L${cx + 106},183 L${cx + 106},172 L${cx + 116},172`);
    b += drawGate("NAND", cx + 116, 164) + wire(`M${cx + 165},164 L${cx + 180},164`) + txt(cx + 184, 168, "F", { fill: NS.accent });
    return wrapSvg(390, 210, b);
  })();

  S.ch4_ex411 = (() => {
    const km = buildKmapInner({
      vars: 3, rowLabel: "x", colLabel: "yz",
      title: "(ก) K-Map: F = xy' + x'y + z", gx: 44, gy: 44, cellW: 38, cellH: 32,
      values: mkVals(3, [1, 2, 3, 4, 5, 7]), showMinterms: true,
      loops: [
        { r1: 0, c1: 1, r2: 1, c2: 2, colorIdx: 0, label: "z" },
        { r1: 0, c1: 2, r2: 0, c2: 3, colorIdx: 1, inset: 6, label: "x'y" },
        { r1: 1, c1: 0, r2: 1, c2: 1, colorIdx: 2, inset: 7, label: "xy'" }
      ]
    });
    let cb = txt(105, 18, "(ข) วงจร NAND เท่านั้น: ((xy')'(x'y)'z')'", { anchor: "middle", size: 11, fill: NS.accent });
    cb += txt(10, 44, "x") + txt(10, 60, "y'") + wire("M26,40 L58,40 M26,56 L58,56");
    cb += drawGate("NAND", 58, 48) + wire("M107,48 L138,48 L138,76 L152,76");
    cb += txt(10, 86, "x'") + txt(10, 102, "y") + wire("M26,82 L58,82 M26,98 L58,98");
    cb += drawGate("NAND", 58, 90) + wire("M107,90 L152,90");
    cb += txt(10, 130, "z'") + wire("M26,126 L138,126 L138,104 L152,104");
    cb += drawGate("NAND", 152, 90) + wire("M201,90 L228,90") + txt(232, 94, "F", { fill: NS.accent });

    let b = `<g transform="translate(0,0)">${km.body}</g>`;
    b += `<g transform="translate(${km.w + 14}, 10)">${cb}</g>`;
    return wrapSvg(km.w + 265, Math.max(km.h, 175), b);
  })();

  S.ch4_fig425 = (() => {
    let b = "";
    b += txt(245, 16, "รูปที่ 4.25 วงจรหลายระดับ F = A(CD + B) + BC'", { anchor: "middle", size: 11.5, fill: NS.accent });
    // (a) AND-OR
    b += txt(48, 36, "(ก) แบบ AND-OR", { size: 10.5, fill: NS.muted });
    b += txt(12, 54, "C") + txt(12, 70, "D") + wire("M28,50 L62,50 M28,66 L62,66");
    b += drawGate("AND", 62, 58) + wire("M103,58 L128,58 L128,74 L142,74");
    b += txt(12, 94, "B") + wire("M28,90 L142,90");
    b += drawGate("OR", 136, 82) + wire("M180,82 L208,82 L208,96 L220,96");
    b += txt(12, 118, "A") + wire("M28,114 L220,114");
    b += drawGate("AND", 220, 105) + wire("M261,105 L292,105 L292,120 L306,120");
    b += txt(12, 146, "B") + txt(12, 162, "C'") + wire("M28,142 L62,142 M28,158 L62,158");
    b += drawGate("AND", 62, 150) + wire("M103,150 L292,150 L292,136 L306,136");
    b += drawGate("OR", 300, 128) + wire("M344,128 L374,128") + txt(380, 132, "F");

    // (b) All NAND (note B becomes B' due to odd inversion parity)
    const yOff = 178;
    b += txt(48, yOff + 14, "(ข) แบบ NAND ทั้งวงจร (สังเกตอินพุต B ระดับคี่ต้องกลับเป็น B')", { size: 10.5, fill: NS.teal });
    b += txt(12, yOff + 34, "C") + txt(12, yOff + 50, "D") + wire(`M28,${yOff + 30} L62,${yOff + 30} M28,${yOff + 46} L62,${yOff + 46}`);
    b += drawGate("NAND", 62, yOff + 38) + wire(`M111,${yOff + 38} L128,${yOff + 38} L128,${yOff + 54} L138,${yOff + 54}`);
    b += txt(12, yOff + 74, "B'") + wire(`M28,${yOff + 70} L138,${yOff + 70}`);
    b += drawGate("NAND", 138, yOff + 62) + wire(`M187,${yOff + 62} L208,${yOff + 62} L208,${yOff + 76} L220,${yOff + 76}`);
    b += txt(12, yOff + 98, "A") + wire(`M28,${yOff + 94} L220,${yOff + 94}`);
    b += drawGate("NAND", 220, yOff + 85) + wire(`M269,${yOff + 85} L292,${yOff + 85} L292,${yOff + 100} L302,${yOff + 100}`);
    b += txt(12, yOff + 126, "B") + txt(12, yOff + 142, "C'") + wire(`M28,${yOff + 122} L62,${yOff + 122} M28,${yOff + 138} L62,${yOff + 138}`);
    b += drawGate("NAND", 62, yOff + 130) + wire(`M111,${yOff + 130} L292,${yOff + 130} L292,${yOff + 116} L302,${yOff + 116}`);
    b += drawGate("NAND", 302, yOff + 108) + wire(`M351,${yOff + 108} L374,${yOff + 108}`) + txt(380, yOff + 112, "F", { fill: NS.teal });
    return wrapSvg(490, 345, b);
  })();

  S.ch4_fig426 = (() => {
    let b = "";
    b += txt(245, 16, "รูปที่ 4.26 วงจร F = (AB' + A'B)(C + D') รูป (ก) AND-OR และ (ข) NAND อย่างเดียว", { anchor: "middle", size: 11, fill: NS.accent });
    // (a)
    b += txt(48, 36, "(ก) AND-OR", { size: 10.5, fill: NS.muted });
    b += txt(12, 54, "A") + txt(12, 70, "B'") + wire("M28,50 L60,50 M28,66 L60,66");
    b += drawGate("AND", 60, 58) + wire("M101,58 L130,58 L130,72 L144,72");
    b += txt(12, 94, "A'") + txt(12, 110, "B") + wire("M28,90 L60,90 M28,106 L60,106");
    b += drawGate("AND", 60, 98) + wire("M101,98 L130,98 L130,88 L144,88");
    b += drawGate("OR", 138, 80) + wire("M182,80 L236,80 L236,96 L252,96");
    b += txt(12, 134, "C") + txt(12, 150, "D'") + wire("M28,130 L144,130 M28,146 L144,146");
    b += drawGate("OR", 138, 138) + wire("M182,138 L236,138 L236,112 L252,112");
    b += drawGate("AND", 252, 104) + wire("M293,104 L322,104") + txt(328, 108, "F");

    // (b) NAND-only: ((AB')'(A'B)')' NAND (C'D)' + output NAND inverter
    const y2 = 172;
    b += txt(48, y2 + 12, "(ข) NAND ล้วน: ((AB')'(A'B)')' · (C'D)' ทำตามขั้น (AB'+A'B)''(C+D')''", { size: 10.5, fill: NS.teal });
    b += txt(12, y2 + 32, "A") + txt(12, y2 + 48, "B'") + wire(`M28,${y2 + 28} L60,${y2 + 28} M28,${y2 + 44} L60,${y2 + 44}`);
    b += drawGate("NAND", 60, y2 + 36) + wire(`M109,${y2 + 36} L128,${y2 + 36} L128,${y2 + 50} L140,${y2 + 50}`);
    b += txt(12, y2 + 72, "A'") + txt(12, y2 + 88, "B") + wire(`M28,${y2 + 68} L60,${y2 + 68} M28,${y2 + 84} L60,${y2 + 84}`);
    b += drawGate("NAND", 60, y2 + 76) + wire(`M109,${y2 + 76} L128,${y2 + 76} L128,${y2 + 66} L140,${y2 + 66}`);
    b += drawGate("NAND", 140, y2 + 58) + wire(`M189,${y2 + 58} L232,${y2 + 58} L232,${y2 + 76} L246,${y2 + 76}`);
    b += txt(12, y2 + 114, "C'") + txt(12, y2 + 130, "D") + wire(`M28,${y2 + 110} L140,${y2 + 110} M28,${y2 + 126} L140,${y2 + 126}`);
    b += drawGate("NAND", 140, y2 + 118) + wire(`M189,${y2 + 118} L232,${y2 + 118} L232,${y2 + 92} L246,${y2 + 92}`);
    b += drawGate("NAND", 246, y2 + 84) + wire(`M295,${y2 + 84} L318,${y2 + 84} L318,${y2 + 76} L330,${y2 + 76} M318,${y2 + 84} L318,${y2 + 92} L330,${y2 + 92}`) + dot(318, y2 + 84);
    b += drawGate("NAND", 330, y2 + 84) + wire(`M379,${y2 + 84} L402,${y2 + 84}`) + txt(408, y2 + 88, "F", { fill: NS.teal });
    return wrapSvg(490, 326, b);
  })();

  S.ch4_fig427 = (() => {
    let b = "";
    b += txt(240, 16, "รูปที่ 4.27 การประยุกต์ใช้เกตแบบนอร์ (NOR) เป็นเกตพื้นฐาน", { anchor: "middle", size: 11.5, fill: NS.accent });
    // NOT
    b += txt(12, 46, "A") + wire("M28,42 L56,42 L56,34 L74,34 M56,42 L56,50 L74,50") + dot(56, 42);
    b += drawGate("NOR", 68, 42) + wire("M120,42 L152,42") + txt(158, 46, "A' (NOT)");
    // OR
    b += txt(12, 88, "A") + txt(12, 104, "B") + wire("M28,84 L74,84 M28,100 L74,100");
    b += drawGate("NOR", 68, 92) + wire("M120,92 L148,92 L148,84 L166,84 M148,92 L148,100 L166,100") + dot(148, 92);
    b += drawGate("NOR", 160, 92) + wire("M212,92 L242,92") + txt(248, 96, "A + B (OR)");
    // AND
    b += txt(12, 146, "A") + txt(12, 194, "B");
    b += wire("M28,142 L56,142 L56,134 L74,134 M56,142 L56,150 L74,150") + dot(56, 142);
    b += drawGate("NOR", 68, 142) + wire("M120,142 L146,142 L146,158 L166,158");
    b += wire("M28,190 L56,190 L56,182 L74,182 M56,190 L56,198 L74,198") + dot(56, 190);
    b += drawGate("NOR", 68, 190) + wire("M120,190 L146,190 L146,174 L166,174");
    b += drawGate("NOR", 160, 166) + wire("M212,166 L242,166") + txt(248, 170, "(A'+B')' = AB (AND)");
    return wrapSvg(480, 218, b);
  })();

  S.ch4_fig428 = (() => {
    let b = "";
    b += txt(110, 18, "(ก) ออร์-อินเวอร์ท (OR-Invert)", { anchor: "middle", size: 11, fill: NS.accent });
    b += txt(12, 46, "x") + txt(12, 58, "y") + txt(12, 70, "z") + wire("M26,42 L60,42 M26,54 L62,54 M26,66 L60,66");
    b += drawGate("NOR", 54, 54) + wire("M106,54 L132,54") + txt(138, 58, "(x+y+z)'");

    const rx = 235;
    b += txt(rx + 115, 18, "(ข) อินเวอร์ท-แอนด์ (Invert-AND)", { anchor: "middle", size: 11, fill: NS.teal });
    b += txt(rx + 12, 46, "x") + txt(rx + 12, 58, "y") + txt(rx + 12, 70, "z");
    b += wire(`M${rx + 26},45 L${rx + 56},45 M${rx + 26},54 L${rx + 58},54 M${rx + 26},63 L${rx + 56},63`);
    b += drawGateInvIn("INV_AND", rx + 56, 54) + wire(`M${rx + 100},54 L${rx + 124},54`) + txt(rx + 129, 58, "x'y'z' = (x+y+z)'");
    return wrapSvg(500, 92, b);
  })();

  S.ch4_fig429 = (() => {
    let b = "";
    b += txt(240, 16, "รูปที่ 4.29 F = (A + B)(C + D)E สร้างด้วยเกตแบบนอร์อย่างเดียว", { anchor: "middle", size: 11.5, fill: NS.accent });
    b += txt(16, 44, "A") + txt(16, 60, "B") + wire("M32,40 L72,40 M32,56 L72,56");
    b += drawGate("NOR", 66, 48) + wire("M118,48 L156,48 L156,74 L176,74");
    b += txt(16, 86, "C") + txt(16, 102, "D") + wire("M32,82 L72,82 M32,98 L72,98");
    b += drawGate("NOR", 66, 90) + wire("M118,90 L178,90");
    b += txt(16, 128, "E'") + wire("M32,124 L156,124 L156,104 L176,104");
    b += drawGate("NOR", 170, 90) + wire("M222,90 L264,90") + txt(270, 94, "F = ((A+B)'+(C+D)'+E')'", { fill: NS.accent });
    return wrapSvg(480, 146, b);
  })();

  S.ch4_fig430 = (() => {
    let b = "";
    b += txt(245, 16, "รูปที่ 4.30 แปลง F = (AB' + A'B)(C + D') ให้เป็นวงจร NOR ล้วน: (((A'+B)'+(A+B')')' + (C+D')')'", { anchor: "middle", size: 10.8, fill: NS.accent });
    b += txt(12, 44, "A'") + txt(12, 60, "B") + wire("M28,40 L68,40 M28,56 L68,56");
    b += drawGate("NOR", 62, 48) + wire("M114,48 L142,48 L142,64 L160,64");
    b += txt(12, 86, "A") + txt(12, 102, "B'") + wire("M28,82 L68,82 M28,98 L68,98");
    b += drawGate("NOR", 62, 90) + wire("M114,90 L142,90 L142,80 L160,80");
    b += drawGate("NOR", 154, 72) + wire("M206,72 L232,72 L232,88 L248,88");
    b += txt(12, 134, "C") + txt(12, 150, "D'") + wire("M28,130 L68,130 M28,146 L68,146");
    b += drawGate("NOR", 62, 138) + wire("M114,138 L232,138 L232,104 L248,104");
    b += drawGate("NOR", 242, 96) + wire("M294,96 L326,96") + txt(332, 100, "F", { fill: NS.accent });
    return wrapSvg(500, 168, b);
  })();

  // =========================================================================
  // Section 4.7 SVGs (Wired Logic & AOI)
  // =========================================================================
  S.ch4_fig431 = (() => {
    let b = "";
    // (a) Wired-AND Open-collector TTL
    b += txt(120, 16, "(ก) Wired-AND (Open-collector TTL)", { anchor: "middle", size: 11, fill: NS.accent });
    b += txt(12, 42, "A") + txt(12, 58, "B") + wire("M28,38 L58,38 M28,54 L58,54");
    b += drawGate("NAND", 58, 46) + wire("M107,46 L136,46 L136,70 L166,70");
    b += txt(12, 86, "C") + txt(12, 102, "D") + wire("M28,82 L58,82 M28,98 L58,98");
    b += drawGate("NAND", 58, 90) + wire("M107,90 L136,90 L136,70");
    b += dot(136, 70, 3.6, NS.accent);
    b += `<circle cx="136" cy="70" r="14" fill="none" stroke="${NS.accent}" stroke-width="1.4" stroke-dasharray="3 2"/>`;
    b += txt(172, 74, "F = (AB+CD)'", { size: 11, fill: NS.accent });

    // (b) Wired-OR ECL
    const rx = 255;
    b += txt(rx + 120, 16, "(ข) Wired-OR (ECL)", { anchor: "middle", size: 11, fill: NS.teal });
    b += txt(rx + 12, 42, "A") + txt(rx + 12, 58, "B") + wire(`M${rx + 28},38 L${rx + 64},38 M${rx + 28},54 L${rx + 64},54`);
    b += drawGate("NOR", rx + 58, 46) + wire(`M${rx + 110},46 L${rx + 136},46 L${rx + 136},70 L${rx + 162},70`);
    b += txt(rx + 12, 86, "C") + txt(rx + 12, 102, "D") + wire(`M${rx + 28},82 L${rx + 64},82 M${rx + 28},98 L${rx + 64},98`);
    b += drawGate("NOR", rx + 58, 90) + wire(`M${rx + 110},90 L${rx + 136},90 L${rx + 136},70`);
    b += dot(rx + 136, 70, 3.6, NS.teal);
    b += `<circle cx="${rx + 136}" cy="70" r="14" fill="none" stroke="${NS.teal}" stroke-width="1.4" stroke-dasharray="3 2"/>`;
    b += txt(rx + 166, 74, "F = [(A+B)(C+D)]'", { size: 11, fill: NS.teal });
    return wrapSvg(520, 120, b);
  })();

  S.ch4_fig432 = (() => {
    let b = "";
    b += txt(245, 16, "รูปที่ 4.32 วงจร 2 ระดับสมมูลกันของ F = (AB + CD + E)'", { anchor: "middle", size: 11.5, fill: NS.accent });
    // (a) AND-NOR
    b += txt(75, 34, "(ก) AND-NOR", { anchor: "middle", size: 10.5, fill: NS.muted });
    b += txt(8, 62, "A,B") + wire("M30,54 L52,54 M30,62 L52,62");
    b += drawGate("AND", 52, 58) + wire("M93,58 L114,58 L114,76 L126,76");
    b += txt(8, 96, "C,D") + wire("M30,90 L52,90 M30,96 L52,96");
    b += drawGate("AND", 52, 92) + wire("M93,92 L126,92");
    b += txt(8, 124, "E") + wire("M30,120 L114,120 L114,106 L126,106");
    b += drawGate("NOR", 120, 91) + wire("M172,91 L192,91") + txt(196, 95, "F");

    // (b) NAND-AND
    const bx = 250;
    b += txt(bx + 85, 34, "(ข) NAND-AND", { anchor: "middle", size: 10.5, fill: NS.teal });
    b += txt(bx + 8, 62, "A,B") + wire(`M${bx + 30},54 L${bx + 52},54 M${bx + 30},62 L${bx + 52},62`);
    b += drawGate("NAND", bx + 52, 58) + wire(`M${bx + 101},58 L${bx + 114},58 L${bx + 114},76 L${bx + 126},76`);
    b += txt(bx + 8, 96, "C,D") + wire(`M${bx + 30},90 L${bx + 52},90 M${bx + 30},96 L${bx + 52},96`);
    b += drawGate("NAND", bx + 52, 92) + wire(`M${bx + 101},92 L${bx + 126},92`);
    b += txt(bx + 8, 124, "E") + wire(`M${bx + 30},120 L${bx + 52},120`);
    b += drawGate("NOT", bx + 52, 120) + wire(`M${bx + 86},120 L${bx + 114},120 L${bx + 114},106 L${bx + 126},106`);
    b += drawGate("AND", bx + 126, 91) + wire(`M${bx + 167},91 L${bx + 190},91`) + txt(bx + 194, 95, "F", { fill: NS.teal });
    return wrapSvg(480, 144, b);
  })();

  // =========================================================================
  // Section 4.8 SVGs (XOR & Parity)
  // =========================================================================
  S.ch4_fig433 = (() => {
    let b = "";
    b += txt(240, 16, "รูปที่ 4.33 วงจรเกต XOR (ก) แบบ AND-OR ทั่วไป และ (ข) แบบใช้ NAND 4 ตัว", { anchor: "middle", size: 11, fill: NS.accent });
    // (a) General x⊕y = xy' + x'y
    b += txt(8, 54, "x") + txt(8, 102, "y");
    b += wire("M24,50 L108,50 M24,98 L108,98");
    b += dot(44, 50) + wire("M44,50 L44,82 L58,82") + drawGate("NOT", 58, 82) + wire("M92,82 L108,82");
    b += dot(52, 98) + wire("M52,98 L52,66 L58,66") + drawGate("NOT", 58, 66) + wire("M92,66 L108,66");
    b += drawGate("AND", 108, 58) + wire("M149,58 L170,58 L170,70 L184,70");
    b += drawGate("AND", 108, 90) + wire("M149,90 L170,90 L170,84 L184,84");
    b += drawGate("OR", 178, 77) + wire("M222,77 L244,77") + txt(248, 81, "x⊕y");

    // (b) 4-NAND XOR
    const rx = 285;
    b += txt(rx + 6, 48, "x") + txt(rx + 6, 108, "y");
    b += wire(`M${rx + 20},44 L${rx + 96},44 M${rx + 20},104 L${rx + 96},104`);
    b += dot(rx + 32, 44) + wire(`M${rx + 32},44 L${rx + 32},68 L${rx + 42},68`);
    b += dot(rx + 32, 104) + wire(`M${rx + 32},104 L${rx + 32},82 L${rx + 42},82`);
    b += drawGate("NAND", rx + 42, 75);
    b += wire(`M${rx + 91},75 L${rx + 91},58 L${rx + 96},58 M${rx + 91},75 L${rx + 91},90 L${rx + 96},90`) + dot(rx + 91, 75);
    b += drawGate("NAND", rx + 96, 51) + wire(`M${rx + 145},51 L${rx + 158},51 L${rx + 158},66 L${rx + 168},66`);
    b += drawGate("NAND", rx + 96, 97) + wire(`M${rx + 145},97 L${rx + 158},97 L${rx + 158},82 L${rx + 168},82`);
    b += drawGate("NAND", rx + 168, 74) + wire(`M${rx + 217},74 L${rx + 234},74`) + txt(rx + 238, 78, "x⊕y", { fill: NS.accent });
    return wrapSvg(560, 126, b);
  })();

  S.ch4_fig434 = sideBySide([
    buildKmapInner({
      vars: 3, rowLabel: "A", colLabel: "BC",
      title: "(ก) ฟังก์ชันคี่: F = A ⊕ B ⊕ C = Σ(1,2,4,7)", gx: 44, gy: 44, cellW: 40, cellH: 34,
      values: mkVals(3, [1, 2, 4, 7]), showMinterms: true
    }),
    buildKmapInner({
      vars: 3, rowLabel: "A", colLabel: "BC",
      title: "(ข) ฟังก์ชันคู่: F = (A ⊕ B ⊕ C)' = Σ(0,3,5,6)", gx: 44, gy: 44, cellW: 40, cellH: 34,
      values: mkVals(3, [0, 3, 5, 6]), showMinterms: true
    })
  ], 20);

  S.ch4_fig435 = (() => {
    let b = "";
    // (a) 3-input odd
    b += txt(95, 16, "(ก) ฟังก์ชันคี่ 3 อินพุต", { anchor: "middle", size: 11, fill: NS.accent });
    b += txt(12, 42, "A") + txt(12, 58, "B") + txt(12, 86, "C");
    b += wire("M28,38 L66,38 M28,54 L66,54");
    b += drawGate("XOR", 60, 46) + wire("M104,46 L124,46 L124,62 L138,62");
    b += wire("M28,82 L124,82 L124,74 L138,74");
    b += drawGate("XOR", 132, 68) + wire("M176,68 L198,68") + txt(202, 72, "A ⊕ B ⊕ C");

    // (b) 3-input even (XOR + XNOR)
    const rx = 285;
    b += txt(rx + 95, 16, "(ข) ฟังก์ชันคู่ 3 อินพุต", { anchor: "middle", size: 11, fill: NS.teal });
    b += txt(rx + 12, 42, "A") + txt(rx + 12, 58, "B") + txt(rx + 12, 86, "C");
    b += wire(`M${rx + 28},38 L${rx + 66},38 M${rx + 28},54 L${rx + 66},54`);
    b += drawGate("XOR", rx + 60, 46) + wire(`M${rx + 104},46 L${rx + 124},46 L${rx + 124},62 L${rx + 138},62`);
    b += wire(`M${rx + 28},82 L${rx + 124},82 L${rx + 124},74 L${rx + 138},74`);
    b += drawGate("XNOR", rx + 132, 68) + wire(`M${rx + 184},68 L${rx + 202},68`) + txt(rx + 206, 72, "(A ⊕ B ⊕ C)'");
    return wrapSvg(575, 102, b);
  })();

  S.ch4_fig436 = sideBySide([
    buildKmapInner({
      vars: 4, rowLabel: "AB", colLabel: "CD",
      title: "(ก) ฟังก์ชันคี่: A ⊕ B ⊕ C ⊕ D", gx: 46, gy: 44, cellW: 38, cellH: 30,
      values: mkVals(4, [1, 2, 4, 7, 8, 11, 13, 14]), showMinterms: true
    }),
    buildKmapInner({
      vars: 4, rowLabel: "AB", colLabel: "CD",
      title: "(ข) ฟังก์ชันคู่: (A ⊕ B ⊕ C ⊕ D)'", gx: 46, gy: 44, cellW: 38, cellH: 30,
      values: mkVals(4, [0, 3, 5, 6, 9, 10, 12, 15]), showMinterms: true
    })
  ], 20);

  S.ch4_fig437 = (() => {
    let b = "";
    // (a) 3-bit Even Parity Generator
    b += txt(105, 16, "(ก) วงจรสร้างพาริตี้คู่ 3 บิต (P = x ⊕ y ⊕ z)", { anchor: "middle", size: 11, fill: NS.accent });
    b += txt(12, 44, "x") + txt(12, 60, "y") + txt(12, 88, "z");
    b += wire("M28,40 L64,40 M28,56 L64,56");
    b += drawGate("XOR", 58, 48) + wire("M102,48 L124,48 L124,64 L138,64");
    b += wire("M28,84 L124,84 L124,76 L138,76");
    b += drawGate("XOR", 132, 70) + wire("M176,70 L200,70") + txt(206, 74, "P", { fill: NS.accent });

    // (b) 4-bit Even Parity Checker
    const rx = 250;
    b += txt(rx + 115, 16, "(ข) วงจรตรวจพาริตี้คู่ 4 บิต (C = x ⊕ y ⊕ z ⊕ P)", { anchor: "middle", size: 11, fill: NS.teal });
    b += txt(rx + 12, 42, "x") + txt(rx + 12, 58, "y") + wire(`M${rx + 28},38 L${rx + 64},38 M${rx + 28},54 L${rx + 64},54`);
    b += drawGate("XOR", rx + 58, 46) + wire(`M${rx + 102},46 L${rx + 124},46 L${rx + 124},62 L${rx + 138},62`);
    b += txt(rx + 12, 86, "z") + txt(rx + 12, 102, "P") + wire(`M${rx + 28},82 L${rx + 64},82 M${rx + 28},98 L${rx + 64},98`);
    b += drawGate("XOR", rx + 58, 90) + wire(`M${rx + 102},90 L${rx + 124},90 L${rx + 124},74 L${rx + 138},74`);
    b += drawGate("XOR", rx + 132, 68) + wire(`M${rx + 176},68 L${rx + 202},68`) + txt(rx + 208, 72, "C (Error)", { fill: NS.teal });
    return wrapSvg(520, 120, b);
  })();

  // =========================================================================
  // Exercise 4.1 - 4.10 Solution & Question SVGs
  // =========================================================================
  S.ch4_ex41_1 = buildKmapGrid({
    vars: 3, rowLabel: "x", colLabel: "yz",
    title: "เฉลย 4.1.1: F(x,y,z) = Σ(0,2,6,7) = x'z' + xy",
    values: mkVals(3, [0, 2, 6, 7]), showMinterms: true,
    loops: [
      { r1: 0, r2: 0, wrapCols: true, colorIdx: 0, label: "x'z'" },
      { r1: 1, c1: 2, r2: 1, c2: 3, colorIdx: 1, label: "xy" }
    ]
  });

  S.ch4_ex41_2 = buildKmapGrid({
    vars: 3, rowLabel: "A", colLabel: "BC",
    title: "เฉลย 4.1.2: F(A,B,C) = Σ(0,2,3,4,6) = A'B + C'",
    values: mkVals(3, [0, 2, 3, 4, 6]), showMinterms: true,
    loops: [
      { r1: 0, r2: 1, wrapCols: true, colorIdx: 0, label: "C' (4 ช่อง)" },
      { r1: 0, c1: 2, r2: 0, c2: 3, colorIdx: 1, inset: 6, label: "A'B" }
    ]
  });

  S.ch4_ex42_1 = buildKmapGrid({
    vars: 4, rowLabel: "wx", colLabel: "yz",
    title: "เฉลย 4.2.1: F(w,x,y,z) = Σ(1,4,5,6,12,14,15) = xz' + w'y'z + wxy",
    values: mkVals(4, [1, 4, 5, 6, 12, 14, 15]), showMinterms: true,
    loops: [
      { r1: 1, r2: 2, wrapCols: true, colorIdx: 0, label: "xz'" },
      { r1: 0, c1: 1, r2: 1, c2: 1, colorIdx: 1, inset: 6, label: "w'y'z" },
      { r1: 2, c1: 2, r2: 2, c2: 3, colorIdx: 2, inset: 7, label: "wxy" }
    ]
  });

  S.ch4_ex42_2 = buildKmapGrid({
    vars: 4, rowLabel: "AB", colLabel: "CD",
    title: "เฉลย 4.2.2: F(A,B,C,D) = Σ(0,2,4,5,6,7,8,10,13,15) = BD + A'B + B'D'",
    values: mkVals(4, [0, 2, 4, 5, 6, 7, 8, 10, 13, 15]), showMinterms: true,
    loops: [
      { r1: 1, c1: 1, r2: 2, c2: 2, colorIdx: 0, label: "BD" },
      { r1: 1, c1: 0, r2: 1, c2: 3, colorIdx: 1, inset: 6, label: "A'B" },
      { corners: true, colorIdx: 2, inset: 8, label: "B'D'" }
    ]
  });

  S.ch4_ex43_1 = buildKmap5({
    values: mkVals(5, [0, 1, 4, 5, 16, 17, 21, 25, 29]), showMinterms: true,
    loops0: [
      { r1: 0, c1: 0, r2: 1, c2: 1, colorIdx: 0 }, // 0,1,4,5 -> A'B'D'
      { r1: 0, c1: 0, r2: 0, c2: 1, colorIdx: 1, inset: 5 } // 0,1 + 16,17 -> B'C'D'
    ],
    loops1: [
      { r1: 0, c1: 0, r2: 0, c2: 1, colorIdx: 1, inset: 5 }, // 16,17 + 0,1 -> B'C'D'
      { r1: 0, c1: 1, r2: 3, c2: 1, colorIdx: 2, inset: 8 }  // 17,21,25,29 -> AD'E
    ],
    legend: [
      { colorIdx: 0, label: "A'B'D' (0,1,4,5)" },
      { colorIdx: 1, label: "B'C'D' (0,1,16,17 ทะลุ 2 แผ่น)" },
      { colorIdx: 2, label: "AD'E (17,21,25,29)" }
    ]
  });

  S.ch4_ex43_2 = buildKmap5({
    values: mkVals(5, [0, 1, 4, 5, 6, 10, 14, 16, 20, 21, 22, 26, 30]), showMinterms: true,
    loops0: [
      { r1: 0, c1: 0, r2: 1, c2: 1, colorIdx: 0 }, // A'B'D' (0,1,4,5)
      { r1: 0, c1: 0, r2: 1, c2: 0, colorIdx: 1, inset: 5 }, // B'D'E' (0,4,16,20)
      { r1: 1, c1: 0, r2: 1, c2: 1, colorIdx: 2, inset: 7 }, // B'CD' (4,5,20,21)
      { r1: 2, c1: 3, r2: 3, c2: 3, colorIdx: 3, inset: 4 }, // BDE' (14,10,30,26)
      { r1: 1, c1: 3, r2: 2, c2: 3, colorIdx: 4, inset: 7 }  // CDE' (6,14,22,30)
    ],
    loops1: [
      { r1: 0, c1: 0, r2: 1, c2: 0, colorIdx: 1, inset: 5 }, // B'D'E' (0,4,16,20)
      { r1: 1, c1: 0, r2: 1, c2: 1, colorIdx: 2, inset: 7 }, // B'CD' (4,5,20,21)
      { r1: 2, c1: 3, r2: 3, c2: 3, colorIdx: 3, inset: 4 }, // BDE' (14,10,30,26)
      { r1: 1, c1: 3, r2: 2, c2: 3, colorIdx: 4, inset: 7 }  // CDE' (6,14,22,30)
    ],
    legend: [
      { colorIdx: 0, label: "A'B'D' (0,1,4,5)" },
      { colorIdx: 1, label: "B'D'E' (0,4,16,20)" },
      { colorIdx: 2, label: "B'CD' (4,5,20,21)" },
      { colorIdx: 3, label: "BDE' (10,14,26,30)" },
      { colorIdx: 4, label: "CDE' (6,14,22,30)" }
    ]
  });

  S.ch4_ex43_slide_kmap = buildKmapGrid({
    vars: 4, rowLabel: "ab", colLabel: "cd",
    title: "เฉลย 4.3 (สไลด์): F(a,b,c,d) = Σ(7,11,13,14,15)",
    values: mkVals(4, [7, 11, 13, 14, 15]), showMinterms: true,
    loops: [
      { r1: 1, c1: 2, r2: 2, c2: 2, colorIdx: 0, label: "bcd" },
      { r1: 2, c1: 1, r2: 2, c2: 2, colorIdx: 1, inset: 6, label: "acd" },
      { r1: 2, c1: 2, r2: 2, c2: 3, colorIdx: 2, inset: 8, label: "abc" },
      { r1: 2, c1: 2, r2: 3, c2: 2, colorIdx: 3, inset: 10, label: "abd" }
    ]
  });

  S.ch4_ex43_slide_circ = (() => {
    let b = "";
    b += txt(165, 16, "วงจรให้คะแนนมวย: F = abd + bcd + acd + abc", { anchor: "middle", size: 11.5, fill: NS.accent });
    const terms = ["a,b,d", "b,c,d", "a,c,d", "a,b,c"];
    const ys = [44, 78, 112, 146];
    ys.forEach((y, i) => {
      b += txt(12, y + 4, terms[i], { size: 11 });
      b += wire(`M50,${y} L90,${y}`);
      b += drawGate("AND", 90, y);
      const targetY = 85 + (i - 1.5) * 6;
      b += wire(`M131,${y} L162,${y} L162,${targetY} L180,${targetY}`);
    });
    b += drawGate("OR", 174, 85) + wire("M218,85 L254,85") + txt(260, 89, "F (ให้คะแนน)", { fill: NS.accent });
    return wrapSvg(350, 174, b);
  })();

  S.ch4_ex44_1 = buildKmapGrid({
    vars: 4, rowLabel: "AB", colLabel: "CD",
    title: "เฉลย 4.4.1: F = Σ(1,3,5,7,9,15) + X(4,6,12,13) = A'D + BD + C'D",
    values: mkVals(4, [1, 3, 5, 7, 9, 15], [4, 6, 12, 13]), showMinterms: true,
    loops: [
      { r1: 0, c1: 1, r2: 1, c2: 2, colorIdx: 0, label: "A'D" },
      { r1: 1, c1: 1, r2: 2, c2: 2, colorIdx: 1, inset: 6, label: "BD" },
      { r1: 0, c1: 1, r2: 3, c2: 1, colorIdx: 2, inset: 8, label: "C'D" }
    ]
  });

  S.ch4_ex44_2 = buildKmapGrid({
    vars: 4, rowLabel: "AB", colLabel: "CD",
    title: "เฉลย 4.4.2: ตารางความจริง → Σ(5,6,7,8,9)+X(10..15) = A + BD + BC",
    values: mkVals(4, [5, 6, 7, 8, 9], [10, 11, 12, 13, 14, 15]), showMinterms: true,
    loops: [
      { r1: 2, c1: 0, r2: 3, c2: 3, colorIdx: 0, label: "A (8 ช่อง)" },
      { r1: 1, c1: 1, r2: 2, c2: 2, colorIdx: 1, inset: 6, label: "BD (4 ช่อง)" },
      { r1: 1, c1: 2, r2: 2, c2: 3, colorIdx: 2, inset: 8, label: "BC (4 ช่อง)" }
    ]
  });

  S.ch4_ex45_sol = (() => {
    const km = buildKmapInner({
      vars: 4, rowLabel: "AB", colLabel: "CD",
      title: "K-Map ข้อ 4.5: F = A + BC' + C'D'", gx: 46, gy: 44, cellW: 36, cellH: 28,
      values: mkVals(4, [0, 4, 5, 8, 9, 10, 11, 12, 13, 14, 15]), showMinterms: true,
      loops: [
        { r1: 2, c1: 0, r2: 3, c2: 3, colorIdx: 0, label: "A" },
        { r1: 1, c1: 0, r2: 2, c2: 1, colorIdx: 1, inset: 6, label: "BC'" },
        { r1: 0, c1: 0, r2: 3, c2: 0, colorIdx: 2, inset: 8, label: "C'D'" }
      ]
    });
    let cb = txt(105, 18, "วงจร 2 ระดับด้วยเกต NAND: ((A')'(BC')'(C'D')')'", { anchor: "middle", size: 10.5, fill: NS.accent });
    cb += txt(12, 42, "A'") + wire("M28,38 L142,38 L142,64 L156,64");
    cb += txt(12, 74, "B") + txt(12, 90, "C'") + wire("M28,70 L62,70 M28,86 L62,86");
    cb += drawGate("NAND", 62, 78) + wire("M111,78 L156,78");
    cb += txt(12, 116, "C'") + txt(12, 132, "D'") + wire("M28,112 L62,112 M28,128 L62,128");
    cb += drawGate("NAND", 62, 120) + wire("M111,120 L142,120 L142,92 L156,92");
    cb += drawGate("NAND", 156, 78) + wire("M205,78 L230,78") + txt(234, 82, "F", { fill: NS.accent });
    let b = `<g transform="translate(0,0)">${km.body}</g>`;
    b += `<g transform="translate(${km.w + 12}, 14)">${cb}</g>`;
    return wrapSvg(km.w + 265, Math.max(km.h, 175), b);
  })();

  S.ch4_ex46_1 = (() => {
    let b = "";
    b += txt(240, 16, "เฉลย 4.6.1: E = A'BC + AB'C (ก) AND-OR และ (ข) NAND อย่างเดียว", { anchor: "middle", size: 11, fill: NS.accent });
    b += txt(12, 44, "A',B,C") + wire("M52,40 L74,40");
    b += drawGate("AND", 74, 40) + wire("M115,40 L138,40 L138,54 L152,54");
    b += txt(12, 78, "A,B',C") + wire("M52,74 L74,74");
    b += drawGate("AND", 74, 74) + wire("M115,74 L138,74 L138,66 L152,66");
    b += drawGate("OR", 146, 60) + wire("M190,60 L214,60") + txt(218, 64, "E");

    const rx = 250;
    b += txt(rx + 12, 44, "A',B,C") + wire(`M${rx + 52},40 L${rx + 74},40`);
    b += drawGate("NAND", rx + 74, 40) + wire(`M${rx + 123},40 L${rx + 140},40 L${rx + 140},52 L${rx + 150},52`);
    b += txt(rx + 12, 78, "A,B',C") + wire(`M${rx + 52},74 L${rx + 74},74`);
    b += drawGate("NAND", rx + 74, 74) + wire(`M${rx + 123},74 L${rx + 140},74 L${rx + 140},66 L${rx + 150},66`);
    b += drawGate("NAND", rx + 150, 59) + wire(`M${rx + 199},59 L${rx + 220},59`) + txt(rx + 224, 63, "E", { fill: NS.teal });
    return wrapSvg(500, 102, b);
  })();

  S.ch4_ex46_2 = (() => {
    let b = "";
    b += txt(240, 16, "เฉลย 4.6.2: F = ABC' + A'C + B'C (ก) AND-OR และ (ข) NAND-NAND", { anchor: "middle", size: 11, fill: NS.accent });
    const rows = [42, 76, 110];
    const lbls = ["A,B,C'", "A',C", "B',C"];
    rows.forEach((y, i) => {
      b += txt(10, y + 4, lbls[i], { size: 10.5 }) + wire(`M50,${y} L72,${y}`);
      b += drawGate("AND", 72, y) + wire(`M113,${y} L138,${y} L138,${76 + (i - 1) * 9} L152,${76 + (i - 1) * 9}`);
    });
    b += drawGate("OR", 146, 76) + wire("M190,76 L212,76") + txt(216, 80, "F");

    const rx = 250;
    rows.forEach((y, i) => {
      b += txt(rx + 10, y + 4, lbls[i], { size: 10.5 }) + wire(`M${rx + 50},${y} L${rx + 72},${y}`);
      b += drawGate("NAND", rx + 72, y) + wire(`M${rx + 121},${y} L${rx + 140},${y} L${rx + 140},${76 + (i - 1) * 9} L${rx + 150},${76 + (i - 1) * 9}`);
    });
    b += drawGate("NAND", rx + 150, 76) + wire(`M${rx + 199},76 L${rx + 220},76`) + txt(rx + 224, 80, "F", { fill: NS.teal });
    return wrapSvg(500, 134, b);
  })();

  S.ch4_ex47_sol = (() => {
    let b = "";
    b += txt(250, 16, "เฉลย 4.7: F = (AB + A'B')(CD' + C'D) ด้วยเกต NAND 2 อินพุตจำนวน 8 ตัว", { anchor: "middle", size: 11, fill: NS.accent });
    // Top block: (AB + A'B') -> NAND((AB)', (A'B')')
    b += txt(10, 44, "A") + txt(10, 60, "B") + wire("M26,40 L60,40 M26,56 L60,56");
    b += drawGate("NAND", 60, 48) + wire("M109,48 L140,48 L140,62 L152,62");
    b += txt(10, 86, "A'") + txt(10, 102, "B'") + wire("M26,82 L60,82 M26,98 L60,98");
    b += drawGate("NAND", 60, 90) + wire("M109,90 L140,90 L140,78 L152,78");
    b += drawGate("NAND", 152, 70) + wire("M201,70 L246,70 L246,102 L262,102");

    // Bottom block: (CD' + C'D) -> NAND((CD')', (C'D)')
    b += txt(10, 136, "C") + txt(10, 152, "D'") + wire("M26,132 L60,132 M26,148 L60,148");
    b += drawGate("NAND", 60, 140) + wire("M109,140 L140,140 L140,154 L152,154");
    b += txt(10, 178, "C'") + txt(10, 194, "D") + wire("M26,174 L60,174 M26,190 L60,190");
    b += drawGate("NAND", 60, 182) + wire("M109,182 L140,182 L140,170 L152,170");
    b += drawGate("NAND", 152, 162) + wire("M201,162 L246,162 L246,120 L262,120");

    // Final AND using 2 NANDs
    b += drawGate("NAND", 262, 111) + wire("M311,111 L336,111 L336,103 L350,103 M336,111 L336,119 L350,119") + dot(336, 111);
    b += drawGate("NAND", 350, 111) + wire("M399,111 L430,111") + txt(435, 115, "F", { fill: NS.accent });
    return wrapSvg(495, 212, b);
  })();

  S.ch4_ex48_timing = timingDiagram({
    slotW: 24,
    xStart: 50,
    rowH: 38,
    showBitValues: false,
    labels: ["t₀", "", "", "", "", "", "t₆", "", "", "", "", "", "", "t₁₃", "", "", "", "", "t₁₈"],
    signals: [
      { name: "A", bits: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0], color: "#1e293b" },
      { name: "B", bits: [1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 0, 1], color: "#0d9488" },
      { name: "C", bits: [1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 0, 0, 1], color: "#d97706" },
      { name: "Y", bits: [0, 0, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0], color: "#2563eb" }
    ]
  });

  S.ch4_ex48_sol = (() => {
    const km = buildKmapInner({
      vars: 3, rowLabel: "A", colLabel: "BC",
      title: "K-Map ข้อ 4.8: Y = Σ(0,4,5,6,7) = A + B'C'", gx: 42, gy: 44, cellW: 36, cellH: 30,
      values: mkVals(3, [0, 4, 5, 6, 7], [], true), zeroAsBlank: false, showMinterms: true,
      loops: [
        { r1: 1, c1: 0, r2: 1, c2: 3, colorIdx: 0, label: "A (SOP)" },
        { r1: 0, c1: 0, r2: 1, c2: 0, colorIdx: 1, inset: 5, label: "B'C' (SOP)" }
      ]
    });
    let cb = txt(115, 16, "4.8.1 วงจร NAND ล้วน: Y = (A' · (B'C')')'", { anchor: "middle", size: 10.5, fill: NS.accent });
    cb += txt(8, 42, "A'") + wire("M26,38 L128,38 L128,50 L142,50");
    cb += txt(8, 66, "B'") + txt(8, 80, "C'") + wire("M26,62 L58,62 M26,76 L58,76");
    cb += drawGate("NAND", 58, 69) + wire("M107,69 L128,69 L128,66 L142,66");
    cb += drawGate("NAND", 142, 58) + wire("M191,58 L216,58") + txt(220, 62, "Y");

    cb += txt(115, 108, "4.8.2 วงจร NOR ล้วน: Y = ((A+B')' + (A+C')')'", { anchor: "middle", size: 10.5, fill: NS.teal });
    cb += txt(8, 130, "A,B'") + wire("M34,126 L62,126");
    cb += drawGate("NOR", 58, 128) + wire("M110,128 L128,128 L128,140 L146,140");
    cb += txt(8, 164, "A,C'") + wire("M34,160 L62,160");
    cb += drawGate("NOR", 58, 162) + wire("M110,162 L128,162 L128,154 L146,154");
    cb += drawGate("NOR", 140, 147) + wire("M192,147 L216,147") + txt(220, 151, "Y");

    let b = `<g transform="translate(0,18)">${km.body}</g>`;
    b += `<g transform="translate(${km.w + 14}, 6)">${cb}</g>`;
    return wrapSvg(km.w + 255, Math.max(km.h + 24, 195), b);
  })();

  S.ch4_ex49_sol = (() => {
    const km = buildKmapInner({
      vars: 3, rowLabel: "A", colLabel: "BC",
      title: "K-Map ข้อ 4.9 (วน 0 รูป POS): D = Π(0,1,3,4)", gx: 42, gy: 44, cellW: 36, cellH: 30,
      values: mkMaxVals(3, [0, 1, 3, 4]), zeroAsBlank: false, showMinterms: true,
      loops: [
        { r1: 0, c1: 0, r2: 1, c2: 0, colorIdx: 2, label: "B+C" },
        { r1: 0, c1: 1, r2: 0, c2: 2, colorIdx: 3, label: "A+C'" }
      ]
    });
    let cb = txt(115, 22, "วงจร NOR Gate ล้วน: D = ((A+C')' + (B+C)')'", { anchor: "middle", size: 11, fill: NS.accent });
    cb += txt(8, 52, "A, C'") + wire("M38,48 L64,48");
    cb += drawGate("NOR", 58, 50) + wire("M110,50 L132,50 L132,64 L152,64");
    cb += txt(8, 90, "B, C") + wire("M38,86 L64,86");
    cb += drawGate("NOR", 58, 88) + wire("M110,88 L132,88 L132,78 L152,78");
    cb += drawGate("NOR", 146, 71) + wire("M198,71 L226,71") + txt(232, 75, "D", { fill: NS.accent });
    let b = `<g transform="translate(0,0)">${km.body}</g>`;
    b += `<g transform="translate(${km.w + 14}, 14)">${cb}</g>`;
    return wrapSvg(km.w + 270, Math.max(km.h, 165), b);
  })();

  S.ch4_ex410_sol = sideBySide([
    buildKmapInner({
      vars: 4, rowLabel: "AB", colLabel: "CD",
      title: "รูป SOP: f = A'D + BC' + CD (ใช้ 1 และ X)", gx: 44, gy: 44, cellW: 36, cellH: 28,
      values: mkVals(4, [1, 3, 4, 7, 11], [5, 12, 13, 14, 15]), showMinterms: true,
      loops: [
        { r1: 0, c1: 1, r2: 1, c2: 2, colorIdx: 0, label: "A'D" },
        { r1: 1, c1: 0, r2: 2, c2: 1, colorIdx: 1, inset: 6, label: "BC'" },
        { r1: 0, c1: 2, r2: 3, c2: 2, colorIdx: 2, inset: 8, label: "CD" }
      ]
    }),
    buildKmapInner({
      vars: 4, rowLabel: "AB", colLabel: "CD",
      title: "รูป POS ที่ถูกต้อง: f = (B+D)(A'+C)(C'+D)", gx: 44, gy: 44, cellW: 36, cellH: 28,
      values: mkMaxVals(4, [0, 2, 6, 8, 9, 10], [5, 12, 13, 14, 15]), zeroAsBlank: false, showMinterms: true,
      loops: [
        { corners: true, colorIdx: 3, label: "(B+D)" },
        { r1: 2, c1: 0, r2: 3, c2: 1, colorIdx: 4, inset: 6, label: "(A'+C)" },
        { r1: 0, c1: 3, r2: 3, c2: 3, colorIdx: 2, inset: 8, label: "(C'+D)" }
      ]
    })
  ], 18);

  window.DIGITAL_SVGS = S;
})();

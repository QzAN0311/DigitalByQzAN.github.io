(() => {
  window.DIGITAL_CHAPTER_4 = window.DIGITAL_CHAPTER_4 || { topics: [], sets: {} };
  const R = String.raw;

  window.DIGITAL_CHAPTER_4.topics.push(
    // =========================================================================
    // TOPIC 4.1: ผังของคาร์นอสำหรับ 2 และ 3 ตัวแปร
    // =========================================================================
    {
      id: "t41",
      code: "4.1",
      shortTitle: "4.1 ผังคาร์นอ 2–3 ตัวแปร",
      title: "4.1 ผังของคาร์นอสำหรับ 2 และ 3 ตัวแปร",
      subtitle: "แนวคิด Veitch–Karnaugh, แผนผัง 2 ตัวแปร (4 ช่อง) และ 3 ตัวแปร (8 ช่อง), รหัสเกรย์, การจับกลุ่มข้ามขอบ",
      subtopics: [
        { id: "t41-intro", code: "4.1.1", title: "หลักการผังของคาร์นอ (K-Map) และผัง 2 ตัวแปร", keywords: "veitch karnaugh 2 ตัวแปร 4 ช่อง looping รูปที่ 4.1 4.2" },
        { id: "t41-rules", code: "4.1.2", title: "กฎการวนรอบ 2ⁿ ช่อง & การวนรอบที่เหมาะสม (สไลด์ p.15)", keywords: "looping rule overlapping 2^n เหมาะสม ไม่เหมาะสม สไลด์ 15" },
        { id: "t41-3var", code: "4.1.3", title: "ผังคาร์นอ 3 ตัวแปร (Gray Code) และการม้วนตารางข้ามขอบ", keywords: "3 ตัวแปร gray code ม้วนตาราง wrap around รูปที่ 4.3" },
        { id: "t41-sim", code: "4.1.4", title: "สื่อจำลองโต้ตอบ: K-Map Explorer (3–4 ตัวแปร)", keywords: "simulator k-map solver sop pos interactive" },
        { id: "t41-examples", code: "4.1.5", title: "ตัวอย่างที่ 4.1 – 4.4 และตัวอย่างสไลด์ (p.25–26)", keywords: "ตัวอย่าง 4.1 4.2 4.3 4.4 สไลด์ 25 26" }
      ],
      notesHtml: R`
        <div class="note-block" id="t41-intro">
          <h3 class="subtopic-heading">4.1.1 หลักการผังของคาร์นอ (Karnaugh's Map) และผัง 2 ตัวแปร</h3>
          <p>การลดทอนบูลีนฟังก์ชันด้วยพีชคณิตบูลีนอาจเกิดความยุ่งยากและผิดพลาดได้ง่ายเมื่อมีตัวแปรหลายตัว ในบทนี้จึงใช้วิธีตารางที่เสนอโดย <strong>Veitch</strong> และปรับปรุงโดย <strong>Karnaugh</strong> เรียกว่า <strong>ผังของคาร์นอ (K-Map)</strong></p>
          <ul class="note-list">
            <li><strong>ผังสำหรับ 2 ตัวแปร:</strong> มี $2^2 = 4$ ช่อง โดยแต่ละแถวและคอลัมน์แทนตัวแปร $x$ และ $y$</li>
            <li><strong>พิจารณามินเทอม (Minterms / SOP):</strong> ใส่ $1$ ในช่องที่ฟังก์ชันให้ค่า $1$ (เช่น รูปที่ 4.2(ก) $xy$, รูปที่ 4.2(ข) $x+y$)</li>
            <li><strong>พิจารณาแมกซ์เทอม (Maxterms / POS):</strong> ใส่ $0$ ในช่องที่ฟังก์ชันให้ค่า $0$ (เช่น รูปที่ 4.2(ค) $x'+y'$, รูปที่ 4.2(ง) $x'y'$)</li>
          </ul>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig41"></div>
            <div class="svg-caption">รูปที่ 4.1 ผังของคาร์นอสำหรับ 2 ตัวแปร: (ก) ลำดับช่อง (ข) มินเทอม (ค) แมกซ์เทอม</div>
          </div>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig42"></div>
            <div class="svg-caption">รูปที่ 4.2 การแทนค่าฟังก์ชัน 2 ตัวแปรลงในผังของคาร์นอ</div>
          </div>
        </div>

        <div class="note-block" id="t41-rules">
          <h3 class="subtopic-heading">4.1.2 กฎการวนรอบ (Looping) และเทคนิคจากสไลด์สอน</h3>
          <ol class="note-list">
            <li>วนรอบลอจิกที่พิจารณา ($1$ สำหรับ SOP หรือ $0$ สำหรับ POS) ให้เป็นกลุ่มสี่เหลี่ยมผืนผ้าหรือจัตุรัสขนาด $2^n$ ช่องที่ติดกันเท่านั้น ($1, 2, 4, 8, 16, \dots$) — ห้ามวนกลุ่มขนาด $3, 5, 6, 7$ และห้ามจับแนวทแยง</li>
            <li>ต้องจับกลุ่มให้ <strong>ใหญ่ที่สุดเท่าที่เป็นไปได้</strong> เพื่อตัดตัวแปรออกให้มากที่สุด และใช้จำนวนวงรอบน้อยที่สุด</li>
            <li>สามารถวนซ้ำช่องเดิมได้ (Overlapping) แต่กลุ่มใหม่ทุกกลุ่มต้องครอบคลุมช่องที่ยังไม่เคยวางวงรอบอย่างน้อย $1$ ช่อง</li>
            <li>ช่องขอบซ้าย–ขวา และขอบบน–ล่าง ของตารางถือว่า <strong>ติดกัน</strong> (เสมือนม้วนแผ่นตารางเป็นทรงกระบอกมาชนกัน)</li>
          </ol>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_slide_goodbad"></div>
            <div class="svg-caption">ตัวอย่างจากสไลด์ p.15: เปรียบเทียบการวนรอบแบบซ้ำซ้อน (ซ้าย) กับการวนรอบขนาดใหญ่ที่สุด (ขวา)</div>
          </div>
        </div>

        <div class="note-block" id="t41-3var">
          <h3 class="subtopic-heading">4.1.3 ผังคาร์นอสำหรับ 3 ตัวแปร ($2^3 = 8$ ช่อง)</h3>
          <p>หัวคอลัมน์เรียงตาม <strong>รหัสเกรย์ (Gray Code)</strong> คือ <code>00 → 01 → 11 → 10</code> เพื่อให้สองช่องที่ติดกันเปลี่ยนแปลงบิตเพียง $1$ บิต (เช่น $m_5 = xy'z$ กับ $m_7 = xyz$ เปลี่ยนเฉพาะ $y'$ เป็น $y$ จึงลดเหลือ $xz(y'+y)=xz$ ได้)</p>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig43"></div>
            <div class="svg-caption">รูปที่ 4.3 ผังของคาร์นอสำหรับ 3 ตัวแปร</div>
          </div>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_wrap3"></div>
            <div class="svg-caption">การจับกลุ่มข้ามขอบตารางซ้าย–ขวา: $m_0+m_2=x'z'$, $m_4+m_6=xz'$ และรวม 4 ช่องได้ $z'$</div>
          </div>
          <table class="data-table compact">
            <thead><tr><th>จำนวนช่องที่วนรอบ (3 ตัวแปร)</th><th>ผลลัพธ์ที่ได้</th></tr></thead>
            <tbody>
              <tr><td>วนรอบ $1$ ช่อง</td><td>ได้ $1$ เทอม $3$ ตัวแปร</td></tr>
              <tr><td>วนรอบ $2$ ช่องติดกัน</td><td>ได้ $1$ เทอม $2$ ตัวแปร</td></tr>
              <tr><td>วนรอบ $4$ ช่องติดกัน</td><td>ได้ $1$ เทอม $1$ ตัวแปร</td></tr>
              <tr><td>วนรอบ $8$ ช่องติดกัน</td><td>ฟังก์ชันให้ค่าเป็น $1$ ตลอด (Logic $1$)</td></tr>
            </tbody>
          </table>
        </div>

        <div class="sim-block" id="t41-sim" data-sim="kmap-explorer"></div>
      `,
      examples: [
        {
          id: "ch4-ex41",
          badge: "ตัวอย่างที่ 4.1",
          title: R`ลดทอนฟังก์ชันจากแมกซ์เทอม $F(x,y,z) = \prod(0,1,3,4,5)$`,
          prompt: R`จงลดทอนบูลีนฟังก์ชัน $F(x,y,z) = \prod(0,1,3,4,5)$ โดยใช้ผังของคาร์นอ (พร้อมตรวจคำตอบด้วยรูปแบบมินเทอม)`,
          workSpaceMm: 120,
          solution: R`
            <p><strong>1) วิธีแมกซ์เทอม (POS):</strong> ใส่ $0$ ลงในช่อง $0, 1, 3, 4, 5$ (<code>000, 001, 011, 100, 101</code>) แล้ววนรอบกลุ่ม $0$ ได้ $F = y(x+z')$</p>
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex41_pos"></div></div>
            <p><strong>2) ตรวจคำตอบด้วยมินเทอม (SOP):</strong> ช่องที่เหลือคือ $F(x,y,z) = \sum(2,6,7)$ ใส่ $1$ ลงใน <code>010, 110, 111</code> วนรอบได้</p>
            $$F = yz' + xy = y(x + z')$$
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex41_sop"></div></div>
          `
        },
        {
          id: "ch4-ex42",
          badge: "ตัวอย่างที่ 4.2",
          title: R`ลดทอนฟังก์ชัน $F(x,y,z) = \sum(2,3,4,5)$`,
          prompt: R`จงลดทอนบูลีนฟังก์ชัน $F(x,y,z) = \sum(2,3,4,5)$ โดยใช้ผังของคาร์นอ`,
          workSpaceMm: 110,
          solution: R`
            <p>ใส่ $1$ ลงในช่องมินเทอม $m_2, m_3, m_4, m_5$ (<code>010, 011, 100, 101</code>) แล้ววนรอบเป็น $2$ กลุ่ม กลุ่มละ $2$ ช่อง</p>
            $$F(x,y,z) = \sum(2,3,4,5) = x'y + xy'$$
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex42"></div></div>
          `
        },
        {
          id: "ch4-ex43",
          badge: "ตัวอย่างที่ 4.3",
          title: R`ลดทอน $F(x,y,z) = \sum(3,4,6,7)$ (SOP + ตรวจด้วย POS และพิสูจน์พีชคณิต)`,
          prompt: R`จงลดทอนบูลีนฟังก์ชัน $F(x,y,z) = \sum(3,4,6,7)$ โดยใช้ผังของคาร์นอ พร้อมตรวจคำตอบด้วยแมกซ์เทอมและพิสูจน์ทางพีชคณิต`,
          workSpaceMm: 140,
          solution: R`
            <p><strong>แบบ SOP:</strong> ใส่ $1$ ที่ช่อง $3, 4, 6, 7$ จับ $m_3,m_7$ ได้ $yz$ และจับข้ามขอบ $m_4,m_6$ ได้ $xz' \implies F = yz + xz'$</p>
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex43_sop"></div></div>
            <p><strong>ตรวจด้วย POS ($\prod(0,1,2,5)$):</strong> ใส่ $0$ ที่ $0,1,2,5$ จับได้ $F = (y+z')(x+z)$</p>
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex43_pos"></div></div>
            <p><strong>พิสูจน์ความเท่ากัน:</strong></p>
            $$\begin{aligned}
            (y + z')(x + z) &= xy + yz + xz' + zz' && (zz'=0)\\
            &= xy(z+z') + yz + xz'\\
            &= xyz + xyz' + yz + xz' = yz(x+1) + xz'(y+1)\\
            &= yz + xz'
            \end{aligned}$$
          `
        },
        {
          id: "ch4-ex44",
          badge: "ตัวอย่างที่ 4.4",
          title: R`แปลงฟังก์ชันไม่อยู่ในรูป Canonical $F(A,B,C) = A'C + A'B + AB'C + BC$`,
          prompt: R`จากบูลีนฟังก์ชัน $F(A,B,C) = A'C + A'B + AB'C + BC$ ให้หา<br/>(ก) ฟังก์ชันในรูปของมินเทอม &nbsp;&nbsp; (ข) ลดทอนฟังก์ชันด้วยผังคาร์นอ`,
          workSpaceMm: 130,
          solution: R`
            <p>กระจายแต่ละเทอมให้ครบ $3$ ตัวแปรเพื่อหามินเทอม:</p>
            $$\begin{aligned}
            \text{เทอม 1: } A'C(B'+B) &= A'B'C + A'BC = m_1(001) + m_3(011)\\
            \text{เทอม 2: } A'B(C'+C) &= A'BC' + A'BC = m_2(010) + m_3(011)\\
            \text{เทอม 3: } AB'C &= m_5(101)\\
            \text{เทอม 4: } BC(A'+A) &= A'BC + ABC = m_3(011) + m_7(111)
            \end{aligned}$$
            <p><strong>สรุป (ก):</strong> $F(A,B,C) = \sum(1,2,3,5,7)$</p>
            <p><strong>สรุป (ข):</strong> นำไปลงผังคาร์นอและวนรอบ $4$ ช่อง ($C$) กับ $2$ ช่อง ($A'B$) ได้ $F(A,B,C) = A'B + C$</p>
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex44"></div></div>
          `
        },
        {
          id: "ch4-ex-slide-3v",
          badge: "ตัวอย่างเสริม (สไลด์ p.25–26)",
          title: R`ลดทอน $F(A,B,C) = \sum(0,1,3,5,7)$`,
          prompt: R`จากตัวอย่างในสไลด์สอนครั้งที่ 4 จงลดทอนฟังก์ชัน $F(A,B,C) = \sum(0,1,3,5,7)$ ด้วยผังคาร์นอ $3$ ตัวแปร`,
          workSpaceMm: 110,
          solution: R`
            <p>จับ $4$ ช่องกลาง ($m_1, m_3, m_5, m_7$) ได้ $C$ และจับ $m_0, m_1$ ได้ $A'B'$</p>
            $$F(A,B,C) = A'B' + C$$
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_slide_ex3v"></div></div>
          `
        }
      ]
    },

    // =========================================================================
    // TOPIC 4.2: ผังของคาร์นอสำหรับ 4 ตัวแปร
    // =========================================================================
    {
      id: "t42",
      code: "4.2",
      shortTitle: "4.2 ผังคาร์นอ 4 ตัวแปร",
      title: "4.2 ผังของคาร์นอสำหรับ 4 ตัวแปร",
      subtitle: "ตาราง 16 ช่อง (4×4), การม้วนตารางซ้าย–ขวา บน–ล่าง และการจับคู่ 4 มุม (4 Corners)",
      subtopics: [
        { id: "t42-map4", code: "4.2.1", title: "โครงสร้างผังคาร์นอ 4 ตัวแปร (รูปที่ 4.10) และสรุปขนาดกลุ่ม", keywords: "4 ตัวแปร 16 ช่อง wx yz m13 รูปที่ 4.10" },
        { id: "t42-wrap4", code: "4.2.2", title: "การวนรอบข้ามขอบบน–ล่าง ซ้าย–ขวา และ 4 มุม", keywords: "4 มุม 4 corners ม้วนแนวตั้ง แนวนอน 8 ช่อง" },
        { id: "t42-examples", code: "4.2.3", title: "ตัวอย่างที่ 4.5 – 4.7 และตัวอย่างสไลด์ (p.35)", keywords: "ตัวอย่าง 4.5 4.6 4.7 สไลด์ 35" }
      ],
      notesHtml: R`
        <div class="note-block" id="t42-map4">
          <h3 class="subtopic-heading">4.2.1 โครงสร้างผังของคาร์นอสำหรับ 4 ตัวแปร ($2^4 = 16$ ช่อง)</h3>
          <p>แถวและคอลัมน์ต่างใช้รหัสเกรย์ <code>00, 01, 11, 10</code> เช่น ช่องแถวที่ 3 (<code>11</code>) คอลัมน์ที่ 1 (<code>01</code>) ต่อกันเป็น <code>1101 = 13</code> หรือ $m_{13}$ ($wxy'z$)</p>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig410"></div>
            <div class="svg-caption">รูปที่ 4.10 ผังของคาร์นอสำหรับ 4 ตัวแปร: (ก) ลำดับช่อง (ข) มินเทอม (ค) แมกซ์เทอม</div>
          </div>
          <table class="data-table compact">
            <thead><tr><th>จำนวนช่องที่วนรอบ (4 ตัวแปร)</th><th>ผลลัพธ์ที่ได้</th></tr></thead>
            <tbody>
              <tr><td>วนรอบ $1$ ช่อง</td><td>ได้ $1$ เทอม $4$ ตัวแปร</td></tr>
              <tr><td>วนรอบ $2$ ช่องติดกัน</td><td>ได้ $1$ เทอม $3$ ตัวแปร</td></tr>
              <tr><td>วนรอบ $4$ ช่องติดกัน</td><td>ได้ $1$ เทอม $2$ ตัวแปร</td></tr>
              <tr><td>วนรอบ $8$ ช่องติดกัน</td><td>ได้ $1$ เทอม $1$ ตัวแปร</td></tr>
              <tr><td>วนรอบ $16$ ช่องติดกัน</td><td>ฟังก์ชันให้ค่าเป็น $1$ ตลอด (Logic $1$)</td></tr>
            </tbody>
          </table>
        </div>

        <div class="note-block" id="t42-wrap4">
          <h3 class="subtopic-heading">4.2.2 การจับกลุ่มข้ามขอบตารางซ้าย–ขวา บน–ล่าง และมุมทั้ง 4</h3>
          <p>ในผัง 4 ตัวแปร ขอบซ้าย–ขวา (คอลัมน์ <code>00</code> กับ <code>10</code>) และขอบบน–ล่าง (แถว <code>00</code> กับ <code>10</code>) ถือว่าติดกัน ทำให้งานมุมทั้ง 4 ($m_0, m_2, m_8, m_{10}$) สามารถจับเป็นกลุ่ม 4 ช่องได้ ($x'z'$)</p>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_wrap4"></div>
            <div class="svg-caption">ตัวอย่างการวนรอบ 4 มุม ($x'z'+wy'z'$) และการจับ 8 ช่องข้ามขอบ ($z'$ และ $x'$)</div>
          </div>
        </div>
      `,
      examples: [
        {
          id: "ch4-ex45",
          badge: "ตัวอย่างที่ 4.5",
          title: R`ลดทอน $F(w,x,y,z) = \sum(0,1,2,4,5,6,8,9,12,13,14)$`,
          prompt: R`จงลดทอนบูลีนฟังก์ชัน $F(w,x,y,z) = \sum(0,1,2,4,5,6,8,9,12,13,14)$ (พร้อมตรวจคำตอบด้วย POS)`,
          workSpaceMm: 140,
          solution: R`
            <p><strong>แบบ SOP:</strong> 2 คอลัมน์แรกมี $1$ ทั้ง 8 ช่องจับรวมได้ $y'$ และจับ $1$ อีก 3 ช่องร่วมกับขอบซ้ายเป็นกลุ่ม 4 ช่อง 2 ชุด ได้ $w'z'$ และ $xz'$</p>
            $$F(w,x,y,z) = y' + w'z' + xz'$$
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex45"></div></div>
            <p><strong>ตรวจด้วย POS:</strong> $F = \prod(3,7,10,11,15) = (y'+z')(w'+x+y')$</p>
            $$\begin{aligned}
            (y'+z')(w'+x+y') &= y'w' + y'x + y'y' + z'w' + z'x + z'y'\\
            &= y'(w'+x+1+z') + w'z' + xz'\\
            &= y' + w'z' + xz'
            \end{aligned}$$
          `
        },
        {
          id: "ch4-ex46",
          badge: "ตัวอย่างที่ 4.6",
          title: R`ลดทอน $F(A,B,C,D) = A'B'C' + B'CD' + A'BCD' + AB'C'$`,
          prompt: R`จงลดทอนบูลีนฟังก์ชัน $F(A,B,C,D) = A'B'C' + B'CD' + A'BCD' + AB'C'$ โดยใช้ผังคาร์นอ`,
          workSpaceMm: 140,
          solution: R`
            <p>แปลงแต่ละเทอมให้เป็นมินเทอม 4 ตัวแปรก่อนลงตาราง:</p>
            $$\begin{aligned}
            F(A,B,C,D) &= A'B'C'D' + A'B'C'D + A'B'CD' + AB'CD' \\
            &\quad + A'BCD' + AB'C'D' + AB'C'D \\
            &= 0000 + 0001 + 0010 + 1010 + 0110 + 1000 + 1001 \\
            &= \sum(0,1,2,6,8,9,10)
            \end{aligned}$$
            <p>วนรอบใหม่ได้: $4$ มุม $= B'D'$, แถวบน–ล่างคอลัมน์แรก $= B'C'$, และ $(m_2, m_6) = A'CD'$</p>
            $$F(A,B,C,D) = B'D' + B'C' + A'CD'$$
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex46"></div></div>
          `
        },
        {
          id: "ch4-ex47",
          badge: "ตัวอย่างที่ 4.7",
          title: R`ลดทอน $F(A,B,C,D) = A'(B'C'D'+B) + ACD' + B'$`,
          prompt: R`จงใช้ผังของคาร์นอลดทอนฟังก์ชัน $F(A,B,C,D) = A'(B'C'D'+B) + ACD' + B'$`,
          workSpaceMm: 140,
          solution: R`
            <ol class="sol-steps">
              <li>กระจายให้อยู่ในรูป SOP: $F(A,B,C,D) = A'B'C'D' + A'B + ACD' + B'$</li>
              <li>ใส่ลอจิก $1$ ตามแต่ละเทอม: $A'B'C'D'$ (1 ช่อง), $A'B$ (4 ช่อง), $ACD'$ (2 ช่อง), $B'$ (8 ช่อง) ดังรูป (ก)</li>
              <li>วนรอบใหม่ให้ใหญ่ที่สุดดังรูป (ข) ได้กลุ่ม 8 ช่อง 2 กลุ่ม ($A', B'$) และกลุ่ม 4 ช่อง 1 กลุ่ม ($CD'$)</li>
            </ol>
            $$F(A,B,C,D) = A' + B' + CD'$$
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex47"></div></div>
          `
        },
        {
          id: "ch4-ex-slide-4v",
          badge: "ตัวอย่างเสริม (สไลด์ p.35)",
          title: R`ลดทอน $f(A,B,C,D) = \sum(1,3,4,5,7,9,10,11,12,13,15)$`,
          prompt: R`จากตัวอย่างในสไลด์สอนครั้งที่ 4 จงลดทอนฟังก์ชัน $f(A,B,C,D) = \sum(1,3,4,5,7,9,10,11,12,13,15)$`,
          workSpaceMm: 130,
          solution: R`
            <p>2 คอลัมน์กลางเป็น $1$ ทั้ง 8 ช่องได้ $D$, จับ $m_4,m_5,m_{12},m_{13}$ ได้ $BC'$, และจับ $m_{10},m_{11}$ ได้ $AB'C$</p>
            $$f(A,B,C,D) = D + BC' + AB'C$$
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_slide_ex4v"></div></div>
          `
        }
      ]
    },

    // =========================================================================
    // TOPIC 4.3: ผังของคาร์นอสำหรับ 5 ตัวแปร
    // =========================================================================
    {
      id: "t43",
      code: "4.3",
      shortTitle: "4.3 ผังคาร์นอ 5 ตัวแปร",
      title: "4.3 ผังของคาร์นอสำหรับ 5 ตัวแปร",
      subtitle: "ตาราง 32 ช่องแบบซ้อน 2 แผ่น (A=0 และ A=1), การจับคู่ทะลุระหว่าง 2 ตาราง และข้อจำกัดที่ 6 ตัวแปร",
      subtopics: [
        { id: "t43-map5", code: "4.3.1", title: "โครงสร้างผัง 5 ตัวแปร (รูปที่ 4.14) และการจับคู่ข้ามแผ่น", keywords: "5 ตัวแปร 32 ช่อง A=0 A=1 BC DE 6 ตัวแปร รูปที่ 4.14" },
        { id: "t43-examples", code: "4.3.2", title: "ตัวอย่างที่ 4.8", keywords: "ตัวอย่าง 4.8 5 ตัวแปร" }
      ],
      notesHtml: R`
        <div class="note-block" id="t43-map5">
          <h3 class="subtopic-heading">4.3.1 โครงสร้างผังของคาร์นอสำหรับ 5 ตัวแปร ($2^5 = 32$ ช่อง)</h3>
          <ul class="note-list">
            <li>แบ่งเป็นตาราง 4 ตัวแปร ($BC \times DE$) จำนวน $2$ ตาราง: ตารางแรก $A = 0$ (มินเทอม $0–15$) และตารางที่สอง $A = 1$ (มินเทอม $16–31$)</li>
            <li><strong>การจับคู่ข้ามแผ่น:</strong> เมื่อวางสองตารางซ้อนทับกัน ช่องที่อยู่ตำแหน่งตรงกัน (ต่างกันเฉพาะ $A$) สามารถจับคู่กันได้ เช่น ช่อง $4$ กับ $20$ หรือ ช่อง $15$ กับ $31$ (ถ้าจับทะลุกันได้ ตัวแปร $A$ จะหายไป)</li>
            <li>สำหรับ <strong>$6$ ตัวแปร</strong> ($2^6 = 64$ ช่อง) จะใช้ตาราง 4 ตัวแปร $4$ ชุด แต่การจับคู่ด้วยตาจะยากมาก ในทางปฏิบัติจึงใช้คอมพิวเตอร์ช่วยคำนวณ (เช่น วิธี Quine–McCluskey)</li>
          </ul>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig414"></div>
            <div class="svg-caption">รูปที่ 4.14 ผังของคาร์นอสำหรับ 5 ตัวแปร (ซ้าย $A=0$, ขวา $A=1$)</div>
          </div>
        </div>
      `,
      examples: [
        {
          id: "ch4-ex48",
          badge: "ตัวอย่างที่ 4.8",
          title: R`ลดทอนฟังก์ชัน 5 ตัวแปร $F(A,B,C,D,E) = \sum(0,2,4,6,9,13,21,23,25,29,31)$`,
          prompt: R`จงลดทอนบูลีนฟังก์ชัน 5 ตัวแปร $F(A,B,C,D,E) = \sum(0,2,4,6,9,13,21,23,25,29,31)$`,
          workSpaceMm: 170,
          solution: R`
            <ul class="sol-steps">
              <li>ในตาราง $A=0$: จับ $4$ ช่องข้ามขอบซ้าย–ขวา ($0,2,4,6$) ได้ $A'B'E'$</li>
              <li>ในตาราง $A=0$ คอลัมน์ <code>01</code> ($9,13$) จับคู่ทะลุกับตาราง $A=1$ ตำแหน่งตรงกัน ($25,29$) รวม $4$ ช่อง ได้ $BD'E$ ($A$ หายไป)</li>
              <li>ในตาราง $A=1$: จับ $4$ ช่องกลาง ($21,23,29,31$) ได้ $ACE$</li>
            </ul>
            $$F(A,B,C,D,E) = A'B'E' + BD'E + ACE$$
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex48"></div></div>
          `
        }
      ]
    },

    // =========================================================================
    // TOPIC 4.4: การลดทอนฟังก์ชันให้อยู่ในรูปผลคูณของผลบวก (POS)
    // =========================================================================
    {
      id: "t44",
      code: "4.4",
      shortTitle: "4.4 การลดทอนรูป POS",
      title: "4.4 การลดทอนฟังก์ชันให้อยู่ในรูปผลคูณของผลบวก (POS)",
      subtitle: "การวนรอบ 0 จากแมกซ์เทอมโดยตรง, การหาคอมพลีเมนต์ F' แล้วใช้เดอมอร์แกน และวงจร 2 ระดับ AND-OR / OR-AND",
      subtopics: [
        { id: "t44-pos-methods", code: "4.4.1", title: "2 วิธีหา POS: วนรอบ 0 โดยตรง และวิธีคอมพลีเมนต์ F'", keywords: "POS product of sums วนรอบ 0 F' เดอมอร์แกน รูปที่ 4.18 4.19" },
        { id: "t44-examples", code: "4.4.2", title: "ตัวอย่างที่ 4.9 (เปรียบเทียบ SOP vs POS และวงจร 2 ระดับ)", keywords: "ตัวอย่าง 4.9 two-level AND-OR OR-AND รูปที่ 4.16 4.17" }
      ],
      notesHtml: R`
        <div class="note-block" id="t44-pos-methods">
          <h3 class="subtopic-heading">4.4.1 วิธีการลดทอนฟังก์ชันให้อยู่ในรูป POS</h3>
          <ol class="note-list">
            <li><strong>วิธีที่ 1 (ใส่ $0$ แล้ววนรอบ $0$ โดยตรง):</strong> ใส่ $0$ ในช่องของแมกซ์เทอมที่ฟังก์ชันเป็น $0$ จับกลุ่ม $2^n$ แล้วอ่านค่าในรูปผลบวก (ตัวแปรที่เป็น $1$ จะใส่ Prime และตัวแปรที่เป็น $0$ จะไม่ใส่ Prime — สลับกับ SOP)</li>
            <li><strong>วิธีที่ 2 (หา $F'$ แล้วใช้เดอมอร์แกน):</strong> เปลี่ยน $0$ ในตารางให้เป็น $1$ เพื่อหาฟังก์ชันคอมพลีเมนต์ $F'$ ในรูป SOP จากนั้นใส่ Prime ทั้งสมการ $(F')' = F$ ก็จะได้รูป POS ทันที</li>
          </ol>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig418"></div>
            <div class="svg-caption">รูปที่ 4.18 ผังคาร์นอของ $F_1(x,y,z) = \sum(1,3,4,6) = \prod(0,2,5,7)$ ทั้งแบบ SOP และ POS</div>
          </div>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig419"></div>
            <div class="svg-caption">รูปที่ 4.19 หา $F_1' = xz + x'z'$ แล้วใช้เดอมอร์แกน: $F_1 = (F_1')' = (xz + x'z')' = (x'+z')(x+z)$</div>
          </div>
          <div class="note-warn"><strong>หมายเหตุจุดพิมพ์คลาดเคลื่อนในตำรา:</strong> ในตำราหน้า 4-20 บรรทัดที่ 3 พิมพ์สลับคำว่า "ใส่ 1 ... (เป็นการพิจารณาจากแมกซ์เทอม)" ที่ถูกต้องคือ <em>มินเทอม</em> และคำบรรยายรูปที่ 4.18 พิมพ์เป็น $F_1(w,x,y,z)$ ทั้งที่ฟังก์ชันมีเพียง $3$ ตัวแปรคือ $(x,y,z)$</div>
        </div>
      `,
      examples: [
        {
          id: "ch4-ex49",
          badge: "ตัวอย่างที่ 4.9",
          title: R`ลดทอนและออกแบบวงจร $F(A,B,C,D) = \sum(0,1,2,5,8,9,10)$ ทั้งรูป SOP และ POS`,
          prompt: R`จากบูลีนฟังก์ชัน $F(A,B,C,D) = \sum(0,1,2,5,8,9,10)$ จงลดทอนฟังก์ชันและออกแบบวงจรลอจิกให้อยู่ในรูปของ<br/>(ก) SOP (AND-OR) &nbsp;&nbsp; (ข) POS (OR-AND)`,
          workSpaceMm: 180,
          solution: R`
            <p><strong>(ก) แบบ SOP:</strong> ใส่ $1$ ลงในช่อง $0,1,2,5,8,9,10$ ลดทอนได้ $F = B'D' + B'C' + A'C'D$ (วงจร 2 ระดับ AND-OR)</p>
            <p><strong>(ข) แบบ POS:</strong> ใส่ $0$ ลงในช่องที่เหลือ $\prod(3,4,6,7,11,12,13,14,15)$ ลดทอนได้ $F = (A'+B')(C'+D')(B'+D)$ (วงจร 2 ระดับ OR-AND)</p>
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex49_kmap"></div></div>
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex49_circ"></div></div>
            <p>จะเห็นว่าทั้งสองรูปให้วงจรเกตต่อกันเพียง $2$ ระดับ (Two-level of gates)</p>
          `
        }
      ]
    }
  );
})();

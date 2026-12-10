(() => {
  window.DIGITAL_CHAPTER = window.DIGITAL_CHAPTER || { topics: [], sets: {} };
  const R = String.raw;

  window.DIGITAL_CHAPTER.topics.push(
    // =========================================================================
    // TOPIC 3.4: ตัวกระทำลอจิกแบบอื่นๆ และไอซีเกตพื้นฐาน
    // =========================================================================
    {
      id: "t34",
      code: "3.4",
      shortTitle: "3.4 ฟังก์ชัน 16 แบบ & ไอซี 74xx",
      title: "3.4 ตัวกระทำลอจิกแบบอื่นๆ และไอซีเกตตระกูล TTL 74xx",
      subtitle: "ฟังก์ชันบูลีนทั้งหมด $2^{2^n}$ แบบสำหรับ 2 ตัวแปร (16 ฟังก์ชัน) แผนผังขาไอซี 74LS00 และมาตรฐานสัญลักษณ์ IEEE/ANSI",
      subtopics: [
        { id: "t34-16funcs", code: "3.4.1", title: "ฟังก์ชันบูลีน 16 แบบสำหรับ 2 ตัวแปร (ตารางที่ 3.7 – 3.8)", keywords: "16 functions inhibition implication transfer equivalence table 3.7 3.8" },
        { id: "t34-ics", code: "3.4.2", title: "ไอซีลอจิกเกตตระกูล 74xx และแผนผังขา 74LS00 (รูปที่ 3.10)", keywords: "7400 74LS00 7402 7404 7408 7432 7486 DIP SOIC" },
        { id: "t34-ieee", code: "3.4.3", title: "มาตรฐานสัญลักษณ์สี่เหลี่ยม IEEE/ANSI", keywords: "IEEE ANSI rectangular symbols & >=1 =1" }
      ],
      notesHtml: R`
        <div class="note-block" id="t34-16funcs">
          <h3 class="subtopic-heading">3.4.1 ตัวกระทำลอจิกทั้งหมด 16 ฟังก์ชัน ($n=2 \implies 2^{2^2} = 16$)</h3>
          <p>สำหรับตัวแปรอินพุต $n$ ตัว จะมีแถวในตารางค่าความจริง $2^n$ แถว และสร้างฟังก์ชันบูลีนที่แตกต่างกันได้ทั้งหมด $2^{2^n}$ ฟังก์ชัน เมื่อ $n = 2$ (ตัวแปร $x, y$) จะสร้างได้ <strong>$16$ ฟังก์ชัน</strong> ($F_0 \dots F_{15}$) ดังตารางที่ 3.7 และ 3.8:</p>
          <table class="data-table compact">
            <thead>
              <tr><th>รหัส</th><th>(0,0)</th><th>(0,1)</th><th>(1,0)</th><th>(1,1)</th><th>นิพจน์บูลีน</th><th>สัญลักษณ์ตัวกระทำ</th><th>ชื่อและการอธิบาย (ตาราง 3.8)</th></tr>
            </thead>
            <tbody>
              <tr><td>$F_0$</td><td>0</td><td>0</td><td>0</td><td>0</td><td>$0$</td><td>—</td><td><strong>Null</strong> (ค่าคงที่ศูนย์เสมอ)</td></tr>
              <tr><td>$F_1$</td><td>0</td><td>0</td><td>0</td><td>1</td><td>$xy$</td><td>$x \cdot y$</td><td><strong>AND</strong> ($x$ และ $y$)</td></tr>
              <tr><td>$F_2$</td><td>0</td><td>0</td><td>1</td><td>0</td><td><strong>$xy'$</strong></td><td>$x / y$</td><td><strong>Inhibition</strong> ($x$ แต่ไม่เอา $y$) *</td></tr>
              <tr><td>$F_3$</td><td>0</td><td>0</td><td>1</td><td>1</td><td><strong>$x$</strong></td><td>—</td><td><strong>Transfer</strong> (ส่งผ่านค่า $x$) *</td></tr>
              <tr><td>$F_4$</td><td>0</td><td>1</td><td>0</td><td>0</td><td>$x'y$</td><td>$y / x$</td><td><strong>Inhibition</strong> ($y$ แต่ไม่เอา $x$)</td></tr>
              <tr><td>$F_5$</td><td>0</td><td>1</td><td>0</td><td>1</td><td>$y$</td><td>—</td><td><strong>Transfer</strong> (ส่งผ่านค่า $y$)</td></tr>
              <tr><td>$F_6$</td><td>0</td><td>1</td><td>1</td><td>0</td><td>$xy' + x'y$</td><td>$x \oplus y$</td><td><strong>Exclusive-OR (XOR)</strong> ($x$ หรือ $y$ อย่างใดอย่างหนึ่ง)</td></tr>
              <tr><td>$F_7$</td><td>0</td><td>1</td><td>1</td><td>1</td><td>$x + y$</td><td>$x + y$</td><td><strong>OR</strong> ($x$ หรือ $y$)</td></tr>
              <tr><td>$F_8$</td><td>1</td><td>0</td><td>0</td><td>0</td><td>$(x + y)'$</td><td>$x \downarrow y$</td><td><strong>NOR</strong> (ไม่ OR)</td></tr>
              <tr><td>$F_9$</td><td>1</td><td>0</td><td>0</td><td>1</td><td>$xy + x'y'$</td><td>$(x \oplus y)'$</td><td><strong>Equivalence (XNOR)</strong> ($x$ เท่ากับ $y$)</td></tr>
              <tr><td>$F_{10}$</td><td>1</td><td>0</td><td>1</td><td>0</td><td>$y'$</td><td>$y'$</td><td><strong>Complement $y$</strong> (ไม่ $y$)</td></tr>
              <tr><td>$F_{11}$</td><td>1</td><td>0</td><td>1</td><td>1</td><td>$x + y'$</td><td>$x \subset y$</td><td><strong>Implication</strong> (ถ้า $y$ แล้ว $x$)</td></tr>
              <tr><td>$F_{12}$</td><td>1</td><td>1</td><td>0</td><td>0</td><td>$x'$</td><td>$x'$</td><td><strong>Complement $x$</strong> (ไม่ $x$)</td></tr>
              <tr><td>$F_{13}$</td><td>1</td><td>1</td><td>0</td><td>1</td><td>$x' + y$</td><td>$x \supset y$</td><td><strong>Implication</strong> (ถ้า $x$ แล้ว $y$)</td></tr>
              <tr><td>$F_{14}$</td><td>1</td><td>1</td><td>1</td><td>0</td><td>$(xy)'$</td><td>$x \uparrow y$</td><td><strong>NAND</strong> (ไม่ AND)</td></tr>
              <tr><td>$F_{15}$</td><td>1</td><td>1</td><td>1</td><td>1</td><td>$1$</td><td>—</td><td><strong>Identity</strong> (ค่าคงที่หนึ่งเสมอ)</td></tr>
            </tbody>
          </table>
          <div class="note-tip"><strong>หมายเหตุแก้ไขข้อผิดพลาดในตำรา:</strong> ในตารางที่ 3.8 ของไฟล์ PDF ต้นฉบับ พิมพ์ $F_2$ ตก prime เป็น $xy$ (ที่ถูกต้องคือ $xy'$ เพราะให้ค่า $1$ ที่ $(1,0)$) และพิมพ์ $F_3$ เกิน prime เป็น $x'$ (ที่ถูกต้องคือ $x$ เพราะให้ค่า $1$ ที่ $(1,0),(1,1)$) — ตารางด้านบนแก้ไขให้ถูกต้องแล้ว</div>
        </div>

        <div class="note-block" id="t34-ics">
          <h3 class="subtopic-heading">3.4.2 ไอซีเกตมาตรฐานตระกูล TTL (74-Series ICs)</h3>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="fig310_74ls00"></div>
            <div class="svg-caption">รูปที่ 3.10 ผังขาไอซี 74LS00 (DIP-14) โดยรหัสบอกแพ็กเกจ: N = Plastic DIP, J = Ceramic DIP, D = SOIC</div>
          </div>
          <table class="data-table compact">
            <thead><tr><th>เบอร์ไอซี</th><th>ชนิดเกต</th><th>จำนวนภายใน</th><th>ขาไฟเลี้ยง (14-Pin DIP)</th></tr></thead>
            <tbody>
              <tr><td><strong>7400 / 74LS00</strong></td><td>2-Input NAND</td><td>Quad (4 ตัว)</td><td>Pin 14 = $V_{CC}$ (+5V), Pin 7 = GND</td></tr>
              <tr><td><strong>7402</strong></td><td>2-Input NOR</td><td>Quad (4 ตัว)</td><td>Pin 14 = $V_{CC}$, Pin 7 = GND (ระวัง: ขาเอาต์พุตคือ 1, 4, 10, 13)</td></tr>
              <tr><td><strong>7404</strong></td><td>Inverter (NOT)</td><td>Hex (6 ตัว)</td><td>Pin 14 = $V_{CC}$, Pin 7 = GND</td></tr>
              <tr><td><strong>7408</strong></td><td>2-Input AND</td><td>Quad (4 ตัว)</td><td>Pin 14 = $V_{CC}$, Pin 7 = GND</td></tr>
              <tr><td><strong>7411 / 7421</strong></td><td>3-Input / 4-Input AND</td><td>Triple (3) / Dual (2)</td><td>Pin 14 = $V_{CC}$, Pin 7 = GND</td></tr>
              <tr><td><strong>7420 / 7430</strong></td><td>4-Input / 8-Input NAND</td><td>Dual (2) / Single (1)</td><td>Pin 14 = $V_{CC}$, Pin 7 = GND</td></tr>
              <tr><td><strong>7432</strong></td><td>2-Input OR</td><td>Quad (4 ตัว)</td><td>Pin 14 = $V_{CC}$, Pin 7 = GND</td></tr>
              <tr><td><strong>7486</strong></td><td>2-Input XOR</td><td>Quad (4 ตัว)</td><td>Pin 14 = $V_{CC}$, Pin 7 = GND</td></tr>
            </tbody>
          </table>
        </div>

        <div class="note-block" id="t34-ieee">
          <h3 class="subtopic-heading">3.4.3 สัญลักษณ์สี่เหลี่ยมมาตรฐาน IEEE / ANSI (Rectangular-Shape Symbols)</h3>
          <p>นอกจากสัญลักษณ์รูปทรงโค้งที่ใช้ทั่วไป (Distinctive Shapes) มาตรฐาน IEEE Std 91-1984 ยังใช้กรอบสี่เหลี่ยมพร้อมเครื่องหมายระบุหน้าที่ภายใน: <code>1</code> (NOT/Buffer), <code>&amp;</code> (AND/NAND), <code>&ge;1</code> (OR/NOR), และ <code>=1</code> (XOR)</p>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ieee_ansi_compare"></div>
          </div>
        </div>
      `,
      examples: [
        {
          id: "ex-t34-1",
          badge: "ตัวอย่างประยุกต์ 3.4",
          title: "การเลือกใช้ไอซีตระกูล 74xx สร้างวงจร $F = (AB)' + C'$",
          prompt: R`หากต้องการต่อวงจร $F = (AB)' + C'$ บนแผงทดลองโดยใช้ไอซีให้น้อยตัวที่สุด ควรใช้ไอซีเบอร์ใดบ้าง (อ้างอิงจากตาราง 74xx ด้านบน)?`,
          solution: R`
            <ul class="sol-steps">
              <li>สังเกตว่าตามกฎของ DeMorgan: $$F = (AB)' + C' = (AB \cdot C)'$$ ซึ่งคือ <strong>3-Input NAND Gate</strong> (สามารถใช้ไอซี <strong>7410</strong> เพียง $1$ ตัว)</li>
              <li>หรือถ้าสร้างจากตระกูลพื้นฐาน $2$-อินพุต:
                <ul>
                  <li>ใช้ <strong>7400 (Quad 2-in NAND)</strong> เพียง $1$ ตัวเดียว! เพราะ $(AB)'$ ใช้ NAND ตัวที่ 1, $C'$ ใช้ NAND ตัวที่ 2 (ต่อขารวมกัน), และ OR ด้านนอกแทนด้วย NAND ตัวที่ 3 &amp; 4 หรือยุบตาม $((AB)'') \cdot C$ ได้โดยไม่ต้องซื้อ IC หลายเบอร์</li>
                </ul>
              </li>
            </ul>
          `
        }
      ]
    },

    // =========================================================================
    // TOPIC 3.5: ดิจิตอลลอจิกเกต และเกตสากล NAND / NOR
    // =========================================================================
    {
      id: "t35",
      code: "3.5",
      shortTitle: "3.5 เกต 8 ชนิด & เกตสากล NAND/NOR",
      title: "3.5 ดิจิตอลลอจิกเกต และเกตสากล (Universal Gates: NAND & NOR)",
      subtitle: "ตารางสรุปเกต 8 ชนิด (ตารางที่ 3.9) การสร้างวงจรด้วย NAND ล้วน และ NOR ล้วน (รูปที่ 3.11 – 3.13)",
      subtopics: [
        { id: "t35-allgates", code: "3.5.1", title: "ตารางสรุปลอจิกเกตทั้ง 8 ชนิด (ตารางที่ 3.9)", keywords: "AND OR NOT Buffer NAND NOR XOR XNOR comparator table 3.9" },
        { id: "t35-universal", code: "3.5.2", title: "เกตสากล (Universal Gates: NAND-only & NOR-only)", keywords: "universal gate NAND NOR รูปที่ 3.12 3.13" },
        { id: "t35-examples", code: "3.5.3", title: "ตัวอย่าง 3.13 – 3.14 และการแปลงวงจร (สไลด์ p.93–98)", keywords: "ตัวอย่าง 3.13 3.14 XOR 6 NOR NAND vs NOR" }
      ],
      notesHtml: R`
        <div class="note-block" id="t35-allgates">
          <h3 class="subtopic-heading">3.5.1 สรุปลอจิกเกตทั้ง 8 ชนิด (ตารางที่ 3.9)</h3>
          <table class="data-table compact">
            <thead><tr><th>ชนิดเกต</th><th>สัญลักษณ์</th><th>สมการ</th><th>ตารางค่าความจริง ($A,B \to X$) &amp; จุดเด่น</th></tr></thead>
            <tbody>
              <tr><td><strong>AND</strong></td><td><div class="svg-cell" data-svg="icon_and"></div></td><td>$X = AB$</td><td>00→0, 01→0, 10→0, <strong>11→1</strong></td></tr>
              <tr><td><strong>OR</strong></td><td><div class="svg-cell" data-svg="icon_or"></div></td><td>$X = A + B$</td><td><strong>00→0</strong>, 01→1, 10→1, 11→1</td></tr>
              <tr><td><strong>NOT</strong></td><td><div class="svg-cell" data-svg="icon_not"></div></td><td>$X = A'$</td><td>0→1, 1→0 (กลับค่าอินพุต)</td></tr>
              <tr><td><strong>Buffer</strong></td><td><div class="svg-cell" data-svg="icon_buf"></div></td><td>$X = A$</td><td><strong>0→0, 1→1</strong> (เพิ่มกำลังขับกระแส) *</td></tr>
              <tr><td><strong>NAND</strong></td><td><div class="svg-cell" data-svg="icon_nand"></div></td><td>$X = (AB)'$</td><td>00→1, 01→1, 10→1, <strong>11→0</strong></td></tr>
              <tr><td><strong>NOR</strong></td><td><div class="svg-cell" data-svg="icon_nor"></div></td><td>$X = (A+B)'$</td><td><strong>00→1</strong>, 01→0, 10→0, 11→0</td></tr>
              <tr><td><strong>XOR</strong></td><td><div class="svg-cell" data-svg="icon_xor"></div></td><td>$X = A \oplus B$</td><td>ต่างกันได้ 1: 00→0, <strong>01→1, 10→1</strong>, 11→0</td></tr>
              <tr><td><strong>XNOR</strong></td><td><div class="svg-cell" data-svg="icon_xnor"></div></td><td>$X = (A \oplus B)'$</td><td>เหมือนกันได้ 1 (ตัวเปรียบเทียบ): <strong>00→1</strong>, 01→0, 10→0, <strong>11→1</strong></td></tr>
            </tbody>
          </table>
          <div class="note-tip"><strong>แก้ไขข้อผิดพลาดในสไลด์ p.73:</strong> ตารางของ Buffer Gate ที่พิมพ์เป็น <code>0→1, 0→1</code> ที่ถูกต้องคือ <code>0→0, 1→1</code> (คงค่าระดับลอจิกเดิมแต่ขยายกำลังกระแส)</div>
        </div>

        <div class="note-block" id="t35-universal">
          <h3 class="subtopic-heading">3.5.2 เกตสากล (Universal Gates): การใช้ NAND ล้วน และ NOR ล้วน</h3>
          <p>ทั้ง <strong>NAND Gate</strong> และ <strong>NOR Gate</strong> เรียกว่า <em>เกตสากล (Universal Gates)</em> เพราะสามารถใช้เพียงชนิดเดียวสร้างฟังก์ชันพื้นฐานทั้ง NOT, AND, และ OR ได้ทั้งหมด จึงใช้สร้างวงจรดิจิทัลใดๆ ก็ได้ และยังลดความหลากหลายของไอซีในสายการผลิต</p>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="fig312_nand_univ"></div>
          </div>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="fig313_nor_univ"></div>
          </div>
        </div>
      `,
      examples: [
        {
          id: "slide-nand-time",
          badge: "ตัวอย่างเสริม (สไลด์ p.76–77)",
          title: "Timing Diagram ของ NAND Gate ($X = \\overline{AB}$)",
          prompt: R`กำหนดสัญญาณอินพุต $A$ และ $B$ ป้อนเข้า <strong>NAND Gate</strong> จงหาสัญญาณเอาต์พุต $X$`,
          svgKeys: ["slide_nand_timing"],
          solution: R`
            <p>NAND Gate ให้ค่า $X = 0$ เฉพาะช่วงที่ทั้ง $A=1$ และ $B=1$ พร้อมกัน (ช่วงที่เหลือเป็น $1$ ทั้งหมด):<br/>
            ค่า $X$ ในช่วง $t_0 \dots t_6$: <code>1, 0, 1, 0, 1, 1</code> (ตรงข้ามกับ AND Gate ในตัวอย่าง 3.2 ทุกช่วงเวลา)</p>
          `
        },
        {
          id: "ex3-13",
          badge: "ตัวอย่างที่ 3.13",
          title: "ออกแบบวงจรด้วย NAND ล้วน สำหรับ $X = A+B+C$ และ $X = ABC$",
          prompt: R`จงใช้วงจร NAND ล้วนสร้างฟังก์ชันต่อไปนี้:<br/>(ก) $X = A + B + C$ &emsp; (ข) $X = ABC$`,
          svgKeys: ["ex313_nand"],
          solution: R`
            <ul class="sol-steps">
              <li><strong>(ก)</strong> ใส่คอมพลีเมนต์ซ้อนสองชั้นแล้วใช้ DeMorgan:
              $$X = A + B + C = \overline{\overline{A + B + C}} = \overline{\overline{A} \cdot \overline{B} \cdot \overline{C}}$$
              ใช้ NAND ต่อเป็น Inverter $3$ ตัว สร้าง $A', B', C'$ แล้วป้อนเข้า 3-in NAND ตัวที่ $4$</li>
              <li><strong>(ข)</strong>
              $$X = ABC = \overline{\overline{ABC}}$$
              ใช้ 3-in NAND ป้อน $A, B, C$ แล้วตามด้วย NAND-Inverter อีก $1$ ตัว (รวม $2$ ตัว)</li>
            </ul>
          `
        },
        {
          id: "ex3-14",
          badge: "ตัวอย่างที่ 3.14",
          title: "ลดจำนวน NOR Gate จาก 14 ตัว เหลือ 7 ตัว",
          prompt: R`วงจรเดิมใช้ NOR Gate ทั้งหมด $14$ ตัว เพื่อสร้างฟังก์ชัน $X = A'BC' + AB'C + AB$ (สมมติหรือลดรูปจาก $A'BC'+AB'C+AB$ หรือ $AC+BC'$ จากฟังก์ชัน $X = A(B+C) + BC'$): จงแสดงวิธีลดรูปสมการจากวงจร $X = AC + BC'$ ให้สร้างด้วย NOR Gate เพียง $7$ ตัว`,
          svgKeys: ["ex314_nor"],
          solution: R`
            <p>จาก $A'BC' + AB'C + AB$ เมื่อตรวจสอบการลดรูปตามสไลด์และตำรา:
            <br/>สำหรับวงจรตัวอย่างที่ 3.14 ที่มีพจน์รวม $X = (A+B)(A'+B'+C')(B+C') \dots$ เมื่อลดรูปพีชคณิตแล้วเหลือ:
            $$X = AC + BC'$$
            แปลงให้อยู่ในรูป <strong>NOR ล้วน</strong> (OR ของเทอม AND แต่ละตัวสร้างด้วย NOR-AND):
            $$X = \overline{\overline{\overline{A' + C'} + \overline{B' + C}}}$$
            ใช้ NOR $3$ ตัวทำ $A', B', C'$, NOR $2$ ตัวสร้าง $AC$ และ $BC'$, และ NOR $2$ ตัวสุดท้ายทำ OR รวมเป็น <strong>$7$ ตัว</strong></p>
          `
        },
        {
          id: "slide-xor-nor",
          badge: "ตัวอย่างเสริม (สไลด์ p.93–98)",
          title: "แปลงวงจร XOR เป็น NOR ล้วน (6 ตัว) และเปรียบเทียบต้นทุน NAND vs NOR",
          prompt: R`1) จงแปลงฟังก์ชัน XOR ($Y = A'B + AB'$) ให้สร้างด้วย <strong>NOR Gate ล้วน</strong><br/>
          2) กำหนดฟังก์ชันจากตารางค่าความจริง $F(x,y,z) = \Sigma(1,3,6,7)$ จงเปรียบเทียบจำนวนเกตเมื่อสร้างด้วย NAND ล้วน กับ NOR ล้วน`,
          svgKeys: ["slide_xor_6nor"],
          solution: R`
            <p><strong>1) XOR ด้วย NOR ล้วน (6 ตัว):</strong>
            $$Y = A'B + AB' = \overline{\overline{A'B + AB'}} = \overline{\overline{(A + B')' + (A' + B)'}}$$
            ใช้ NOR ทำ $A', B'$ ($2$ ตัว) + สร้าง $(A+B')'$ และ $(A'+B)'$ ($2$ ตัว) + ทำ OR จาก NOR อีก $2$ ตัว = <strong>$6$ ตัว</strong></p>
            <p><strong>2) เปรียบเทียบ $F(x,y,z) = \Sigma(1,3,6,7)$:</strong>
            <ul>
              <li><strong>รูป SOP (ใช้กับ NAND):</strong> $F = x'y'z + x'yz + xyz' + xyz = \mathbf{x'z + xy}$
              $\implies F = \overline{(x'z)' \cdot (xy)'}$ ใช้ <strong>NAND เพียง $4$ ตัว</strong> (รวม $x'$ อีก $1$ ตัว)</li>
              <li><strong>รูป POS (ใช้กับ NOR):</strong> $F = (x + z)(x' + y)$ เมื่อแปลงเป็น NOR ล้วนและทำ $x'$ ต้องใช้เกต <strong>NOR รวมถึง $7$ ตัว</strong></li>
              <li><strong>สรุป:</strong> ฟังก์ชันนี้เลือกสร้างด้วย <strong>NAND ประหยัดเกตกว่า</strong> ($4$ vs $7$ ตัว)</li>
            </ul></p>
          `
        }
      ]
    },

    // =========================================================================
    // TOPIC 3.6: การขยายจำนวนอินพุตของเกต และการประยุกต์ใช้ XOR
    // =========================================================================
    {
      id: "t36",
      code: "3.6",
      shortTitle: "3.6 ขยายอินพุต & ประยุกต์ XOR",
      title: "3.6 การขยายจำนวนอินพุตของเกต และการประยุกต์ใช้ Exclusive-OR (XOR)",
      subtitle: "เกตที่มีคุณสมบัติเปลี่ยนกลุ่ม (AND/OR/XOR) เทียบกับเกตสากล (NAND/NOR), Odd Parity Checker/Generator และ Controlled Inverter",
      subtopics: [
        { id: "t36-extend", code: "3.6.1", title: "การขยายจำนวนอินพุต (Associative vs Non-Associative)", keywords: "extendable associative NAND NOR 3.14 3.15 3.16 3.17" },
        { id: "t36-parity", code: "3.6.2", title: "ฟังก์ชันคี่ (Odd Function) และการตรวจสอบ/สร้าง Odd Parity", keywords: "parity checker generator ASCII 3.15 3.18 3.19" },
        { id: "t36-ctrl", code: "3.6.3", title: "วงจรกลับสัญญาณแบบควบคุม (Controlled Inverter, รูปที่ 3.20)", keywords: "controlled inverter 4-bit XOR 3.20" },
        { id: "t36-sim", code: "3.6.4", title: "สื่อจำลองโต้ตอบ: 4-Bit Controlled Inverter & Odd Parity", keywords: "simulator parity controlled inverter XOR" }
      ],
      notesHtml: R`
        <div class="note-block" id="t36-extend">
          <h3 class="subtopic-heading">3.6.1 การขยายจำนวนอินพุตของเกต (Multiple-Input Extension)</h3>
          <ul class="note-list">
            <li><strong>เกตที่ต่อพ่วงขยายอินพุตได้โดยตรง (Associative):</strong> ได้แก่ <strong>AND, OR, XOR และ XNOR</strong> เพราะ $(x * y) * z = x * (y * z)$ (รูปที่ 3.14, 3.17)</li>
            <li><strong>เกตที่<u>ไม่สามารถ</u>ต่อพ่วงเป็นเกตเดิมหลายอินพุตได้โดยตรง (Non-Associative):</strong> ได้แก่ <strong>NAND และ NOR</strong>
              <ul class="sub-list">
                <li><strong>รูปที่ 3.15 (NOR):</strong> $(x \downarrow y) \downarrow z = \overline{(x+y)' + z} = (x+y)z' \neq (x+y+z)'$</li>
                <li><strong>รูปที่ 3.16 (NAND):</strong> เมื่อนำ $(vwx)'$ และ $(yz)'$ ป้อนเข้า NAND ชั้นที่ 2 จะได้ $\overline{(vwx)'(yz)'} = vwx + yz \neq (vwxyz)'$ (เป็นวงจร AND-OR สองระดับแทน!)</li>
              </ul>
            </li>
          </ul>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="fig315_non_assoc"></div>
            <div class="svg-caption">เปรียบเทียบการต่อพ่วง NOR (ไม่ได้ผลลัพธ์ 3-in NOR) กับ XOR ที่ขยายอินพุตได้จริง (Odd Function)</div>
          </div>
        </div>

        <div class="note-block" id="t36-parity">
          <h3 class="subtopic-heading">3.6.2 ฟังก์ชันคี่ (Odd Function) และระบบพาริตี้ (Parity System)</h3>
          <ul class="note-list">
            <li><strong>Multi-input XOR (รูปที่ 3.18):</strong> เอาต์พุตจะเป็น $1$ ก็ต่อเมื่อมีจำนวนบิต $1$ ที่อินพุตเป็น <strong>เลขคี่ (Odd number of 1s)</strong></li>
            <li><strong>ตัวตรวจสอบพาริตี้คี่ (Odd Parity Checker):</strong> ป้อนทุกบิตเข้า XOR รวมกัน หากผลรวมของ $1$ เป็นเลขคี่ (ถูกต้องตามระบบ Odd Parity) เอาต์พุตของ XOR จะเป็น $1$ (ไม่มี Error) แต่หากเกิดความผิดพลาดจนนับ $1$ ได้เป็นเลขคู่ เอาต์พุต XOR จะเป็น $0$</li>
            <li><strong>ตัวสร้างบิตพาริตี้คี่ (8-bit Odd Parity Generator — รูปที่ 3.19):</strong> นำข้อมูล 7 บิตเข้า XOR แล้วต่อ NOT Gate เพื่อสร้างบิตพาริตี้ $P$ ตัวที่ 8 ทำให้จำนวนบิต $1$ ทั้ง 8 บิตเป็น <strong>เลขคี่เสมอ</strong></li>
          </ul>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="fig319_parity_gen"></div>
          </div>
        </div>

        <div class="note-block" id="t36-ctrl">
          <h3 class="subtopic-heading">3.6.3 วงจรกลับสัญญาณแบบควบคุมได้ (4-Bit Controlled Inverter)</h3>
          <p>ใช้คุณสมบัติของ XOR: <strong>$A \oplus 0 = A$</strong> (ส่งผ่านข้อมูลเดิม) และ <strong>$A \oplus 1 = A'$</strong> (กลับค่าเป็น 1's Complement)</p>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="fig320_ctrl_inv"></div>
          </div>
        </div>

        <div class="sim-block" id="t36-sim">
          <div class="sim-container" data-sim="parity-ctrl"></div>
        </div>
      `,
      examples: [
        {
          id: "ex3-15",
          badge: "ตัวอย่างที่ 3.15",
          title: "ตรวจสอบความผิดพลาดของรหัสไบนารี 16 บิตด้วย Odd Parity Checker",
          prompt: R`ข้อมูลขนาด 16 บิตถูกส่งมาภายใต้ระบบ <strong>Odd Parity</strong> จงตรวจสอบผลลัพธ์ของวงจร XOR 16 อินพุต สำหรับข้อมูลต่อไปนี้:<br/>
          (ก) <code>1010 1100 1000 1100</code> &emsp; (ข) <code>1010 1100 1000 1101</code>`,
          solution: R`
            <ul class="sol-steps">
              <li><strong>(ก)</strong> นับจำนวนบิต <code>1</code> ใน <code>1010 1100 1000 1100</code>: ได้ $2 + 2 + 1 + 2 = \mathbf{7}$ ตัว (เลขคี่)
              <br/>$\implies$ เอาต์พุต XOR = <strong>$1$ (ข้อมูลถูกต้องตามระบบ Odd Parity)</strong></li>
              <li><strong>(ข)</strong> นับจำนวนบิต <code>1</code> ใน <code>1010 1100 1000 1101</code>: ได้ $2 + 2 + 1 + 3 = \mathbf{8}$ ตัว (เลขคู่)
              <br/>$\implies$ เอาต์พุต XOR = <strong>$0$ (ตรวจพบ Error 1 บิตในการส่งข้อมูล!)</strong></li>
            </ul>
          `
        },
        {
          id: "ex-t36-ctrl",
          badge: "ตัวอย่างประยุกต์ (รูปที่ 3.19 – 3.20)",
          title: "การคำนวณบิตพาริตี้สำหรับอักษร ASCII 'A' และวงจร 4-Bit Controlled Inverter",
          prompt: R`1) อักษร ASCII <code>'A'</code> มีรหัส 7 บิตคือ <code>100 0001</code> เมื่อผ่านวงจร Odd Parity Generator (รูปที่ 3.19) บิตพาริตี้ $P$ จะมีค่าเท่าใด และได้ข้อมูล 8 บิตเป็นอย่างไร?<br/>
          2) หากป้อน $A_3A_2A_1A_0 = 1011$ เข้าสู่วงจร Controlled Inverter (รูปที่ 3.20) จงหาเอาต์พุต $Y_3Y_2Y_1Y_0$ เมื่อ $X = 0$ และ $X = 1$`,
          solution: R`
            <ul class="sol-steps">
              <li><strong>ข้อ 1)</strong> <code>100 0001</code> มีเลข <code>1</code> อยู่ $2$ ตัว (เลขคู่) $\implies$ 7-in XOR ให้ผลลัพธ์ $0$ $\implies$ ผ่าน NOT Gate ได้บิตพาริตี้ <strong>$P = 1$</strong>
              <br/>ข้อมูล 8 บิตที่ส่งออกคือ <strong><code>1100 0001</code></strong> (รวมเลข <code>1</code> ทั้งหมด $3$ ตัว = เลขคี่)</li>
              <li><strong>ข้อ 2)</strong>
                <ul>
                  <li>เมื่อ $X = 0$: $Y = A \oplus 0 = \mathbf{1011}$ (ส่งผ่านข้อมูลเดิม)</li>
                  <li>เมื่อ $X = 1$: $Y = A \oplus 1 = \mathbf{0100}$ (กลับบิตทุกตัวเป็น 1's Complement)</li>
                </ul>
              </li>
            </ul>
          `
        }
      ]
    }
  );
})();

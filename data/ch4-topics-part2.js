(() => {
  window.DIGITAL_CHAPTER_4 = window.DIGITAL_CHAPTER_4 || { topics: [], sets: {} };
  const R = String.raw;

  window.DIGITAL_CHAPTER_4.topics.push(
    // =========================================================================
    // TOPIC 4.5: เงื่อนไขกรณีไม่ทราบค่า (Don't-Care Conditions)
    // =========================================================================
    {
      id: "t45",
      code: "4.5",
      shortTitle: "4.5 Don't-Care (X)",
      title: "4.5 เงื่อนไขกรณีไม่ทราบค่า (Don't-Care Conditions)",
      subtitle: "การใช้งานสัญลักษณ์ X ร่วมกับ 1 หรือ 0 เพื่อลดจำนวนเทอมและตัวแปร เช่น รหัส BCD 4 บิต (10–15)",
      subtopics: [
        { id: "t45-concept", code: "4.5.1", title: "หลักการของ Don't-Care (X) และรหัส BCD", keywords: "don't care X BCD 10-15 เงื่อนไขไม่สนใจ" },
        { id: "t45-examples", code: "4.5.2", title: "ตัวอย่างที่ 4.10 และตัวอย่างสไลด์ (p.41–44)", keywords: "ตัวอย่าง 4.10 สไลด์ 41 44 d()" }
      ],
      notesHtml: R`
        <div class="note-block" id="t45-concept">
          <h3 class="subtopic-heading">4.5.1 เงื่อนไขกรณีไม่ทราบค่า / สภาวะที่ไม่สนใจ (Don't-Care Conditions)</h3>
          <ul class="note-list">
            <li>บางระบบไม่ได้ใช้อินพุตครบทุกคอมไบเนชัน เช่น รหัสเลขฐาน 10 แบบ <strong>BCD 4 บิต</strong> ใช้เฉพาะค่า $0–9$ ส่วนค่า $10–15$ จะไม่เกิดขึ้นจริง จึงกำหนดเอาต์พุตเป็น <strong>$X$ (Don't-Care)</strong></li>
            <li><strong>กฎการใช้ $X$ ใน K-Map:</strong>
              <ul>
                <li>นำ $X$ ไปรวมวงรอบกับ $1$ (หรือ $0$) <strong>เฉพาะเมื่อช่วยให้วงรอบใหญ่ขึ้นได้</strong> (ถือว่า $X=1$ หรือ $X=0$ ตามต้องการ)</li>
                <li>ช่อง $X$ ที่ไม่ช่วยให้วงรอบใหญ่ขึ้น ให้ปล่อยทิ้งไว้ (ไม่ต้องบังคับครอบคลุม $X$ ทุกตัว) และ <strong>ห้ามวนรอบเฉพาะ $X$ ล้วน</strong></li>
              </ul>
            </li>
          </ul>
        </div>
      `,
      examples: [
        {
          id: "ch4-ex410",
          badge: "ตัวอย่างที่ 4.10",
          title: R`ลดทอนฟังก์ชันที่มีสภาวะไม่สนใจ $F(w,x,y,z)=\sum(1,3,7,11,15)$, $X=\sum(0,2,5)$`,
          prompt: R`จงลดทอนฟังก์ชัน $F(w,x,y,z) = \sum(1,3,7,11,15)$ โดยมีสภาวะที่ไม่สนใจคือ $X(w,x,y,z) = \sum(0,2,5)$`,
          workSpaceMm: 140,
          solution: R`
            <p>คอลัมน์ $11$ จับ $4$ ช่องได้ $yz$ ส่วนช่อง $m_1$ ที่เหลือสามารถจับร่วมกับ $X$ ได้ $2$ รูปแบบที่มีความซับซ้อนเท่ากัน:</p>
            $$\begin{aligned}
            \text{รูป (ก) } & F(w,x,y,z) = yz + w'x' \quad \text{(นำ } m_0, m_2 \text{ ที่เป็น } X \text{ มารวมเป็น 4 ช่อง)}\\
            \text{รูป (ข) } & F(w,x,y,z) = yz + w'z \quad \text{(นำ } m_5 \text{ ที่เป็น } X \text{ มารวมเป็น 4 ช่อง)}
            \end{aligned}$$
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex410"></div></div>
          `
        },
        {
          id: "ch4-ex-slide-dc",
          badge: "ตัวอย่างเสริม (สไลด์ p.41–44)",
          title: R`ลดทอนและวาดวงจร $X(A,B,C,D) = \sum(1,2,4) + d(3,5,6,7,11,13,14,15)$`,
          prompt: R`จากตารางความจริง 4 ตัวแปรในสไลด์ p.41–44 ซึ่งมี $X(A,B,C,D) = \sum(1,2,4) + d(3,5,6,7,11,13,14,15)$ จงลดทอนสมการด้วย K-Map และวาดวงจรลอจิก`,
          workSpaceMm: 160,
          solution: R`
            <p>นำ $X$ ($d$) มาช่วยขยาย $m_1, m_2, m_4$ ให้เป็นกลุ่ม $4$ ช่องจำนวน $3$ กลุ่ม ($A'B, A'C, A'D$):</p>
            $$X = A'B + A'C + A'D = A'(B + C + D)$$
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_slide_dc"></div></div>
          `
        }
      ]
    },

    // =========================================================================
    // TOPIC 4.6: การสร้างวงจรโดยใช้เกตแบบแนนด์และเกตแบบนอร์เท่านั้น
    // =========================================================================
    {
      id: "t46",
      code: "4.6",
      shortTitle: "4.6 วงจร NAND / NOR ล้วน",
      title: "4.6 การสร้างวงจรโดยใช้เกตแบบแนนด์และเกตแบบนอร์เท่านั้น",
      subtitle: "สัญลักษณ์คู่ AND-Invert / Invert-OR และ OR-Invert / Invert-AND, วงจร 2 ระดับ และวงจรหลายระดับ",
      subtopics: [
        { id: "t46-nand", code: "4.6.1", title: "การแปลงวงจรเป็นเกต NAND เท่านั้น (2 ระดับและหลายระดับ)", keywords: "NAND ล้วน AND-Invert Invert-OR multilevel 4.21 4.22 4.23 4.25 4.26" },
        { id: "t46-nor", code: "4.6.2", title: "การแปลงวงจรเป็นเกต NOR เท่านั้น (2 ระดับและหลายระดับ)", keywords: "NOR ล้วน OR-Invert Invert-AND multilevel 4.27 4.28 4.29 4.30" },
        { id: "t46-examples", code: "4.6.3", title: "ตัวอย่างที่ 4.11 (สร้างวงจร NAND ล้วน)", keywords: "ตัวอย่าง 4.11 NAND only" }
      ],
      notesHtml: R`
        <div class="note-block" id="t46-nand">
          <h3 class="subtopic-heading">4.6.1 การสร้างวงจรโดยใช้เกตแบบแนนด์ (NAND) อย่างเดียว</h3>
          <p>ไอซี 1 ตัวประกอบด้วยเกตชนิดเดียว การใช้ <strong>NAND Gate</strong> (หรือ NOR Gate) ล้วนช่วยลดต้นทุนและชนิดของไอซี โดยเกต NAND มีสัญลักษณ์สมมูล $2$ แบบ คือ <strong>AND-Invert</strong> และ <strong>Invert-OR</strong> ($x'+y'+z' = (xyz)'$)</p>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig421"></div>
            <div class="svg-caption">รูปที่ 4.21 การประยุกต์ใช้เกต NAND สร้าง NOT, AND และ OR</div>
          </div>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig422"></div>
            <div class="svg-caption">รูปที่ 4.22 สัญลักษณ์ 2 ประเภทของเกต NAND</div>
          </div>
          <ul class="note-list">
            <li><strong>วงจร 2 ระดับด้วย NAND ล้วน:</strong> จัดฟังก์ชันให้อยู่ในรูป <strong>SOP</strong> แล้วใช้ Double Complement ($F = AB+CD = ((AB)'(CD)')'$) — ทุกเกต AND และ OR เปลี่ยนเป็น NAND ได้โดยตรง (รูปที่ 4.23)</li>
            <li><strong>วงจรหลายระดับ (Multilevel NAND):</strong> เขียนวงจร AND-OR ก่อน แล้วเปลี่ยน AND ทุกตัวเป็น NAND และ OR ทุกตัวเป็น NAND; หากอินพุตใดผ่านเกตจำนวนระดับคี่ให้กลับขั้วอินพุตนั้น (เช่น $B \to B'$ ในรูปที่ 4.25 และใส่ NAND Inverter ปิดท้ายเมื่อจำเป็นดังรูปที่ 4.26)</li>
          </ul>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig423"></div>
            <div class="svg-caption">รูปที่ 4.23 วงจร 3 แบบที่แทนฟังก์ชัน $F = AB + CD$</div>
          </div>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig425"></div>
            <div class="svg-caption">รูปที่ 4.25 วงจรหลายระดับ $F = A(CD+B)+BC'$ (ก) AND-OR และ (ข) NAND ล้วน</div>
          </div>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig426"></div>
            <div class="svg-caption">รูปที่ 4.26 วงจร $F = (AB'+A'B)(C+D')$ แบบ AND-OR และ NAND ล้วน</div>
          </div>
        </div>

        <div class="note-block" id="t46-nor">
          <h3 class="subtopic-heading">4.6.2 การสร้างวงจรโดยใช้เกตแบบนอร์ (NOR) อย่างเดียว</h3>
          <p>เกต NOR เป็นคู่ดูอัล (Dual) กับ NAND โดยมีสัญลักษณ์ 2 แบบคือ <strong>OR-Invert</strong> และ <strong>Invert-AND</strong> ($x'y'z' = (x+y+z)'$)</p>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig427"></div>
            <div class="svg-caption">รูปที่ 4.27 การประยุกต์ใช้เกต NOR สร้าง NOT, OR และ AND</div>
          </div>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig428"></div>
            <div class="svg-caption">รูปที่ 4.28 สัญลักษณ์ 2 แบบของเกต NOR</div>
          </div>
          <ul class="note-list">
            <li><strong>วงจร 2 ระดับด้วย NOR ล้วน:</strong> จัดฟังก์ชันให้อยู่ในรูป <strong>POS</strong> แล้วใส่ Double Complement เช่น $F = (A+B)(C+D)E = ((A+B)'+(C+D)'+E')'$ (รูปที่ 4.29)</li>
            <li><strong>วงจรหลายระดับด้วย NOR ล้วน:</strong> ตัวอย่างรูปที่ 4.30 แปลง $F = (AB'+A'B)(C+D') = (((A'+B)'+(A+B')')'+(C+D')')'$ ใช้เกต NOR ล้วน $5$ ตัว</li>
          </ul>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig429"></div>
            <div class="svg-caption">รูปที่ 4.29 วงจร $F = (A+B)(C+D)E$ ที่สร้างด้วยเกต NOR อย่างเดียว</div>
          </div>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig430"></div>
            <div class="svg-caption">รูปที่ 4.30 แปลงวงจร $F = (AB'+A'B)(C+D')$ เป็น NOR Gate ล้วน</div>
          </div>
        </div>
      `,
      examples: [
        {
          id: "ch4-ex411",
          badge: "ตัวอย่างที่ 4.11",
          title: R`สร้างวงจรด้วยเกต NAND เท่านั้นสำหรับ $F(x,y,z) = \sum(1,2,3,4,5,7)$`,
          prompt: R`จงสร้างวงจรเกตที่ใช้แทนบูลีนฟังก์ชัน $F(x,y,z) = \sum(1,2,3,4,5,7)$ โดยให้ใช้เฉพาะเกตแบบแนนด์ (NAND) เท่านั้น`,
          workSpaceMm: 160,
          solution: R`
            <ol class="sol-steps">
              <li>ลดทอนด้วย K-Map ได้รูป SOP: $F = xy' + x'y + z$</li>
              <li>ประยุกต์ทฤษฎีเดอมอร์แกน (Double Complement):</li>
            </ol>
            $$\begin{aligned}
            F &= (xy' + x'y + z)''\\
            &= ((xy')'(x'y)'z')'
            \end{aligned}$$
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex411"></div></div>
          `
        }
      ]
    },

    // =========================================================================
    // TOPIC 4.7: การสร้างเป็นวงจร 2 ระดับแบบอื่นๆ
    // =========================================================================
    {
      id: "t47",
      code: "4.7",
      shortTitle: "4.7 วงจร 2 ระดับแบบอื่นๆ",
      title: "4.7 การสร้างเป็นวงจร 2 ระดับแบบอื่นๆ (Wired Logic & AOI)",
      subtitle: "ลอจิก Wired-AND (Open-collector TTL), Wired-OR (ECL) และความสมมูลของวงจร AND-NOR / NAND-AND",
      subtopics: [
        { id: "t47-wired", code: "4.7.1", title: "ลอจิก Wired (Wired-AND และ Wired-OR)", keywords: "wired-AND wired-OR open-collector TTL ECL รูปที่ 4.31" },
        { id: "t47-aoi", code: "4.7.2", title: "วงจร AND-OR-INVERT (AND-NOR กับ NAND-AND)", keywords: "AND-OR-INVERT AOI AND-NOR NAND-AND รูปที่ 4.32" }
      ],
      notesHtml: R`
        <div class="note-block" id="t47-wired">
          <h3 class="subtopic-heading">4.7.1 ลอจิกแบบ Wired (Wired-AND และ Wired-OR)</h3>
          <p>ไอซีบางชนิดสามารถนำเอาต์พุตมาต่อถึงกันโดยตรงเพื่อทำหน้าที่ลอจิกในชั้นที่ 2 โดยไม่ต้องมีเกตจริงทางกายภาพ เรียกว่า <strong>Wired Logic</strong>:</p>
          <ul class="note-list">
            <li><strong>Wired-AND ชนิด Open-collector TTL:</strong> เอาต์พุตของ NAND ต่อร่วมกันได้ $F = (AB)'(CD)' = (AB+CD)'$</li>
            <li><strong>Wired-OR ชนิด ECL:</strong> เอาต์พุตของ NOR ต่อร่วมกันได้ $F = (A+B)' + (C+D)' = [(A+B)(C+D)]'$</li>
          </ul>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig431"></div>
            <div class="svg-caption">รูปที่ 4.31 วงจรลอจิก Wired (ก) Wired-AND Open-collector TTL (ข) Wired-OR ECL</div>
          </div>
        </div>

        <div class="note-block" id="t47-aoi">
          <h3 class="subtopic-heading">4.7.2 วงจร AND-OR-INVERT (AND-NOR และ NAND-AND)</h3>
          <p>วงจรแบบ <strong>AND-NOR</strong> และ <strong>NAND-AND</strong> เป็นรูปแบบที่สมมูลกัน จึงเขียนรวมเป็นวงจรเกตแบบ <strong>AND-OR-INVERT (AOI)</strong> ได้ เช่น รูปที่ 4.32 แสดงฟังก์ชัน $F = (AB + CD + E)'$</p>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig432"></div>
            <div class="svg-caption">รูปที่ 4.32 วงจร 2 ระดับแบบต่างๆ ที่มีฟังก์ชัน $F = (AB + CD + E)'$</div>
          </div>
        </div>
      `,
      examples: []
    },

    // =========================================================================
    // TOPIC 4.8: ฟังก์ชันของเอกซ์คลูซีฟออร์ (XOR) และวงจรพาริตี้
    // =========================================================================
    {
      id: "t48",
      code: "4.8",
      shortTitle: "4.8 XOR และวงจรพาริตี้",
      title: "4.8 ฟังก์ชันของเอกซ์คลูซีฟออร์ (XOR) และวงจรตรวจสอบพาริตี้",
      subtitle: "นิยาม & เอกลักษณ์ XOR/XNOR, วงจร XOR ด้วย NAND 4 ตัว, Odd/Even Function และ Parity Generator/Checker",
      subtopics: [
        { id: "t48-xor", code: "4.8.1", title: "นิยาม เอกลักษณ์ และวงจรสร้าง XOR ด้วยเกต NAND", keywords: "XOR XNOR identity 4 NAND รูปที่ 4.33" },
        { id: "t48-oddeven", code: "4.8.2", title: "ฟังก์ชันคี่ (Odd) และฟังก์ชันคู่ (Even) บน K-Map", keywords: "odd function even function checkerboard รูปที่ 4.34 4.35 4.36" },
        { id: "t48-parity", code: "4.8.3", title: "วงจรสร้างและตรวจสอบพาริตี้คู่ (ตารางที่ 4.1–4.2 และรูปที่ 4.37)", keywords: "even-parity generator checker ตาราง 4.1 4.2 รูปที่ 4.37" },
        { id: "t48-sim", code: "4.8.4", title: "สื่อจำลองโต้ตอบ: Even-Parity Generator & Checker", keywords: "simulator parity bit error" }
      ],
      notesHtml: R`
        <div class="note-block" id="t48-xor">
          <h3 class="subtopic-heading">4.8.1 ฟังก์ชัน XOR ($\oplus$) และ XNOR ($(\oplus)'$)</h3>
          <div class="formula-box">
            $$x \oplus y = xy' + x'y \qquad , \qquad (x \oplus y)' = (xy' + x'y)' = xy + x'y'$$
          </div>
          <table class="data-table compact">
            <thead><tr><th>เอกลักษณ์ของ XOR</th><th>คุณสมบัติการสลับที่และการจัดหมู่</th></tr></thead>
            <tbody>
              <tr><td>$x \oplus 0 = x$ &nbsp;&nbsp;|&nbsp;&nbsp; $x \oplus 1 = x'$</td><td><strong>สลับที่:</strong> $A \oplus B = B \oplus A$</td></tr>
              <tr><td>$x \oplus x = 0$ &nbsp;&nbsp;|&nbsp;&nbsp; $x \oplus x' = 1$</td><td rowspan="2"><strong>จัดหมู่:</strong> $(A \oplus B) \oplus C = A \oplus (B \oplus C) = A \oplus B \oplus C$</td></tr>
              <tr><td>$x \oplus y' = x' \oplus y = (x \oplus y)'$</td></tr>
            </tbody>
          </table>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig433"></div>
            <div class="svg-caption">รูปที่ 4.33 วงจร XOR (ก) แบบ AND-OR ทั่วไป (ข) สร้างจากเกต NAND อย่างเดียว (4 ตัว)</div>
          </div>
        </div>

        <div class="note-block" id="t48-oddeven">
          <h3 class="subtopic-heading">4.8.2 ฟังก์ชันคี่ (Odd Function) และฟังก์ชันคู่ (Even Function)</h3>
          <p>เมื่อ XOR กระทำกับตัวแปรมากกว่า 2 ตัว จะได้เอาต์พุตเป็น $1$ เมื่อมีอินพุตเป็น $1$ จำนวน <strong>คี่ตัว</strong> เช่น $A \oplus B \oplus C = \sum(1,2,4,7)$ และ $A \oplus B \oplus C \oplus D = \sum(1,2,4,7,8,11,13,14)$ ซึ่งวางตัวเป็นลายหมากรุกใน K-Map (ลดทอนด้วยการจับคู่ไม่ได้)</p>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig434"></div>
            <div class="svg-caption">รูปที่ 4.34 ผังคาร์นอ 3 ตัวแปรของฟังก์ชันคี่และฟังก์ชันคู่</div>
          </div>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig435"></div>
            <div class="svg-caption">รูปที่ 4.35 ลอจิกไดอะแกรมของฟังก์ชันคี่และฟังก์ชันคู่ 3 อินพุต</div>
          </div>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig436"></div>
            <div class="svg-caption">รูปที่ 4.36 ผังคาร์นอ 4 ตัวแปรของ XOR และ XNOR (ลายหมากรุก)</div>
          </div>
        </div>

        <div class="note-block" id="t48-parity">
          <h3 class="subtopic-heading">4.8.3 วงจรสร้างพาริตี้คู่ (Even-Parity Generator) และตรวจสอบพาริตี้ (Parity Checker)</h3>
          <p><strong>พาริตี้คู่ (Even-Parity):</strong> เพิ่มบิตพาริตี้ $P = x \oplus y \oplus z$ เพื่อให้จำนวนบิต $1$ ทั้งหมดในเฟรม (4 บิต) เป็นจำนวน<strong>คู่</strong> ฝั่งรับตรวจสอบด้วย $C = x \oplus y \oplus z \oplus P$ (หากไม่มีข้อผิดพลาด $C = 0$, หากมีบิตผิดพลาด $1$ บิตจะได้ $C = 1$)</p>
          <div class="two-col-tables">
            <div>
              <p class="table-title">ตารางที่ 4.1 วงจรสร้างพาริตี้คู่ 3 บิต ($P=x\oplus y\oplus z$)</p>
              <table class="data-table compact center-cols">
                <thead><tr><th>$x$</th><th>$y$</th><th>$z$</th><th>$P$</th></tr></thead>
                <tbody>
                  <tr><td>0</td><td>0</td><td>0</td><td>0</td></tr>
                  <tr><td>0</td><td>0</td><td>1</td><td>1</td></tr>
                  <tr><td>0</td><td>1</td><td>0</td><td>1</td></tr>
                  <tr><td>0</td><td>1</td><td>1</td><td>0</td></tr>
                  <tr><td>1</td><td>0</td><td>0</td><td>1</td></tr>
                  <tr><td>1</td><td>0</td><td>1</td><td>0</td></tr>
                  <tr><td>1</td><td>1</td><td>0</td><td>0</td></tr>
                  <tr><td>1</td><td>1</td><td>1</td><td>1</td></tr>
                </tbody>
              </table>
            </div>
            <div>
              <p class="table-title">ตารางที่ 4.2 ตรวจสอบข้อมูล 4 บิต ($C=x\oplus y\oplus z\oplus P$)</p>
              <table class="data-table compact center-cols">
                <thead><tr><th>$x$</th><th>$y$</th><th>$z$</th><th>$P$</th><th>$C$</th><th>&nbsp;</th><th>$x$</th><th>$y$</th><th>$z$</th><th>$P$</th><th>$C$</th></tr></thead>
                <tbody>
                  <tr><td>0</td><td>0</td><td>0</td><td>0</td><td><strong>0</strong></td><td></td><td>1</td><td>0</td><td>0</td><td>0</td><td><strong>1</strong></td></tr>
                  <tr><td>0</td><td>0</td><td>0</td><td>1</td><td><strong>1</strong></td><td></td><td>1</td><td>0</td><td>0</td><td>1</td><td><strong>0</strong></td></tr>
                  <tr><td>0</td><td>0</td><td>1</td><td>0</td><td><strong>1</strong></td><td></td><td>1</td><td>0</td><td>1</td><td>0</td><td><strong>0</strong></td></tr>
                  <tr><td>0</td><td>0</td><td>1</td><td>1</td><td><strong>0</strong></td><td></td><td>1</td><td>0</td><td>1</td><td>1</td><td><strong>1</strong></td></tr>
                  <tr><td>0</td><td>1</td><td>0</td><td>0</td><td><strong>1</strong></td><td></td><td>1</td><td>1</td><td>0</td><td>0</td><td><strong>0</strong></td></tr>
                  <tr><td>0</td><td>1</td><td>0</td><td>1</td><td><strong>0</strong></td><td></td><td>1</td><td>1</td><td>0</td><td>1</td><td><strong>1</strong></td></tr>
                  <tr><td>0</td><td>1</td><td>1</td><td>0</td><td><strong>0</strong></td><td></td><td>1</td><td>1</td><td>1</td><td>0</td><td><strong>1</strong></td></tr>
                  <tr><td>0</td><td>1</td><td>1</td><td>1</td><td><strong>1</strong></td><td></td><td>1</td><td>1</td><td>1</td><td>1</td><td><strong>0</strong></td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="ch4_fig437"></div>
            <div class="svg-caption">รูปที่ 4.37 ลอจิกไดอะแกรมของวงจรสร้างพาริตี้คู่ 3 บิต และวงจรตรวจสอบพาริตี้คู่ 4 บิต</div>
          </div>
        </div>

        <div class="sim-block" id="t48-sim" data-sim="ch4-parity"></div>
      `,
      examples: []
    }
  );
})();

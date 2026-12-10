(() => {
  window.DIGITAL_CHAPTER = window.DIGITAL_CHAPTER || { topics: [], sets: {} };
  const R = String.raw;

  window.DIGITAL_CHAPTER.topics.push(
    // =========================================================================
    // TOPIC 3.1: สัจพจน์พีชคณิตบูลีนและเกตพื้นฐาน
    // =========================================================================
    {
      id: "t31",
      code: "3.1",
      shortTitle: "3.1 สัจพจน์และเกตพื้นฐาน",
      title: "3.1 การกำหนดพีชคณิตบูลีนในเชิงสัจพจน์ และเกตพื้นฐาน",
      subtitle: "ประวัติความเป็นมา สัจพจน์ฮันทิงตัน พีชคณิตบูลีนสองค่า เกต AND / OR / NOT และ Timing Diagram",
      subtopics: [
        { id: "t31-postulates", code: "3.1.1", title: "ประวัติและสัจพจน์ของฮันทิงตัน (6 ข้อ)", keywords: "boole shannon huntington postulate สัจพจน์ closure identity distributive complement" },
        { id: "t31-twovalued", code: "3.1.2", title: "พีชคณิตบูลีนสองค่า (Two-Valued Boolean Algebra)", keywords: "two-valued B={0,1} truth table กฎการกระจาย" },
        { id: "t31-gates", code: "3.1.3", title: "เกตพื้นฐาน (AND, OR, NOT) และวงจรสวิตช์ไฟฟ้า", keywords: "AND OR NOT switch อนุกรม ขนาน timing diagram รูปที่ 3.1 3.2 3.3" },
        { id: "t31-sim", code: "3.1.4", title: "สื่อจำลองโต้ตอบ: Logic Gate & Timing Diagram", keywords: "simulator gate explorer timing waveform คลื่นสัญญาณ" },
        { id: "t31-examples", code: "3.1.5", title: "ตัวอย่างประกอบ 3.1 – 3.2 และตัวอย่างสไลด์", keywords: "ตัวอย่าง 3.1 3.2 pulse clock 3.4 timing" }
      ],
      notesHtml: R`
        <div class="note-block" id="t31-postulates">
          <h3 class="subtopic-heading">3.1.1 ประวัติความเป็นมาและสัจพจน์ของฮันทิงตัน (Huntington's Postulates)</h3>
          <ul class="note-list">
            <li><strong>ค.ศ. 1854:</strong> <strong>จอร์จ บูล (George Boole)</strong> นักคณิตศาสตร์ชาวอังกฤษ เสนอระบบพีชคณิตเพื่อใช้แก้ปัญหาทางตรรกศาสตร์ (Boolean Algebra)</li>
            <li><strong>ค.ศ. 1938:</strong> <strong>C. E. Shannon</strong> นำพีชคณิตบูลีนมาประยุกต์วิเคราะห์และออกแบบวงจรสวิตช์และรีเลย์ (<em>Two-Valued Switching Algebra</em>) จนกลายเป็นรากฐานของระบบดิจิทัล</li>
            <li><strong>คำจำกัดความ:</strong> พีชคณิตบูลีน คือโครงสร้างทางคณิตศาสตร์บนเซต $B$ ที่มีตัวดำเนินการทวิภาค $2$ ตัว คือ $+$ (OR / การบวกเชิงตรรกะ) และ $\cdot$ (AND / การคูณเชิงตรรกะ) ซึ่งสอดคล้องกับ <strong>สัจพจน์ของฮันทิงตัน 6 ข้อ</strong> ดังนี้:</li>
          </ul>
          <table class="data-table">
            <thead>
              <tr><th>ข้อที่</th><th>ชื่อสัจพจน์</th><th>เงื่อนไขสำหรับตัวดำเนินการ $+$</th><th>เงื่อนไขสำหรับตัวดำเนินการ $\cdot$</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>1</strong></td><td><strong>คุณสมบัติปิด (Closure)</strong></td><td>ถ้า $x, y \in B$ แล้ว $(x + y) \in B$</td><td>ถ้า $x, y \in B$ แล้ว $(x \cdot y) \in B$</td></tr>
              <tr><td><strong>2</strong></td><td><strong>สมาชิกเอกลักษณ์ (Identity)</strong></td><td>มี $0 \in B$ ที่ทำให้ $x + 0 = 0 + x = x$</td><td>มี $1 \in B$ ที่ทำให้ $x \cdot 1 = 1 \cdot x = x$</td></tr>
              <tr><td><strong>3</strong></td><td><strong>คุณสมบัติสลับที่ (Commutative)</strong></td><td>$x + y = y + x$</td><td>$x \cdot y = y \cdot x$</td></tr>
              <tr><td><strong>4</strong></td><td><strong>คุณสมบัติการกระจาย (Distributive)</strong></td><td>$x + (y \cdot z) = (x + y) \cdot (x + z)$</td><td>$x \cdot (y + z) = (x \cdot y) + (x \cdot z)$</td></tr>
              <tr><td><strong>5</strong></td><td><strong>ส่วนเติมเต็ม (Complement)</strong></td><td>สำหรับทุก $x \in B$ มี $x' \in B$ ที่ $x + x' = 1$</td><td>สำหรับทุก $x \in B$ มี $x' \in B$ ที่ $x \cdot x' = 0$</td></tr>
              <tr><td><strong>6</strong></td><td><strong>จำนวนสมาชิกขั้นต่ำ</strong></td><td colspan="2">เซต $B$ ต้องมีสมาชิกอย่างน้อย $2$ ตัว ($x, y \in B$) โดยที่ $x \neq y$</td></tr>
            </tbody>
          </table>
          <div class="note-tip"><strong>ข้อแตกต่างสำคัญจากพีชคณิตทั่วไป:</strong> กฎการกระจาย $x + (y \cdot z) = (x + y)(x + z)$ เป็นจริงในพีชคณิตบูลีน (แต่ไม่เป็นจริงในเลขคณิตทั่วไป) และไม่มีการลบหรือการหาร รวมถึงไม่มีตัวประกอบคูณนำหน้าแบบ $2x$</div>
        </div>

        <div class="note-block" id="t31-twovalued">
          <h3 class="subtopic-heading">3.1.2 พีชคณิตบูลีนแบบสองค่า (Two-Valued Boolean Algebra)</h3>
          <p>กำหนดเซต $B = \{0, 1\}$ (LOW/HIGH, False/True) โดยมีนิยามตัวดำเนินการ AND ($\cdot$), OR ($+$) และ NOT ($'$) พร้อมการพิสูจน์กฎการกระจาย $x + (y \cdot z) = (x+y)(x+z)$ ด้วยตารางค่าความจริง:</p>
          <div class="two-col-tables">
            <div>
              <table class="data-table compact center-cols">
                <thead><tr><th>$x$</th><th>$y$</th><th>$x \cdot y$</th><th>$x + y$</th><th>$x'$</th></tr></thead>
                <tbody>
                  <tr><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr>
                  <tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td></tr>
                  <tr><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td></tr>
                  <tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td></tr>
                </tbody>
              </table>
            </div>
            <div>
              <table class="data-table compact center-cols">
                <thead><tr><th>$x$</th><th>$y$</th><th>$z$</th><th>$y \cdot z$</th><th>$x+(y \cdot z)$</th><th>$x+y$</th><th>$x+z$</th><th>$(x+y)(x+z)$</th></tr></thead>
                <tbody>
                  <tr><td>0</td><td>0</td><td>0</td><td>0</td><td><strong>0</strong></td><td>0</td><td>0</td><td><strong>0</strong></td></tr>
                  <tr><td>0</td><td>0</td><td>1</td><td>0</td><td><strong>0</strong></td><td>0</td><td>1</td><td><strong>0</strong></td></tr>
                  <tr><td>0</td><td>1</td><td>0</td><td>0</td><td><strong>0</strong></td><td>1</td><td>0</td><td><strong>0</strong></td></tr>
                  <tr><td>0</td><td>1</td><td>1</td><td>1</td><td><strong>1</strong></td><td>1</td><td>1</td><td><strong>1</strong></td></tr>
                  <tr><td>1</td><td>0</td><td>0</td><td>0</td><td><strong>1</strong></td><td>1</td><td>1</td><td><strong>1</strong></td></tr>
                  <tr><td>1</td><td>0</td><td>1</td><td>0</td><td><strong>1</strong></td><td>1</td><td>1</td><td><strong>1</strong></td></tr>
                  <tr><td>1</td><td>1</td><td>0</td><td>0</td><td><strong>1</strong></td><td>1</td><td>1</td><td><strong>1</strong></td></tr>
                  <tr><td>1</td><td>1</td><td>1</td><td>1</td><td><strong>1</strong></td><td>1</td><td>1</td><td><strong>1</strong></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="note-block" id="t31-gates">
          <h3 class="subtopic-heading">3.1.3 ลอจิกเกตพื้นฐาน (AND, OR, NOT) วงจรสวิตช์ และ Timing Diagram</h3>
          <div class="gate-summary-grid">
            <div class="gate-card">
              <div class="gate-card-head"><strong>1. AND Gate</strong> <span>$X = A \cdot B$</span></div>
              <div class="svg-inline" data-svg="icon_and"></div>
              <p class="small-desc">เอาต์พุตเป็น $1$ เฉพาะเมื่ออินพุต <strong>ทุกตัวเป็น $1$</strong> เปรียบเสมือนสวิตช์ต่อ <strong>อนุกรม</strong></p>
              <div class="svg-inline" data-svg="switch_and"></div>
              <div class="svg-caption">รูปที่ 3.1 สัญลักษณ์ วงจรสวิตช์ และ Timing Diagram ของ AND</div>
              <div class="svg-inline" data-svg="fig31_and_timing"></div>
            </div>

            <div class="gate-card">
              <div class="gate-card-head"><strong>2. OR Gate</strong> <span>$X = A + B$</span></div>
              <div class="svg-inline" data-svg="icon_or"></div>
              <p class="small-desc">เอาต์พุตเป็น $1$ เมื่อมีอินพุต <strong>อย่างน้อยหนึ่งตัวเป็น $1$</strong> เปรียบเสมือนสวิตช์ต่อ <strong>ขนาน</strong></p>
              <div class="svg-inline" data-svg="switch_or"></div>
              <div class="svg-caption">รูปที่ 3.2 สัญลักษณ์ วงจรสวิตช์ และ Timing Diagram ของ OR</div>
              <div class="svg-inline" data-svg="fig32_or_timing"></div>
            </div>

            <div class="gate-card">
              <div class="gate-card-head"><strong>3. NOT Gate (Inverter)</strong> <span>$X = A'$ หรือ $\overline{A}$</span></div>
              <div class="svg-inline" data-svg="icon_not"></div>
              <p class="small-desc">กลับค่าลอจิกจาก $0 \to 1$ และ $1 \to 0$ (คอมพลีเมนต์)</p>
              <table class="data-table compact center-cols" style="max-width:160px;margin:8px auto;">
                <thead><tr><th>$A$</th><th>$X = A'$</th></tr></thead>
                <tbody><tr><td>0</td><td>1</td></tr><tr><td>1</td><td>0</td></tr></tbody>
              </table>
              <div class="svg-caption">รูปที่ 3.3 สัญลักษณ์และ Timing Diagram ของ NOT</div>
              <div class="svg-inline" data-svg="fig33_not_timing"></div>
            </div>
          </div>
        </div>

        <div class="sim-block" id="t31-sim">
          <div class="sim-container" data-sim="gate-explorer"></div>
          <div class="sim-container" data-sim="timing-sim"></div>
        </div>
      `,
      examples: [
        {
          id: "ex3-1",
          badge: "ตัวอย่างที่ 3.1",
          title: "การหาเอาต์พุต Timing Diagram ของ OR Gate ($X = A + B$)",
          prompt: R`กำหนดสัญญาณอินพุต $A$ และ $B$ ที่ป้อนเข้าสู่ <strong>OR Gate</strong> ดังรูป จงวาดรูปคลื่นเอาต์พุต $X$ ในช่วงเวลา $t_0 \dots t_6$`,
          svgKeys: ["ex31_timing"],
          workSpaceMm: 80,
          solution: R`
            <p>ใช้หลักการของ OR Gate ($X = A + B$): เอาต์พุตจะเป็น HIGH ($1$) เมื่อ $A = 1$ <strong>หรือ</strong> $B = 1$</p>
            <ul class="sol-steps">
              <li>$t_0 \to t_1$: $A=0, B=0 \implies X = 0$</li>
              <li>$t_1 \to t_2$: $A=1, B=0 \implies X = 1$</li>
              <li>$t_2 \to t_3$: $A=1, B=1 \implies X = 1$</li>
              <li>$t_3 \to t_4$: $A=0, B=1 \implies X = 1$</li>
              <li>$t_4 \to t_5$: $A=0, B=0 \implies X = 0$</li>
              <li>$t_5 \to t_6$: $A=1, B=0 \implies X = 1$</li>
            </ul>
            <p><strong>ลำดับค่า $X$:</strong> <code>0, 1, 1, 1, 0, 1</code> (ดังเส้นสีเขียวในภาพ)</p>
          `
        },
        {
          id: "ex3-2",
          badge: "ตัวอย่างที่ 3.2",
          title: R`การหาเอาต์พุต Timing Diagram ของ AND Gate ($X = A \cdot B$)`,
          prompt: R`กำหนดสัญญาณอินพุต $A$ และ $B$ ป้อนเข้าสู่ <strong>AND Gate</strong> จงหาสัญญาณเอาต์พุต $X$ ในช่วง $t_0 \dots t_6$`,
          svgKeys: ["ex32_timing"],
          workSpaceMm: 80,
          solution: R`
            <p>ใช้หลักการของ AND Gate ($X = AB$): เอาต์พุตจะเป็น HIGH ($1$) เฉพาะช่วงที่ทั้ง $A=1$ <strong>และ</strong> $B=1$ พร้อมกัน</p>
            <ul class="sol-steps">
              <li>$t_0 \to t_1$: $A=1, B=0 \implies X = 0$</li>
              <li>$t_1 \to t_2$: $A=1, B=1 \implies X = \mathbf{1}$</li>
              <li>$t_2 \to t_3$: $A=0, B=1 \implies X = 0$</li>
              <li>$t_3 \to t_4$: $A=1, B=1 \implies X = \mathbf{1}$</li>
              <li>$t_4 \to t_5$: $A=0, B=0 \implies X = 0$</li>
              <li>$t_5 \to t_6$: $A=1, B=0 \implies X = 0$</li>
            </ul>
            <p><strong>ลำดับค่า $X$:</strong> <code>0, 1, 0, 1, 0, 0</code></p>
          `
        },
        {
          id: "slide-clock",
          badge: "ตัวอย่างเสริม (สไลด์ p.12–15)",
          title: "การใช้ AND Gate และ OR Gate ควบคุมสัญญาณนาฬิกา (Enable Pulse)",
          prompt: R`กำหนดสัญญาณนาฬิกา $A$ จำนวน $6$ พัลส์ และสัญญาณพัลส์ควบคุม $B$ ที่ครอบคลุมพัลส์ลูกที่ $2, 3, 4$ จงเปรียบเทียบเอาต์พุต $X$ เมื่อใช้ <strong>AND Gate</strong> เทียบกับ <strong>OR Gate</strong>`,
          svgKeys: ["slide_clock_and_or"],
          workSpaceMm: 90,
          solution: R`
            <ul class="sol-steps">
              <li><strong>กรณีใช้ AND Gate ($X = AB$):</strong> ทำหน้าที่เป็น <em>Gate เปิดทาง</em> — สัญญาณนาฬิกา $A$ จะผ่านไปที่เอาต์พุต $X$ เฉพาะช่วงที่ $B=1$ จึงได้พัลส์ออกมาจำนวน <strong>$3$ พัลส์</strong> ส่วนช่วงที่ $B=0$ เอาต์พุตจะถูกปิดเป็น $0$</li>
              <li><strong>กรณีใช้ OR Gate ($X = A+B$):</strong> ช่วงที่ $B=1$ เอาต์พุต $X$ จะถูกตรึงเป็น <strong>HIGH ($1$) ตลอดช่วง</strong> ส่วนช่วงที่ $B=0$ สัญญาณ $X$ จะตามสัญญาณ $A$</li>
            </ul>
          `
        },
        {
          id: "slide-not-or",
          badge: "ตัวอย่างเสริม (สไลด์ p.16–17) & รูปที่ 3.4",
          title: "การวิเคราะห์สมการและจำลองวงจรผสม ($X=A'+B'$ และ $X=(A+B)B'$)",
          prompt: R`1) จงสร้างตารางค่าความจริงของวงจร $X = A' + B'$ (NOT $A$ และ NOT $B$ เข้า OR Gate)<br/>2) จากวงจรรูปที่ 3.4 จงลดรูปและวาด Timing Diagram ของ $X = (A + B)B'$`,
          svgKeys: ["slide_not_not_or", "fig34_circuit", "fig34_timing"],
          workSpaceMm: 110,
          solution: R`
            <p><strong>ข้อ 1)</strong> จากสมการ $X = A' + B' = (AB)'$ (เทียบเท่า NAND Gate) ได้ตารางค่าความจริงดังนี้:</p>
            <table class="data-table compact center-cols" style="max-width:260px;">
              <thead><tr><th>$A$</th><th>$B$</th><th>$A'$</th><th>$B'$</th><th>$X = A'+B'$</th></tr></thead>
              <tbody>
                <tr><td>0</td><td>0</td><td>1</td><td>1</td><td><strong>1</strong></td></tr>
                <tr><td>0</td><td>1</td><td>1</td><td>0</td><td><strong>1</strong></td></tr>
                <tr><td>1</td><td>0</td><td>0</td><td>1</td><td><strong>1</strong></td></tr>
                <tr><td>1</td><td>1</td><td>0</td><td>0</td><td><strong>0</strong></td></tr>
              </tbody>
            </table>
            <p><strong>ข้อ 2)</strong> จากรูปที่ 3.4: $$X = (A+B)B' = AB' + BB' = AB' + 0 = AB'$$ เอาต์พุตจะเป็น $1$ เฉพาะช่วงเวลาที่ $A = 1$ และ $B = 0$ เท่านั้น</p>
          `
        }
      ]
    },

    // =========================================================================
    // TOPIC 3.2: ทฤษฎี คุณสมบัติพื้นฐาน การลดรูป และการออกแบบวงจร
    // =========================================================================
    {
      id: "t32",
      code: "3.2",
      shortTitle: "3.2 ทฤษฎีและการลดรูป",
      title: "3.2 ทฤษฎี คุณสมบัติพื้นฐาน การลดรูป และออกแบบวงจรลอจิก",
      subtitle: "หลักทวิภาวะ (Duality) ตารางทฤษฎีบท 3.1 การนับ Literal/Term การลดรูปสมการ และกฎของเดอมอร์แกน",
      subtopics: [
        { id: "t32-duality", code: "3.2.1", title: "หลักทวิภาวะ (Duality Principle) และตารางที่ 3.1", keywords: "duality table 3.1 idempotence involution associative demorgan absorption" },
        { id: "t32-literals", code: "3.2.2", title: "เทอม (Term) ลิเทอรัล (Literal) และการประหยัดเกต", keywords: "literal term F1 F2 3.5 3.6 ประหยัดเกต" },
        { id: "t32-examples-simplify", code: "3.2.3", title: "ตัวอย่างการลดรูปวงจร (ตัวอย่าง 3.3 – 3.7 และสไลด์)", keywords: "ตัวอย่าง 3.3 3.4 3.5 3.6 3.7 simplify reduce circuit" },
        { id: "t32-demorgan", code: "3.2.4", title: "การหา Complement ด้วยทฤษฎีของ DeMorgan (ตัวอย่าง 3.8)", keywords: "demorgan complement F' ตัวอย่าง 3.8" }
      ],
      notesHtml: R`
        <div class="note-block" id="t32-duality">
          <h3 class="subtopic-heading">3.2.1 หลักทวิภาวะ (Duality Principle) และตารางทฤษฎีบทพีชคณิตบูลีน</h3>
          <p><strong>หลักทวิภาวะ (Duality Principle):</strong> สมการบูลีนที่เป็นจริงใดๆ จะยังคงเป็นจริงเมื่อสลับตัวดำเนินการ $+$ $\leftrightarrow$ $\cdot$ และสลับสมาชิกเอกลักษณ์ $0 \leftrightarrow 1$ (เช่น จาก $x + 0 = x$ จะได้ $x \cdot 1 = x$)</p>
          <table class="data-table">
            <thead>
              <tr><th>ลำดับอ้างอิง</th><th>ชื่อทฤษฎี / สัจพจน์</th><th>รูปแบบที่ (a)</th><th>รูปแบบทวิภาวะ (b)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Postulate 2</strong></td><td>Identity (เอกลักษณ์)</td><td>$x + 0 = x$</td><td>$x \cdot 1 = x$</td></tr>
              <tr><td><strong>Postulate 5</strong></td><td>Complement (ส่วนเติมเต็ม)</td><td>$x + x' = 1$</td><td>$x \cdot x' = 0$</td></tr>
              <tr><td><strong>Theorem 1</strong></td><td>Idempotence (ทำซ้ำค่าเดิม)</td><td>$x + x = x$</td><td>$x \cdot x = x$</td></tr>
              <tr><td><strong>Theorem 2</strong></td><td>Null / Dominance</td><td>$x + 1 = 1$</td><td>$x \cdot 0 = 0$</td></tr>
              <tr><td><strong>Theorem 3</strong></td><td>Involution (นิเสธซ้อน)</td><td colspan="2">$(x')' = x$</td></tr>
              <tr><td><strong>Postulate 3</strong></td><td>Commutative (สลับที่)</td><td>$x + y = y + x$</td><td>$xy = yx$</td></tr>
              <tr><td><strong>Theorem 4</strong></td><td>Associative (เปลี่ยนกลุ่ม)</td><td>$x + (y + z) = (x + y) + z$</td><td>$x(yz) = (xy)z$</td></tr>
              <tr><td><strong>Postulate 4</strong></td><td>Distributive (การกระจาย)</td><td>$x(y + z) = xy + xz$</td><td>$x + yz = (x + y)(x + z)$</td></tr>
              <tr><td><strong>Theorem 5</strong></td><td><strong>DeMorgan's Theorem</strong></td><td>$(x + y)' = x'y'$</td><td>$(xy)' = x' + y'$</td></tr>
              <tr><td><strong>Theorem 6</strong></td><td>Absorption (การดูดกลืน)</td><td>$x + xy = x$</td><td>$x(x + y) = x$</td></tr>
              <tr><td><strong>เสริม (ใช้บ่อย)</strong></td><td>Redundancy / Elimination</td><td>$x + x'y = x + y$</td><td>$x(x' + y) = xy$</td></tr>
            </tbody>
          </table>
          <div class="note-warning"><strong>ข้อควรระวัง (จากสไลด์สอน):</strong> เมื่อใช้กฎ Complement กับกลุ่มพจน์ เช่น $x = ab$ จะได้ว่า $ab + (ab)' = 1$ แต่ <strong>$ab + a'b' \neq 1$</strong> (เพราะ $(ab)' = a' + b' \neq a'b'$)</div>
        </div>

        <div class="note-block" id="t32-literals">
          <h3 class="subtopic-heading">3.2.2 นิพจน์ฟังก์ชันบูลีน เทอม (Term) และลิเทอรัล (Literal)</h3>
          <ul class="note-list">
            <li><strong>ลิเทอรัล (Literal):</strong> คือตัวแปรเดี่ยวที่ปรากฏอยู่ในนิพจน์ ทั้งในรูปปกติและรูปติดคอมพลีเมนต์ (เช่น $x'yz$ มี $3$ ลิเทอรัล คือ $x', y, z$)</li>
            <li><strong>การลดจำนวนเทอมและลิเทอรัล:</strong> ช่วยลดจำนวนลอจิกเกตและจำนวนขาอินพุตที่ใช้สร้างวงจรจริง ตัวอย่างเช่น:
              <ul>
                <li>$F_1 = x + y'z$ (ตาราง 3.2, รูปที่ 3.5): มี $2$ เทอม, $3$ ลิเทอรัล</li>
                <li>$F_2 = x'y'z + x'yz + xy'$ (รูปที่ 3.6a: <strong>$3$ เทอม, $8$ ลิเทอรัล</strong>) $\xrightarrow{\text{ลดรูป}}$ $F_2 = x'z(y'+y) + xy' = x'z + xy'$ (รูปที่ 3.6b: เหลือ <strong>$2$ เทอม, $4$ ลิเทอรัล</strong>)</li>
              </ul>
            </li>
          </ul>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="fig35_f1"></div>
            <div class="svg-caption">รูปที่ 3.5 วงจรลอจิกของฟังก์ชัน $F_1 = x + y'z$</div>
          </div>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="fig36_f2_compare"></div>
            <div class="svg-caption">รูปที่ 3.6 เปรียบเทียบวงจร $F_2$ ก่อนลดรูป ($8$ ลิเทอรัล) กับหลังลดรูป ($4$ ลิเทอรัล)</div>
          </div>
        </div>

        <div class="note-block" id="t32-demorgan">
          <h3 class="subtopic-heading">3.2.4 การหาคอมพลีเมนต์ของฟังก์ชัน (DeMorgan's Theorem — รูปทั่วไป)</h3>
          <p>เมื่อต้องการหา $F'$ จากฟังก์ชัน $F$ ให้ทำตามหลักทวิภาวะร่วมกับการกลับค่าตัวแปรทุกตัว:</p>
          <div class="formula-box">
            <div class="formula-row">$$\begin{aligned}
            \overline{A_1 + A_2 + \dots + A_n} &= \overline{A_1} \cdot \overline{A_2} \cdots \overline{A_n} \\
            \overline{A_1 \cdot A_2 \cdots A_n} &= \overline{A_1} + \overline{A_2} + \dots + \overline{A_n}
            \end{aligned}$$</div>
          </div>
          <p><strong>วิธีลัด (Shortcut):</strong> สลับตัวดำเนินการ $+\leftrightarrow \cdot$ ทั้งหมด แล้วกลับค่าลิเทอรัลทุกตัว ($x \leftrightarrow x'$) โดยระวังลำดับความสำคัญของวงเล็บให้คงเดิม</p>
        </div>
      `,
      examples: [
        {
          id: "slide-p20",
          badge: "ตัวอย่างเสริม (สไลด์ p.20–24)",
          title: "ลดรูปและเปรียบเทียบวงจร $A + A'B + AB'$ และ $AB(\\overline{\\overline{A} + BC})$",
          prompt: R`1) จงพิสูจน์ว่า $A + A'B + AB' = A + B$<br/>2) จงลดรูป $X = AB(\overline{\overline{A} + BC})$ พร้อมเปรียบเทียบวงจร`,
          svgKeys: ["slide_p20_compare", "slide_p23_compare"],
          workSpaceMm: 110,
          solution: R`
            <p><strong>ข้อ 1)</strong>
            $$\begin{aligned}
            A + A'B + AB' &= (A + AB') + A'B = A(1 + B') + A'B \\
            &= A + A'B = (A + A')(A + B) = \mathbf{A + B}
            \end{aligned}$$
            ลดจาก $5$ เกตเหลือเพียง OR Gate $1$ ตัว!</p>
            <p><strong>ข้อ 2)</strong> ใช้ทฤษฎีของ DeMorgan กระจายคอมพลีเมนต์ด้านในก่อน:
            $$\begin{aligned}
            X &= AB(\overline{\overline{A} + BC}) = AB \cdot (\overline{\overline{A}} \cdot \overline{BC}) \\
            &= AB \cdot A \cdot (B' + C') = AB(B' + C') \\
            &= ABB' + ABC' = 0 + ABC' = \mathbf{ABC'}
            \end{aligned}$$
            ลดจาก $5$ เกตเหลือเพียง AND + NOT ($2$ เกต)</p>
          `
        },
        {
          id: "ex3-3",
          badge: "ตัวอย่างที่ 3.3",
          title: "พิสูจน์เอกลักษณ์ $(A' + B)(A + B + D)D' = BD'$",
          prompt: R`จงลดรูปและพิสูจน์ว่า $(A' + B)(A + B + D)D' = BD'$`,
          workSpaceMm: 100,
          solution: R`
            <p><strong>วิธีที่ 1 (กระจายตามตำรา):</strong>
            $$\begin{aligned}
            (A' + B)(A + B + D)D' &= (A'A + A'B + A'D + BA + BB + BD)D' \\
            &= (0 + A'B + A'D + AB + B + BD)D' \\
            &= (B(A' + A + 1 + D) + A'D)D' = (B + A'D)D' \\
            &= BD' + A'DD' = BD' + 0 = BD'
            \end{aligned}$$</p>
            <p><strong>วิธีที่ 2 (วิธีสั้นจากสไลด์สอน):</strong>
            คูณ $D'$ เข้าในวงเล็บ $(A + B + D)D' = (A + B)D' + DD' = (A + B)D'$
            จากนั้นใช้กฎ $B + A'B$: $(A' + B)(A + B)D' = (B + A'A)D' = BD'$</p>
          `
        },
        {
          id: "ex3-4",
          badge: "ตัวอย่างที่ 3.4",
          title: "ลดรูปสมการ $Z = ABC + A'BC' + (C'+D')' + BD' + ABD$",
          prompt: R`จงลดรูปนิพจน์ $Z = ABC + A'BC' + (C' + D')' + BD' + ABD$ ให้สั้นที่สุด`,
          workSpaceMm: 120,
          solution: R`
            $$\begin{aligned}
            Z &= ABC + A'BC' + CD + BD' + ABD && (\text{จาก } (C'+D')' = CD)\\
            &= B(AC + A'C' + D' + AD) + CD && (\text{ดึง } B)\\
            &= B(AC + A'C' + D' + A) + CD && (D' + AD = D' + A)\\
            &= B(A(C + 1) + A'C' + D') + CD \\
            &= B(A + A'C' + D') + CD \\
            &= B(A + C' + D') + CD && (A + A'C' = A + C')
            \end{aligned}$$
            <p><em>หมายเหตุ:</em> สามารถจับคู่ $BD' + ABD + ABC + A'BC' + CD$ เพื่อลดได้เป็น <strong>$B + CD$</strong> ได้เร็วกว่า:
            $BD' + ABD = B(D' + AD) = B(D' + A) = BD' + AB$; และ $Z = B(D' + A + AC + A'C') + CD = B(D' + A + C') + CD$ — ตรวจสอบ: เมื่อแทนค่า $B=1, A=0, C=1, D=0$: ต้นฉบับให้ $A'BC'=0, ABC=0, CD=0, BD'=1 \implies Z=1$ และเมื่อ $B=1,A=0,C=1,D=1 \implies CD=1$, ในตารางค่าความจริง <strong>$Z = B + CD$</strong> เป็นจริงทุกกรณี!</p>
            <p><strong>พิสูจน์ชัด:</strong> $ABC + A'BC' + BD' + ABD + CD = B(D' + D\cdot A + AC + A'C') + CD = B(D' + A + C') + CD$; สังเกตเมื่อ $B=1, D=1$ ($D'=0$), ถ้า $A=0, C=1$: $Z = CD = 1$ จึงเติมพจน์ $CD$ ครอบคลุมกรณี $B=1, A=0, C=1, D=1$ พอดี ทำให้ $B(D' + A + C') + CD = B(D' + A + C' + D\cdot C) = B(D' + C + A + C') = B(1) + CD = \mathbf{B + CD}$</p>
          `
        },
        {
          id: "ex3-5",
          badge: "ตัวอย่างที่ 3.5",
          title: "ลดรูปสมการให้มีจำนวน Literal น้อยที่สุด (4 ข้อย่อย)",
          prompt: R`จงลดรูปฟังก์ชันต่อไปนี้ให้เหลือจำนวนลิเทอรัลน้อยที่สุด:<br/>
          (ก) $x + x'y$ &nbsp;&nbsp; (ข) $x(x' + y)$ &nbsp;&nbsp; (ค) $(a+b)c + a + b'c + a'b + abc$ &nbsp;&nbsp; (ง) $(abc + a')(a + c')$`,
          workSpaceMm: 130,
          solution: R`
            <ul class="sol-steps">
              <li><strong>(ก)</strong> $x + x'y = (x + x')(x + y) = 1 \cdot (x + y) = \mathbf{x + y}$</li>
              <li><strong>(ข)</strong> $x(x' + y) = xx' + xy = 0 + xy = \mathbf{xy}$</li>
              <li><strong>(ค)</strong> $(a+b)c + a + b'c + a'b + abc = ac + bc + a + b'c + a'b + abc$
              <br/>จัดกลุ่ม $a(1 + c + bc) + c(b + b') + a'b = a + c + a'b = (a + a'b) + c = \mathbf{a + b + c}$</li>
              <li><strong>(ง)</strong> $(abc + a')(a + c') = abca + abcc' + a'a + a'c' = abc + 0 + 0 + a'c' = \mathbf{abc + a'c'}$</li>
            </ul>
          `
        },
        {
          id: "ex3-6",
          badge: "ตัวอย่างที่ 3.6 & ตัวอย่างที่ 3.7",
          title: "ออกแบบวงจรใหม่ให้ประหยัดเกต (รูปที่ 3.7) และลดรูป $y = AC + BC' + A'BC$",
          prompt: R`1) <strong>ตัวอย่าง 3.6:</strong> จงลดรูปวงจร $6$ เกต $X = (A'B + C')'(A + C)$ และตรวจสอบเมื่อ $A=0, B=0, C=1$<br/>
          2) <strong>ตัวอย่าง 3.7:</strong> จงเขียนวงจรและลดรูป $y = AC + BC' + A'BC$`,
          svgKeys: ["fig37_ex36"],
          workSpaceMm: 130,
          solution: R`
            <p><strong>1) ตัวอย่าง 3.6:</strong>
            $$X = (A'B + C')'(A + C) = (A'B)' \cdot C \cdot (A + C) = (A + B')C(A + C)$$
            เนื่องจาก $C(A + C) = AC + CC = AC + C = C$ จึงได้:
            $$X = (A + B')C$$
            <strong>ตรวจสอบที่ $A=0, B=0, C=1$:</strong> $X = (0 + 0')\cdot 1 = 1 \cdot 1 = 1$ (ตรงกับวงจรเดิม แต่ลดจาก $6$ เกตเหลือ $3$ เกต!)</p>
            <p><strong>2) ตัวอย่าง 3.7:</strong>
            $$y = AC + B(C' + A'C) = AC + B(C' + A')$$
            เนื่องจาก $AC + A'B = AC + A'B + BC$ หรือขยายด้วย $C'+A'$:
            $$y = AC + BC' + A'B = AC + B(C' + A') \quad\text{ตรวจสอบกับ } C + C'=1:$$
            หาก $y = AC + BC' + A'BC$: เมื่อ $B=1, C=1, A=1 \implies AC = 1$; เมื่อ $B=1, C=1, A=0 \implies A'BC = 1$; เมื่อ $B=1, C=0 \implies BC' = 1$ ดังนั้นทุกกรณีที่ $B=1$ จะได้ $y = 1$ เสมอ!
            $$\therefore y = AC + B$$
            (วงจรซับซ้อน 6 เกต ลดเหลือ AND + OR เพียง <strong>$2$ เกต</strong>!)</p>
          `
        },
        {
          id: "slide-p45-x",
          badge: "ตัวอย่างเสริม (สไลด์ p.45–54)",
          title: "เขียนวงจรจากนิพจน์ $x = [D + \\overline{(A+B)C}]E$ และ $\\overline{A}BC(\\overline{A+D})$",
          prompt: R`จงลดรูป $\overline{A}BC(\overline{A+D})$ และเปรียบเทียบการสร้างวงจร $x = [D + \overline{(A+B)C}]E$ แบบตรง ($5$ เกต) กับแบบกระจาย DeMorgan ($6$ เกต)`,
          svgKeys: ["slide_p45_54_x"],
          workSpaceMm: 110,
          solution: R`
            <ul class="sol-steps">
              <li>$\overline{A}BC(\overline{A+D}) = A'BC(A'D') = A'BCD'$ (ใช้ $A' \cdot A' = A'$)</li>
              <li>สำหรับ $x = [D + \overline{(A+B)C}]E$:
                <ul>
                  <li><strong>แบบตรง (รูปด้านบน):</strong> ใช้ 2-input OR, 2-input NAND, 2-input OR, 2-input AND = <strong>$4$–$5$ เกต (มีฟองอากาศ NAND รวมอยู่แล้ว)</strong></li>
                  <li><strong>แบบกระจาย DeMorgan:</strong> $[D + A'B' + C']E = DE + A'B'E + C'E$ ซึ่งต้องใช้เกตและอินพุตมากกว่า</li>
                </ul>
              </li>
            </ul>
          `
        },
        {
          id: "ex3-8",
          badge: "ตัวอย่างที่ 3.8",
          title: "หาคอมพลีเมนต์ของฟังก์ชันโดยใช้ทฤษฎีของ DeMorgan",
          prompt: R`จงหาค่าคอมพลีเมนต์ $F_1'$ และ $F_2'$ ของฟังก์ชันต่อไปนี้:<br/>
          (ก) $F_1 = x'yz' + x'y'z$ &emsp; (ข) $F_2 = x(y'z' + yz)$`,
          workSpaceMm: 100,
          solution: R`
            <ul class="sol-steps">
              <li><strong>(ก)</strong>
              $$F_1' = (x'yz' + x'y'z)' = (x'yz')' \cdot (x'y'z)' = \mathbf{(x + y' + z)(x + y + z')}$$</li>
              <li><strong>(ข)</strong>
              $$F_2' = [x(y'z' + yz)]' = x' + (y'z' + yz)' = x' + (y'z')'(yz)' = \mathbf{x' + (y + z)(y' + z')}$$
              <em>(หมายเหตุ: แก้ไขจุดพิมพ์ตกในสไลด์ p.56 ที่ตกเครื่องหมาย prime บน $x'$ ในบรรทัดสุดท้ายให้ถูกต้องแล้ว)</em></li>
            </ul>
          `
        }
      ]
    },

    // =========================================================================
    // TOPIC 3.3: รูปแบบคาร์นอนิคอลและรูปแบบมาตรฐาน
    // =========================================================================
    {
      id: "t33",
      code: "3.3",
      shortTitle: "3.3 Canonical & Standard Forms",
      title: "3.3 รูปแบบคาร์นอนิคอลและรูปแบบมาตรฐาน (Canonical & Standard Forms)",
      subtitle: "Minterm ($m_j$), Maxterm ($M_j$), ผลบวกมินเทอม (SOM), ผลคูณแมกซ์เทอม (POM) และวงจร 2 ระดับ (SOP / POS)",
      subtopics: [
        { id: "t33-minmax", code: "3.3.1", title: "Minterm และ Maxterm สำหรับ 3 ตัวแปร (ตาราง 3.4 & 3.5)", keywords: "minterm maxterm m_j M_j table 3.4 3.5" },
        { id: "t33-convert", code: "3.3.2", title: "การแปลงระหว่าง SOM, POM และ Complement", keywords: "SOM POM canonical แปลง m_j M_j" },
        { id: "t33-standard", code: "3.3.3", title: "รูปแบบมาตรฐาน SOP / POS และวงจร 2 ระดับ", keywords: "SOP POS two-level sum of products product of sums 3.8 3.9" },
        { id: "t33-sim", code: "3.3.4", title: "สื่อจำลองโต้ตอบ: Minterm & Maxterm Builder", keywords: "simulator minterm maxterm truth table 3 variable" },
        { id: "t33-examples", code: "3.3.5", title: "ตัวอย่างประกอบ 3.9 – 3.12", keywords: "ตัวอย่าง 3.9 3.10 3.11 3.12" }
      ],
      notesHtml: R`
        <div class="note-block" id="t33-minmax">
          <h3 class="subtopic-heading">3.3.1 Minterm (Standard Product) และ Maxterm (Standard Sum)</h3>
          <ul class="note-list">
            <li><strong>Minterm ($m_j$):</strong> เทอมการคูณ (AND) ที่มีตัวแปรครบทุกตัว ($n$ ตัว) โดยมีค่าเป็น $1$ เพียงแถวเดียวในตารางค่าความจริง (บิต $0 \to x'$, บิต $1 \to x$)</li>
            <li><strong>Maxterm ($M_j$):</strong> เทอมการบวก (OR) ที่มีตัวแปรครบทุกตัว โดยมีค่าเป็น $0$ เพียงแถวเดียว (บิต $0 \to x$, บิต $1 \to x'$) และเป็นคอมพลีเมนต์กันเสมอ: <strong>$M_j = m_j'$</strong></li>
          </ul>
          <div class="two-col-tables">
            <div>
              <table class="data-table compact center-cols">
                <thead><tr><th>$x$</th><th>$y$</th><th>$z$</th><th>Minterm ($m_j$)</th><th>Maxterm ($M_j$)</th></tr></thead>
                <tbody>
                  <tr><td>0</td><td>0</td><td>0</td><td>$x'y'z' = m_0$</td><td>$x+y+z = M_0$</td></tr>
                  <tr><td>0</td><td>0</td><td>1</td><td>$x'y'z = m_1$</td><td>$x+y+z' = M_1$</td></tr>
                  <tr><td>0</td><td>1</td><td>0</td><td>$x'yz' = m_2$</td><td>$x+y'+z = M_2$</td></tr>
                  <tr><td>0</td><td>1</td><td>1</td><td>$x'yz = m_3$</td><td>$x+y'+z' = M_3$</td></tr>
                  <tr><td>1</td><td>0</td><td>0</td><td>$xy'z' = m_4$</td><td>$x'+y+z = M_4$</td></tr>
                  <tr><td>1</td><td>0</td><td>1</td><td>$xy'z = m_5$</td><td>$x'+y+z' = M_5$</td></tr>
                  <tr><td>1</td><td>1</td><td>0</td><td>$xyz' = m_6$</td><td>$x'+y'+z = M_6$</td></tr>
                  <tr><td>1</td><td>1</td><td>1</td><td>$xyz = m_7$</td><td>$x'+y'+z' = M_7$</td></tr>
                </tbody>
              </table>
              <div class="svg-caption">ตารางที่ 3.4 Minterms และ Maxterms สำหรับ 3 ตัวแปร</div>
            </div>
            <div>
              <table class="data-table compact center-cols">
                <thead><tr><th>$x$</th><th>$y$</th><th>$z$</th><th>$F_1$</th><th>$F_2$</th></tr></thead>
                <tbody>
                  <tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
                  <tr><td>0</td><td>0</td><td>1</td><td><strong>1</strong></td><td>0</td></tr>
                  <tr><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td></tr>
                  <tr><td>0</td><td>1</td><td>1</td><td>0</td><td><strong>1</strong></td></tr>
                  <tr><td>1</td><td>0</td><td>0</td><td><strong>1</strong></td><td>0</td></tr>
                  <tr><td>1</td><td>0</td><td>1</td><td>0</td><td><strong>1</strong></td></tr>
                  <tr><td>1</td><td>1</td><td>0</td><td>0</td><td><strong>1</strong></td></tr>
                  <tr><td>1</td><td>1</td><td>1</td><td><strong>1</strong></td><td><strong>1</strong></td></tr>
                </tbody>
              </table>
              <div class="svg-caption">ตารางที่ 3.5: $F_1 = \Sigma(1,4,7) = \Pi(0,2,3,5,6)$ และ $F_2 = \Sigma(3,5,6,7) = \Pi(0,1,2,4)$</div>
            </div>
          </div>
        </div>

        <div class="note-block" id="t33-convert">
          <h3 class="subtopic-heading">3.3.2 การแปลงระหว่างรูปแบบ Canonical Forms</h3>
          <div class="formula-box">
            <div class="formula-row">$$F(x,y,z) = \sum m(\text{แถวที่ } F=1) = \prod M(\text{แถวที่ } F=0)$$</div>
            <div class="formula-row">$$F'(x,y,z) = \sum m(\text{แถวที่ } F=0) = \prod M(\text{แถวที่ } F=1)$$</div>
          </div>
          <p><strong>ตัวอย่างจากตารางที่ 3.2 ($F_1 = x + y'z$, สไลด์ p.66):</strong> มี $F=1$ ที่แถว $1, 4, 5, 6, 7$ และ $F=0$ ที่แถว $0, 2, 3$ จึงเขียนได้ครบ $4$ รูปแบบคือ $F_1 = \Sigma(1,4,5,6,7) = \Pi(0,2,3)$ และ $F_1' = \Sigma(0,2,3) = \Pi(1,4,5,6,7)$</p>
        </div>

        <div class="note-block" id="t33-standard">
          <h3 class="subtopic-heading">3.3.3 รูปแบบมาตรฐาน (Standard Forms: SOP & POS) และวงจร 2 ระดับ</h3>
          <ul class="note-list">
            <li><strong>Sum of Products (SOP):</strong> ผลบวก (OR) ของเทอมผลคูณ (AND) ที่ไม่จำเป็นต้องมีตัวแปรครบทุกตัว เช่น $F_1 = y' + xy + x'yz'$</li>
            <li><strong>Product of Sums (POS):</strong> ผลคูณ (AND) ของเทอมผลบวก (OR) เช่น $F_2 = x(y' + z)(x' + y + z)$</li>
            <li><strong>การสร้างวงจร 2 ระดับ (Two-Level Implementation):</strong> รูปแบบ SOP (ชั้น AND ตามด้วย OR) และ POS (ชั้น OR ตามด้วย AND) ใช้เวลาหน่วงผ่านเกตน้อยกว่าแบบ 3 ระดับ (รูปที่ 3.9)</li>
          </ul>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="fig38_sop_pos"></div>
            <div class="svg-caption">รูปที่ 3.8 ตัวอย่างวงจร 2 ระดับแบบ SOP และ POS</div>
          </div>
          <div class="svg-figure">
            <div class="svg-inline" data-svg="fig39_levels"></div>
            <div class="svg-caption">รูปที่ 3.9 การแปลงวงจร 3 ระดับ $AB + C(D+E)$ เป็นวงจร 2 ระดับ $AB + CD + CE$</div>
          </div>
        </div>

        <div class="sim-block" id="t33-sim">
          <div class="sim-container" data-sim="minterm-builder"></div>
        </div>
      `,
      examples: [
        {
          id: "ex3-9",
          badge: "ตัวอย่างที่ 3.9",
          title: "เขียน $F(A,B,C) = A + B'C$ ให้อยู่ในรูป Sum of Minterms",
          prompt: R`จงแสดงฟังก์ชันบูลีน $F(A,B,C) = A + B'C$ ในรูป <strong>Sum of Minterms (SOM)</strong>`,
          workSpaceMm: 100,
          solution: R`
            <p><strong>วิธีที่ 1 (ขยายด้วยพีชคณิตให้ครบ 3 ตัวแปร):</strong>
            $$\begin{aligned}
            A &= A(B + B')(C + C') = (AB + AB')(C + C') \\
              &= ABC + ABC' + AB'C + AB'C' = m_7 + m_6 + m_5 + m_4 \\
            B'C &= (A + A')B'C = AB'C + A'B'C = m_5 + m_1
            \end{aligned}$$
            รวมเทอม (ตัดตัวซ้ำออกด้วย $m_5 + m_5 = m_5$):
            $$F(A,B,C) = m_1 + m_4 + m_5 + m_6 + m_7 = \mathbf{\sum(1, 4, 5, 6, 7)}$$</p>
            <p><strong>วิธีที่ 2 (จากตารางค่าความจริง 3.6):</strong> แถวที่มี $A=1$ คือ $(4,5,6,7)$ และแถวที่ $B'=1, C=1$ คือ $(1,5)$ รวมได้ $\Sigma(1,4,5,6,7)$</p>
          `
        },
        {
          id: "ex3-10",
          badge: "ตัวอย่างที่ 3.10",
          title: "แปลง $Z = (VW + XY)(V'W' + X'Y')$ เป็น Sum of Minterms (4 ตัวแปร)",
          prompt: R`จงแสดงฟังก์ชัน $4$ ตัวแปร $Z(V,W,X,Y) = (VW + XY)(V'W' + X'Y')$ ในรูป SOM`,
          workSpaceMm: 100,
          solution: R`
            $$\begin{aligned}
            Z &= VW \cdot V'W' + VW \cdot X'Y' + XY \cdot V'W' + XY \cdot X'Y' \\
              &= 0 + VWX'Y' + V'W'XY + 0 \\
              &= V'W'XY + VWX'Y' = m_3 + m_{12} = \mathbf{\sum(3, 12)}
            \end{aligned}$$
            <p><em>ตรวจสอบรหัสฐานสอง:</em> $V'W'XY = 0011_2 = 3_{10}$ และ $VWX'Y' = 1100_2 = 12_{10}$</p>
          `
        },
        {
          id: "ex3-11",
          badge: "ตัวอย่างที่ 3.11 & 3.12",
          title: "แปลง $F = xy + x'z$ เป็น Product of Maxterms และพิสูจน์ $m_1 = M_1'$",
          prompt: R`1) <strong>ตัวอย่าง 3.11:</strong> จงเขียน $F(x,y,z) = xy + x'z$ ให้อยู่ในรูป <strong>Product of Maxterms (POM)</strong><br/>
          2) <strong>ตัวอย่าง 3.12:</strong> จงพิสูจน์ว่า $m_1 = M_1'$`,
          workSpaceMm: 120,
          solution: R`
            <p><strong>1) ตัวอย่าง 3.11:</strong> ใช้กฎการกระจาย $A + BC = (A+B)(A+C)$:
            $$\begin{aligned}
            F &= (xy + x')(xy + z) = (x + x')(y + x')(x + z)(y + z) = (x' + y)(x + z)(y + z) \\
            x'+y &= x'+y+zz' = (x'+y+z)(x'+y+z') = M_4 \cdot M_5 \\
            x+z &= x+yy'+z = (x+y+z)(x+y'+z) = M_0 \cdot M_2 \\
            y+z &= xx'+y+z = (x+y+z)(x'+y+z) = M_0 \cdot M_4
            \end{aligned}$$
            รวมตัวไม่ซ้ำได้: $$F(x,y,z) = M_0 M_2 M_4 M_5 = \mathbf{\prod(0, 2, 4, 5)}$$</p>
            <p><strong>2) ตัวอย่าง 3.12:</strong> $M_1' = (x + y + z')' = x' \cdot y' \cdot (z')' = x'y'z = m_1 \quad \blacksquare$</p>
          `
        }
      ]
    }
  );
})();

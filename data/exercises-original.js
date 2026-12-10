(() => {
  window.DIGITAL_CHAPTER = window.DIGITAL_CHAPTER || { topics: [], sets: {} };
  const R = String.raw;

  // Register End-of-Chapter Exercises section (ex3) in topics list so it works seamlessly as its own window
  window.DIGITAL_CHAPTER.topics.push({
    id: "ex3",
    code: "แบบฝึกหัด",
    shortTitle: "แบบฝึกหัดท้ายบทที่ 3 (3.1–3.8)",
    title: "แบบฝึกหัดท้ายบทที่ 3: พีชคณิตบูลีนและลอจิกเกท (ข้อ 3.1 – 3.8)",
    subtitle: "รวมโจทย์ท้ายบทจากเอกสารประกอบการสอนบทที่ 3 และเฉลยวิธีทำละเอียดจากสไลด์สอนครั้งที่ 3 (ตรวจสอบความถูกต้องครบทุกข้อ)",
    isExerciseSection: true,
    subtopics: [
      { id: "ex3-q31", code: "ข้อ 3.1", title: "3.1 ลดรูปนิพจน์บูลีนพื้นฐาน (4 ข้อย่อย)", keywords: "3.1 simplify literal xy+xy'" },
      { id: "ex3-q32", code: "ข้อ 3.2", title: "3.2 ลดรูปให้ตรงตามจำนวน Literal เป้าหมาย", keywords: "3.2 literal minterm maxterm A'C'+ABC+AC'" },
      { id: "ex3-q33", code: "ข้อ 3.3", title: "3.3 หา Complement และพิสูจน์ FF'=0, F+F'=1", keywords: "3.3 complement F+F'=1 FF'=0" },
      { id: "ex3-q34", code: "ข้อ 3.4", title: "3.4 ตารางค่าความจริงของ F = xy + xy' + y'z", keywords: "3.4 truth table" },
      { id: "ex3-q35", code: "ข้อ 3.5", title: "3.5 หา Complement ในรูป Sum of Minterms", keywords: "3.5 complement minterm maxterm" },
      { id: "ex3-q36", code: "ข้อ 3.6", title: "3.6 ลดรูป T1 และ T2 จากตารางค่าความจริง", keywords: "3.6 T1 T2 truth table" },
      { id: "ex3-q37", code: "ข้อ 3.7", title: "3.7 วาดวงจรลอจิกโดยไม่ลดรูป (3 ข้อย่อย)", keywords: "3.7 logic diagram unsimplified" },
      { id: "ex3-q38", code: "ข้อ 3.8", title: "3.8 วิเคราะห์วงจร Bistable SR Latch (IC 4011B)", keywords: "3.8 bistable latch 4011B active low LED" }
    ],
    notesHtml: R`
      <div class="note-block">
        <div class="note-tip"><strong>คำแนะนำ:</strong> แบบฝึกหัดชุดนี้รวบรวมโจทย์ท้ายบทที่ 3 ทั้งหมด $8$ ข้อใหญ่ พร้อมแบบฝึกหัดประจำหัวข้อ 3.1–3.6 โดยได้ตรวจสอบความถูกต้องของดัชนี Minterm/Maxterm และพีชคณิตจากสไลด์สอนครั้งที่ 3 เรียบร้อยแล้ว</div>
      </div>
    `,
    examples: []
  });

  // Set 1: ชุดต้นฉบับ PDF & สไลด์สอนครั้งที่ 3
  window.DIGITAL_CHAPTER.sets.original = {
    id: "original",
    label: "ชุดต้นฉบับ PDF & สไลด์",
    hint: "โจทย์ท้ายบทที่ 3 (ข้อ 3.1–3.8) และแบบฝึกทบทวนประจำหัวข้อจากเอกสารและสไลด์สอนครั้งที่ 3",
    sections: {
      t31: [
        {
          id: "orig-t31-1",
          num: "3.1-ก",
          badge: "สไลด์สอนครั้งที่ 3",
          prompt: R`จงระบุว่ากฎการกระจายในพีชคณิตบูลีนข้อใดที่เป็นจริง แต่ <strong>ไม่เป็นจริง</strong> ในพีชคณิตจำนวนจริงทั่วไป พร้อมพิสูจน์ด้วยตารางค่าความจริงสำหรับกรณี $x=0, y=1, z=1$`,
          lines: 3,
          solution: R`
            <p>กฎการกระจายของการบวกเหนือการคูณ: $$x + (y \cdot z) = (x + y)(x + z)$$</p>
            <p><strong>ตรวจกรณี $x=0, y=1, z=1$:</strong>
            <br/>ซ้าย: $0 + (1 \cdot 1) = 0 + 1 = \mathbf{1}$
            <br/>ขวา: $(0 + 1)(0 + 1) = 1 \cdot 1 = \mathbf{1}$ (เท่ากันทั้งสองข้าง)</p>
          `
        },
        {
          id: "orig-t31-2",
          num: "3.1-ข",
          badge: "วิเคราะห์ Timing",
          prompt: R`จากวงจร $X = A' + B'$ (ป้อน $A, B$ ผ่าน NOT เข้า OR Gate) หาก $A$ และ $B$ เป็นสัญญาณนาฬิกาที่ตรงกัน ($A = B$) เอาต์พุต $X$ จะมีลักษณะเหมือนเกตพื้นฐานใด?`,
          lines: 2,
          solution: R`
            <p>เมื่อ $A = B$: $$X = A' + A' = A'$$ เอาต์พุต $X$ จะทำหน้าที่เหมือน <strong>NOT Gate (Inverter)</strong> กลับเฟสสัญญาณนาฬิกา $A$</p>
          `
        }
      ],
      t32: [
        {
          id: "orig-t32-1",
          num: "3.2-ก",
          badge: "DeMorgan & Reduction",
          prompt: R`จงลดรูปนิพจน์ $Y = \overline{A + \overline{B}C} + A'B'$ ให้เหลือน้อยที่สุด`,
          lines: 3,
          solution: R`
            $$Y = A'(\overline{B'C}) + A'B' = A'(B + C') + A'B' = A'(B + B' + C') = A'(1 + C') = \mathbf{A'}$$
          `
        }
      ],
      t33: [
        {
          id: "orig-t33-1",
          num: "3.3-ก",
          badge: "Canonical Conversion",
          prompt: R`กำหนด $F(x,y,z) = \Sigma(0, 2, 5, 7)$ จงเขียน $F$ ในรูป <strong>POM ($\Pi$)</strong> และหา $F'$ ในรูป <strong>SOM ($\Sigma$)</strong>`,
          lines: 2,
          solution: R`
            <p>สำหรับ $3$ ตัวแปรมีดัชนี $0 \dots 7$:
            <br/>$\bullet\quad F(x,y,z) = \mathbf{\Pi(1, 3, 4, 6)}$
            <br/>$\bullet\quad F'(x,y,z) = \mathbf{\Sigma(1, 3, 4, 6)}$</p>
          `
        }
      ],
      t34: [
        {
          id: "orig-t34-1",
          num: "3.4-ก",
          badge: "16 Functions",
          prompt: R`จากตารางฟังก์ชันบูลีน $16$ แบบ ($F_0 \dots F_{15}$) สำหรับ $2$ ตัวแปร จงเขียนนิพจน์บูลีนของ <strong>Inhibition ($x$ แต่ไม่เอา $y$)</strong> และ <strong>Implication (ถ้า $x$ แล้ว $y$)</strong>`,
          lines: 2,
          solution: R`
            <ul class="sol-steps">
              <li><strong>Inhibition ($F_2$):</strong> $x \cdot y'$ (ให้ค่า $1$ เฉพาะเมื่อ $x=1, y=0$)</li>
              <li><strong>Implication ($F_{13}$):</strong> $x' + y$ (ให้ค่า $0$ เฉพาะเมื่อ $x=1, y=0$)</li>
            </ul>
          `
        }
      ],
      t35: [
        {
          id: "orig-t35-1",
          num: "3.5-ก",
          badge: "Universal Gates",
          prompt: R`จงแปลงวงจร $F = A'B + AB'$ (XOR) ให้สร้างด้วย <strong>NAND Gate ล้วน</strong> จะต้องใช้เกต NAND กี่ตัว (กรณีไม่มีอินพุตคอมพลีเมนต์ให้ใช้โดยตรง)?`,
          lines: 3,
          solution: R`
            <p>ใช้แบบวงจร XOR มาตรฐาน <strong>$4$ ตัว</strong> (หรือแบบทำ $A', B'$ แยก $5$ ตัว):</p>
            <p>$$F = \overline{\overline{A \cdot (AB)'} \cdot \overline{B \cdot (AB)'}}$$ ใช้เพียง <strong>4 ตัว</strong> หรือหากทำ Inverter แยก ($A', B'$) จะใช้ $5$ ตัวตามสไลด์ p.93</p>
          `
        }
      ],
      t36: [
        {
          id: "orig-t36-1",
          num: "3.6-ก",
          badge: "Parity & XOR",
          prompt: R`ข้อมูลขนาด 7 บิต คือ <code>110 1010</code> ต้องการส่งแบบ <strong>Odd Parity</strong> จงหาบิตพาริตี้ $P$ ที่ต่อท้าย และตรวจสอบว่าถ้าบิตที่ 3 เกิดผิดพลาดเป็น <code>0</code> ตัวรับจะตรวจพบหรือไม่`,
          lines: 3,
          solution: R`
            <ul class="sol-steps">
              <li><code>110 1010</code> มีเลข <code>1</code> อยู่ $4$ ตัว (เลขคู่) $\implies$ ต้องตั้ง <strong>$P = 1$</strong> เพื่อให้ทั้ง $8$ บิต (<code>1101 0101</code>) มีเลข <code>1</code> รวม $5$ ตัว (เลขคี่)</li>
              <li>หากเกิด Error $1$ บิต จำนวนเลข <code>1</code> จะเปลี่ยนเป็นเลขคู่ ($4$ หรือ $6$ ตัว) ทำให้วงจร XOR ฝั่งรับได้เอาต์พุต $0 \implies$ <strong>ตรวจพบความผิดพลาดได้ทันที</strong></li>
            </ul>
          `
        }
      ],
      ex3: [
        {
          id: "ex3-q31",
          num: "3.1",
          badge: "แบบฝึกหัดท้ายบท 3.1",
          type: "sub-calc",
          prompt: R`จงลดรูปนิพจน์บูลีนต่อไปนี้ให้เหลือน้อยที่สุด (Simplify the following Boolean expressions to a minimum number of literals):`,
          subItems: [
            {
              label: R`<strong>3.1.1)</strong> &nbsp; $xy + xy'$`,
              lines: 2,
              solution: R`$$xy + xy' = x(y + y') = x \cdot 1 = \mathbf{x}$$`
            },
            {
              label: R`<strong>3.1.2)</strong> &nbsp; $(x + y)(x + y')$`,
              lines: 2,
              solution: R`$$(x + y)(x + y') = x + yy' = x + 0 = \mathbf{x}$$`
            },
            {
              label: R`<strong>3.1.3)</strong> &nbsp; $xyz + x'y$`,
              lines: 2,
              solution: R`$$xyz + x'y = y(xz + x') = y(x' + z) \quad \text{(3 ลิเทอรัล)} \quad \text{หรือเขียนในรูป SOP ได้ } \mathbf{x'y + yz} \text{ (4 ลิเทอรัล)}$$`
            },
            {
              label: R`<strong>3.1.4)</strong> &nbsp; $(A + B)'(A' + B')'$`,
              lines: 2,
              solution: R`$$(A + B)'(A' + B')' = (A'B')(AB) = (A'A)(B'B) = 0 \cdot 0 = \mathbf{0}$$`
            }
          ]
        },
        {
          id: "ex3-q32",
          num: "3.2",
          badge: "แบบฝึกหัดท้ายบท 3.2",
          type: "sub-calc",
          prompt: R`จงลดรูปนิพจน์บูลีนต่อไปนี้ให้ได้จำนวนลิเทอรัล (Literals) ตามที่ระบุ:`,
          subItems: [
            {
              label: R`<strong>3.2.1)</strong> &nbsp; $A'C' + ABC + AC'$ &nbsp; (ลดให้เหลือ <strong>$3$ ลิเทอรัล</strong> พร้อมสร้างตารางค่าความจริง หา SOM และ POM)`,
              lines: 4,
              solution: R`
                <p><strong>ลดรูปสมการ:</strong> $$A'C' + ABC + AC' = C'(A' + A) + ABC = C' + ABC = (C' + AB)(C' + C) = \mathbf{C' + AB} \quad (3\text{ ลิเทอรัล})$$</p>
                <p><strong>ตารางค่าความจริง &amp; Canonical Forms:</strong> ค่าฟังก์ชันเป็น $1$ เมื่อ $C=0$ (แถว $0,2,4,6$) หรือ $A=1,B=1$ (แถว $6,7$):
                <br/>• $\text{SOM: } F(A,B,C) = \mathbf{\sum(0, 2, 4, 6, 7)}$
                <br/>• $\text{POM: } F(A,B,C) = \mathbf{\prod(1, 3, 5)}$
                <br/><em>(หมายเหตุ: ในสไลด์ p.100 เขียนดัชนีเริ่มนับจาก 1 เป็น $m_1,m_3,m_5,m_7,m_8$ และ $M_2 M_4 M_6$ ซึ่งเมื่อนับแบบมาตรฐาน 0-based คือ $\Sigma(0,2,4,6,7)$ และ $\Pi(1,3,5)$)</em></p>
              `
            },
            {
              label: R`<strong>3.2.2)</strong> &nbsp; $(x'y' + z)' + z + xy + wz$ &nbsp; (ลดให้เหลือ <strong>$3$ ลิเทอรัล</strong>)`,
              lines: 3,
              solution: R`
                $$\begin{aligned}
                (x'y' + z)' + z + xy + wz &= (x'y')'z' + z + xy + wz \\
                &= (x + y)z' + z(1 + w) + xy \\
                &= (x + y)z' + z + xy \\
                &= (x + y + z)(z' + z) + xy = x + y + z + xy = \mathbf{x + y + z} \quad (3\text{ ลิเทอรัล})
                \end{aligned}$$
              `
            },
            {
              label: R`<strong>3.2.3)</strong> &nbsp; $A'B(D' + C'D) + B(A + A'CD)$ &nbsp; (ลดให้เหลือ <strong>$1$ ลิเทอรัล</strong>)`,
              lines: 3,
              solution: R`
                $$\begin{aligned}
                A'B(D' + C'D) + B(A + A'CD) &= A'B(D' + C') + B(A + CD) \\
                &= B\big[A'D' + A'C' + A + CD\big] \\
                &= B\big[(A + D') + C'(A' + \dots)\big] = B\big[A + D' + C' + CD\big] \\
                &= B\big[A + D' + C' + D\big] = B\big[A + (D' + D) + C'\big] = B \cdot 1 = \mathbf{B} \quad (1\text{ ลิเทอรัล})
                \end{aligned}$$
              `
            },
            {
              label: R`<strong>3.2.4)</strong> &nbsp; $(A' + C)(A' + C')(A + B + C'D)$ &nbsp; (ลดให้เหลือ <strong>$4$ ลิเทอรัล</strong>)`,
              lines: 3,
              solution: R`
                $$\begin{aligned}
                (A' + C)(A' + C')(A + B + C'D) &= (A' + CC')(A + B + C'D) \\
                &= A'(A + B + C'D) = A'A + A'(B + C'D) = \mathbf{A'(B + C'D)} \quad (4\text{ ลิเทอรัล})
                \end{aligned}$$
              `
            }
          ]
        },
        {
          id: "ex3-q33",
          num: "3.3",
          badge: "แบบฝึกหัดท้ายบท 3.3",
          prompt: R`จงหาคอมพลีเมนต์ของฟังก์ชัน $F = x + yz$ พร้อมแสดงการพิสูจน์ว่า $F \cdot F' = 0$ และ $F + F' = 1$`,
          lines: 4,
          solution: R`
            <p><strong>หาคอมพลีเมนต์ $F'$:</strong>
            $$F' = (x + yz)' = x'(yz)' = x'(y' + z') = \mathbf{x'y' + x'z'}$$</p>
            <p><strong>พิสูจน์:</strong>
            <br/>1) $F \cdot F' = (x + yz) \cdot x'(y' + z') = x x'(y'+z') + x'yz(y'+z') = 0 + x'yzy' + x'yzz' = \mathbf{0}$
            <br/>2) $F + F' = x + yz + x'(y'+z') = (x + x')(x + y' + z') + yz = x + y' + z' + yz = x + y' + (z' + y)(z' + z) = x + (y' + y) + z' = \mathbf{1}$
            <br/><em>(หมายเหตุ: แก้ไขจุดพิมพ์คลาดเคลื่อนในสไลด์ p.92 ที่พิมพ์ $F + F' = 0$ ให้ถูกต้องเป็น $F + F' = 1$)</em></p>
          `
        },
        {
          id: "ex3-q34",
          num: "3.4",
          badge: "แบบฝึกหัดท้ายบท 3.4",
          prompt: R`จงเขียนตารางค่าความจริง (Truth Table) ของฟังก์ชัน $F(x,y,z) = xy + xy' + y'z$`,
          lines: 4,
          solution: R`
            <p>สังเกตว่า $xy + xy' = x(y + y') = x$ ดังนั้น $F = x + y'z$</p>
            <table class="data-table compact center-cols" style="max-width:280px;">
              <thead><tr><th>แถว</th><th>$x$</th><th>$y$</th><th>$z$</th><th>$xy+xy'$</th><th>$y'z$</th><th>$F$</th></tr></thead>
              <tbody>
                <tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><strong>0</strong></td></tr>
                <tr><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td><strong>1</strong></td></tr>
                <tr><td>2</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td><strong>0</strong></td></tr>
                <tr><td>3</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td><strong>0</strong></td></tr>
                <tr><td>4</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td><td><strong>1</strong></td></tr>
                <tr><td>5</td><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td><td><strong>1</strong></td></tr>
                <tr><td>6</td><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td><td><strong>1</strong></td></tr>
                <tr><td>7</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td><strong>1</strong></td></tr>
              </tbody>
            </table>
          `
        },
        {
          id: "ex3-q35",
          num: "3.5",
          badge: "แบบฝึกหัดท้ายบท 3.5",
          type: "sub-calc",
          prompt: R`จงหาคอมพลีเมนต์ $F'$ ในรูปของ <strong>Sum of Minterms (SOM)</strong>:`,
          subItems: [
            {
              label: R`<strong>3.5.1)</strong> &nbsp; $F(A,B,C,D) = \sum(0, 2, 6, 11, 13, 14)$`,
              lines: 2,
              solution: R`
                <p>สำหรับ $4$ ตัวแปร มีดัชนีทั้งหมด $0 \dots 15$ นำดัชนีที่ไม่อยู่ใน $F$ มาทั้งหมด:
                $$F'(A,B,C,D) = \mathbf{\sum(1, 3, 4, 5, 7, 8, 9, 10, 12, 15)}$$
                <em>(หมายเหตุ: แก้ไขเฉลยสไลด์ p.103 ที่เผลอตกเลข $4$ และเกินเลข $6$ ให้ถูกต้องแล้ว)</em></p>
              `
            },
            {
              label: R`<strong>3.5.2)</strong> &nbsp; $F(x,y,z) = \prod(0, 3, 6, 7)$`,
              lines: 2,
              solution: R`
                <p>เนื่องจาก $F = \Pi(0, 3, 6, 7) = \Sigma(1, 2, 4, 5)$ ดังนั้นคอมพลีเมนต์คือแถวที่ $F=0$ ทั้งหมด:
                $$F'(x,y,z) = \mathbf{\sum(0, 3, 6, 7)}$$</p>
              `
            }
          ]
        },
        {
          id: "ex3-q36",
          num: "3.6",
          badge: "แบบฝึกหัดท้ายบท 3.6",
          prompt: R`กำหนดตารางค่าความจริงของ $T_1$ และ $T_2$ ที่ขึ้นกับอินพุต $A, B, C$ โดย $T_1 = \Sigma(0, 1, 2)$ และ $T_2 = \Sigma(3, 4, 5, 6, 7)$ จงลดรูปนิพจน์บูลีนของ $T_1$ และ $T_2$`,
          lines: 4,
          solution: R`
            <ul class="sol-steps">
              <li><strong>$T_1$:</strong> $T_1 = m_0 + m_1 + m_2 = A'B'C' + A'B'C + A'BC' = A'(B' + BC') = \mathbf{A'(B' + C')}$</li>
              <li><strong>$T_2$:</strong> $T_2 = m_3 + m_4 + m_5 + m_6 + m_7 = A'BC + A(B'C' + B'C + BC' + BC) = A'BC + A = \mathbf{A + BC}$</li>
              <li><em>สังเกต:</em> $T_2 = T_1' = (A'(B'+C'))' = A + BC$ (เป็นคอมพลีเมนต์ซึ่งกันและกันพอดี!)</li>
            </ul>
          `
        },
        {
          id: "ex3-q37",
          num: "3.7",
          badge: "แบบฝึกหัดท้ายบท 3.7",
          prompt: R`จงวาดวงจรลอจิกไดอะแกรมตรงตามนิพจน์ต่อไปนี้ <strong>โดยไม่ต้องลดรูปสมการ</strong>:<br/>
          <strong>3.7.1)</strong> $BC' + AB + ACD$ &emsp;
          <strong>3.7.2)</strong> $(A + B)(C + D)(A' + B + D)$ &emsp;
          <strong>3.7.3)</strong> $(AB + A'B')(CD' + C'D)$`,
          lines: 4,
          solution: R`
            <div class="svg-figure"><div class="svg-inline" data-svg="ex37_circuits"></div></div>
            <p><strong>หลักการวาดแบบ 2–3 ระดับ:</strong> ข้อ 3.7.1 ใช้เกต AND $3$ ตัวเข้า OR (SOP); ข้อ 3.7.2 ใช้เกต OR $3$ ตัวเข้า AND (POS); ข้อ 3.7.3 ใช้กลุ่ม AND-OR สองชุดป้อนเข้า AND ตัวสุดท้าย</p>
          `
        },
        {
          id: "ex3-q38",
          num: "3.8",
          badge: "แบบฝึกหัดท้ายบท 3.8",
          prompt: R`จงอธิบายหลักการทำงานของวงจร <strong>Bistable Latch</strong> ด้านล่าง (ใช้ NAND Gate เบอร์ 4011B จำนวน $2$ ตัว ตัวต้านทาน Pull-up $100\text{ k}\Omega$ สวิตช์ SW1/SW2 ต่อลง $0\text{ V}$ และ LED D1/D2 พร้อมตัวต้านทาน $680\,\Omega$):`,
          svgKeys: ["ex38_latch"],
          lines: 5,
          solution: R`
            <p>วงจรนี้คือ <strong>Active-LOW SR Bistable Latch</strong> (สภาวะคงตัวได้ 2 สถานะ) ทำงานด้วยลอจิก NAND แบบป้อนกลับไขว้ (Cross-coupled):</p>
            <table class="data-table compact">
              <thead><tr><th>SW1 ($\overline{S}$)</th><th>SW2 ($\overline{R}$)</th><th>การทำงาน</th><th>LED D1 ($Q$)</th><th>LED D2 ($Q'$)</th></tr></thead>
              <tbody>
                <tr><td>ไม่กด ($1$)</td><td>ไม่กด ($1$)</td><td><strong>Hold / Memory</strong> (จำค่าสถานะเดิมค้างไว้ตลอดไป)</td><td>คงเดิม</td><td>ตรงข้าม $Q$</td></tr>
                <tr><td><strong>กด ($0$)</strong></td><td>ไม่กด ($1$)</td><td><strong>Set ($Q = 1$)</strong> (เอาต์พุตบนเป็น HIGH)</td><td><strong>สว่าง ($1$)</strong></td><td>ดับ ($0$)</td></tr>
                <tr><td>ไม่กด ($1$)</td><td><strong>กด ($0$)</strong></td><td><strong>Reset ($Q = 0$)</strong> (เอาต์พุตล่าง $Q'=1$)</td><td>ดับ ($0$)</td><td><strong>สว่าง ($1$)</strong></td></tr>
                <tr><td>กด ($0$)</td><td>กด ($0$)</td><td><strong>Forbidden State</strong> (ทั้ง $Q$ และ $Q'$ เป็น $1$ พร้อมกัน)</td><td>สว่าง ($1$)</td><td>สว่าง ($1$)</td></tr>
              </tbody>
            </table>
            <p><em>หน้าที่อุปกรณ์:</em> ตัวต้านทาน $100\text{ k}\Omega$ ทำหน้าที่เป็น <strong>Pull-up</strong> ดึงอินพุตให้เป็น $+5\text{V}$ ($1$) เมื่อปล่อยสวิตช์ ส่วนตัวต้านทาน $680\,\Omega$ ทำหน้าที่ <strong>จำกัดกระแส</strong> ไม่ให้ LED D1/D2 เสียหาย</p>
          `
        }
      ]
    }
  };
})();

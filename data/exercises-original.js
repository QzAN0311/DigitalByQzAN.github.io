(() => {
  window.DIGITAL_CHAPTER = window.DIGITAL_CHAPTER || { topics: [], sets: {} };
  const R = String.raw;

  // Register End-of-Chapter Exercises section (ex3) in topics list so it works seamlessly as its own window
  window.DIGITAL_CHAPTER.topics.push({
    id: "ex3",
    code: "แบบฝึกหัด",
    shortTitle: "แบบฝึกหัดท้ายบทที่ 3 (3.1–3.8)",
    title: "แบบฝึกหัดท้ายบทที่ 3: พีชคณิตบูลีนและลอจิกเกท (ข้อ 3.1 – 3.8)",
    subtitle: "รวบรวมโจทย์ต้นฉบับจากตำราบทที่ 3 และเฉลยวิธีทำละเอียดจากสไลด์สอนครั้งที่ 3 (ไม่มีโจทย์แต่งเพิ่ม)",
    isExerciseSection: true,
    subtopics: [],
    notesHtml: R`
      <div class="note-block">
        <div class="note-tip"><strong>แหล่งที่มา 100% จากเอกสารประกอบการสอน:</strong> โจทย์แบบฝึกหัดทั้งหมดในชุดนี้นำมาจากตำรา <em>บทที่ 3 พีชคณิตบูลีนและลอจิกเกท</em> และ <em>สไลด์สอนครั้งที่ 3</em> โดยตรงทุกข้อ พร้อมเตรียมพื้นที่ว่างไร้เส้นบรรทัดสำหรับทดและแสดงวิธีทำเผื่อ $2$ เท่า และตรวจสอบความถูกต้องของดัชนี Minterm/Maxterm จากเฉลยในสไลด์เรียบร้อยแล้ว</div>
      </div>
    `,
    examples: []
  });

  // Set 1 (Only Set): โจทย์ต้นฉบับ 100% จาก PDF & สไลด์สอนครั้งที่ 3
  window.DIGITAL_CHAPTER.sets.original = {
    id: "original",
    label: "ต้นฉบับ PDF & สไลด์ 100%",
    hint: "โจทย์จากสไลด์สอนครั้งที่ 3 (p.93–98) และแบบฝึกหัดท้ายบทที่ 3 (ข้อ 3.1–3.8)",
    sections: {
      t35: [
        {
          id: "slide-ex-31",
          num: "สไลด์ 3.1",
          badge: "Exercises 3.1 (สไลด์ p.93–96)",
          qjTitle: "Exercises 3.1: แปลงวงจร XOR (5 NAND) เป็น NOR ล้วน",
          keywords: "exercises 3.1 XOR NAND NOR 6 gate slide 93 96",
          prompt: R`กำหนดวงจรลอจิก XOR ที่สร้างด้วย <strong>NAND Gate $5$ ตัว</strong> ($Y = A'B + AB'$) จากสไลด์หน้า 93 จงออกแบบวงจรนี้ใหม่โดยใช้ <strong>NOR Gate ล้วน</strong> พร้อมแสดงขั้นตอนการแปลงสมการและวาดวงจรผลลัพธ์`,
          svgKeys: ["slide_xor_5nand"],
          workSpaceMm: 170,
          solution: R`
            <p><strong>ขั้นตอนการแปลงสมการ (ใช้ NOR Gate ล้วน $6$ ตัว):</strong></p>
            $$\begin{aligned}
            Y &= A'B + AB' = (A + B')' + (A' + B)' && (\text{DeMorgan: } X'Y=(X+Y')')\\
            &= \overline{\overline{(A + B')' + (A' + B)'}} && (\text{Double Complement})
            \end{aligned}$$
            <p>ใช้ NOR ทำ Inverter $2$ ตัว ($A', B'$) + NOR สร้าง $(A+B')'$ และ $(A'+B)'$ ($2$ ตัว) + NOR สองตัวทำ OR รวม = <strong>$6$ ตัว</strong></p>
            <div class="svg-figure"><div class="svg-inline" data-svg="slide_xor_6nor"></div></div>
          `
        },
        {
          id: "slide-ex-32",
          num: "สไลด์ 3.2",
          badge: "โจทย์ออกแบบวงจร (สไลด์ p.97–98)",
          type: "sub-calc",
          qjTitle: "เปรียบเทียบออกแบบวงจร NAND ล้วน vs NOR ล้วน (ตารางสไลด์ p.97)",
          keywords: "NAND vs NOR truth table slide 97 98 x'z+xy 4 7 gate",
          prompt: R`กำหนดฟังก์ชัน $F(x,y,z)$ จากตารางค่าความจริงในสไลด์หน้า 97 จงดำเนินการออกแบบวงจรด้วยเกตสากลต่อไปนี้:
            <table class="data-table compact center-cols" style="max-width:240px;margin-top:8px;">
              <thead><tr><th>$x$</th><th>$y$</th><th>$z$</th><th>$F$</th></tr></thead>
              <tbody>
                <tr><td>0</td><td>0</td><td>0</td><td>0</td></tr>
                <tr><td>0</td><td>0</td><td>1</td><td><strong>1</strong></td></tr>
                <tr><td>0</td><td>1</td><td>0</td><td>0</td></tr>
                <tr><td>0</td><td>1</td><td>1</td><td><strong>1</strong></td></tr>
                <tr><td>1</td><td>0</td><td>0</td><td>0</td></tr>
                <tr><td>1</td><td>0</td><td>1</td><td>0</td></tr>
                <tr><td>1</td><td>1</td><td>0</td><td><strong>1</strong></td></tr>
                <tr><td>1</td><td>1</td><td>1</td><td><strong>1</strong></td></tr>
              </tbody>
            </table>`,
          subItems: [
            {
              label: R`<strong>ก)</strong> ลดรูปฟังก์ชัน $F(x,y,z)$ เป็นรูป SOP แล้วออกแบบวงจรด้วย <strong>NAND Gate ล้วน</strong>`,
              workSpaceMm: 115,
              solution: R`
                <p>$$
                \begin{aligned}
                F &= x'y'z + x'yz + xyz' + xyz \\
                  &= x'z(y' + y) + xy(z' + z) \\
                  &= \mathbf{x'z + xy} = \overline{\overline{x'z} \cdot \overline{xy}}
                \end{aligned}
                $$
                ใช้ NAND $1$ ตัวทำ $x'$, $2$ ตัวสร้าง $(x'z)'$ และ $(xy)'$, และ $1$ ตัวรวมขาออก = <strong>NAND $4$ ตัว</strong></p>
                <div class="svg-figure"><div class="svg-inline" data-svg="slide_ex32_nand"></div></div>
              `
            },
            {
              label: R`<strong>ข)</strong> ออกแบบวงจรของ $F(x,y,z)$ ด้วย <strong>NOR Gate ล้วน</strong> แล้วเปรียบเทียบจำนวนเกตกับแบบ NAND ล้วน`,
              workSpaceMm: 125,
              solution: R`
                <p>ตามสไลด์หน้า 98 แปลงพจน์คูณจาก $F = x'z + xy$ ด้วย DeMorgan:
                $$F = (x + z')' + (x' + y')' = \overline{\overline{(x + z')' + (x' + y')'}}$$
                ใช้ NOR ทำ $x', y', z'$ ($3$ ตัว) + สร้าง $(x+z')'$ และ $(x'+y')'$ ($2$ ตัว) + NOR สองตัวสุดท้ายทำ OR รวม = <strong>NOR $7$ ตัว</strong></p>
                <div class="svg-figure"><div class="svg-inline" data-svg="slide_ex32_nor"></div></div>
                <p><strong>สรุปเปรียบเทียบ:</strong> แบบ NAND ล้วนใช้ <strong>$4$ เกต</strong> ประหยัดกว่าแบบ NOR ล้วน ($7$ เกต) <em>(หมายเหตุ: หากจัดรูปเป็น POS $F=(x+z)(x'+y)$ จะลดจำนวน NOR ได้เพิ่มเติม แต่สำหรับวิธีในสไลด์ p.98 ใช้ $7$ ตัว)</em></p>
              `
            }
          ]
        }
      ],
      ex3: [
        {
          id: "ex3-q31",
          num: "3.1",
          badge: "แบบฝึกหัดท้ายบท 3.1",
          type: "sub-calc",
          qjTitle: "3.1 ลดรูปนิพจน์บูลีนพื้นฐาน (4 ข้อย่อย)",
          keywords: "3.1 simplify literal xy+xy' (x+y)(x+y') xyz+x'y",
          prompt: R`จงลดรูปนิพจน์บูลีนต่อไปนี้ให้เหลือน้อยที่สุด (Simplify the following Boolean expressions to a minimum number of literals):`,
          subItems: [
            {
              label: R`<strong>3.1.1)</strong> &nbsp; $xy + xy'$`,
              workSpaceMm: 60,
              solution: R`$$xy + xy' = x(y + y') = x \cdot 1 = \mathbf{x}$$`
            },
            {
              label: R`<strong>3.1.2)</strong> &nbsp; $(x + y)(x + y')$`,
              workSpaceMm: 60,
              solution: R`$$(x + y)(x + y') = x + yy' = x + 0 = \mathbf{x}$$`
            },
            {
              label: R`<strong>3.1.3)</strong> &nbsp; $xyz + x'y$`,
              workSpaceMm: 70,
              solution: R`$$xyz + x'y = y(xz + x') = \mathbf{y(x' + z)} \quad (3\text{ ลิเทอรัล})$$ <p><em>(หรือกระจายในรูป SOP ได้ $x'y + yz$ จำนวน $4$ ลิเทอรัล)</em></p>`
            },
            {
              label: R`<strong>3.1.4)</strong> &nbsp; $(A + B)'(A' + B')'$`,
              workSpaceMm: 70,
              solution: R`$$(A + B)'(A' + B')' = (A'B')(AB) = (A'A)(B'B) = 0 \cdot 0 = \mathbf{0}$$`
            }
          ]
        },
        {
          id: "ex3-q32",
          num: "3.2",
          badge: "แบบฝึกหัดท้ายบท 3.2",
          type: "sub-calc",
          qjTitle: "3.2 ลดรูปให้ตรงตามจำนวน Literal เป้าหมาย (4 ข้อย่อย)",
          keywords: "3.2 literal minterm maxterm A'C'+ABC+AC'",
          prompt: R`จงลดรูปนิพจน์บูลีนต่อไปนี้ให้ได้จำนวนลิเทอรัล (Literals) ตามที่ระบุ:`,
          subItems: [
            {
              label: R`<strong>3.2.1)</strong> &nbsp; $A'C' + ABC + AC'$ &nbsp; (ลดให้เหลือ <strong>$3$ ลิเทอรัล</strong> พร้อมสร้างตารางค่าความจริง หา SOM และ POM)`,
              workSpaceMm: 190,
              solution: R`
                <p><strong>ลดรูปสมการ:</strong>
                $$\begin{aligned}
                A'C' + ABC + AC' &= C'(A' + A) + ABC \\
                &= C' + ABC = (C' + AB)(C' + C) \\
                &= \mathbf{C' + AB} \quad (3\text{ ลิเทอรัล})
                \end{aligned}$$</p>
                <p><strong>ตารางค่าความจริง &amp; Canonical Forms:</strong> ค่าฟังก์ชันเป็น $1$ เมื่อ $C=0$ (แถว $0,2,4,6$) หรือ $A=1,B=1$ (แถว $6,7$):
                <br/>• $\text{SOM: } F(A,B,C) = \mathbf{\sum(0, 2, 4, 6, 7)}$
                <br/>• $\text{POM: } F(A,B,C) = \mathbf{\prod(1, 3, 5)}$
                <br/><em>(หมายเหตุ: ในสไลด์ p.100 เขียนดัชนีเริ่มนับจาก 1 เป็น $m_1,m_3,m_5,m_7,m_8$ และ $M_2 M_4 M_6$ ซึ่งเมื่อนับแบบมาตรฐาน 0-based คือ $\Sigma(0,2,4,6,7)$ และ $\Pi(1,3,5)$)</em></p>
              `
            },
            {
              label: R`<strong>3.2.2)</strong> &nbsp; $(x'y' + z)' + z + xy + wz$ &nbsp; (ลดให้เหลือ <strong>$3$ ลิเทอรัล</strong>)`,
              workSpaceMm: 110,
              solution: R`
                $$\begin{aligned}
                (x'y' + z)' + z + xy + wz &= (x'y')'z' + z + xy + wz \\
                &= (x + y)z' + z(1 + w) + xy \\
                &= (x + y)z' + z + xy \\
                &= (x + y + z)(z' + z) + xy \\
                &= x + y + z + xy = \mathbf{x + y + z} \quad (3\text{ ลิเทอรัล})
                \end{aligned}$$
              `
            },
            {
              label: R`<strong>3.2.3)</strong> &nbsp; $A'B(D' + C'D) + B(A + A'CD)$ &nbsp; (ลดให้เหลือ <strong>$1$ ลิเทอรัล</strong>)`,
              workSpaceMm: 120,
              solution: R`
                $$\begin{aligned}
                A'B(D' + C'D) + B(A + A'CD) &= A'B(D' + C') + B(A + CD) \\
                &= B\big[A'D' + A'C' + A + CD\big] \\
                &= B\big[(A + D') + A'C' + CD\big] \\
                &= B\big[A + D' + C' + CD\big] \\
                &= B\big[A + D' + C' + D\big] \\
                &= B\big[A + (D' + D) + C'\big] \\
                &= B \cdot 1 = \mathbf{B} \quad (1\text{ ลิเทอรัล})
                \end{aligned}$$
              `
            },
            {
              label: R`<strong>3.2.4)</strong> &nbsp; $(A' + C)(A' + C')(A + B + C'D)$ &nbsp; (ลดให้เหลือ <strong>$4$ ลิเทอรัล</strong>)`,
              workSpaceMm: 100,
              solution: R`
                $$\begin{aligned}
                (A' + C)(A' + C')(A + B + C'D) &= (A' + CC')(A + B + C'D) \\
                &= A'(A + B + C'D) \\
                &= A'A + A'(B + C'D) \\
                &= \mathbf{A'(B + C'D)} \quad (4\text{ ลิเทอรัล})
                \end{aligned}$$
              `
            }
          ]
        },
        {
          id: "ex3-q33",
          num: "3.3",
          badge: "แบบฝึกหัดท้ายบท 3.3",
          qjTitle: "3.3 หา Complement และพิสูจน์ FF'=0, F+F'=1",
          keywords: "3.3 complement F+F'=1 FF'=0 x+yz",
          prompt: R`จงหาคอมพลีเมนต์ของฟังก์ชัน $F = x + yz$ พร้อมแสดงการพิสูจน์ว่า $F \cdot F' = 0$ และ $F + F' = 1$`,
          workSpaceMm: 160,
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
          qjTitle: "3.4 ตารางค่าความจริงของ F = xy + xy' + y'z",
          keywords: "3.4 truth table xy+xy'+y'z",
          prompt: R`จงเขียนตารางค่าความจริง (Truth Table) ของฟังก์ชัน $F(x,y,z) = xy + xy' + y'z$`,
          workSpaceMm: 160,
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
          qjTitle: "3.5 หา Complement ในรูป Sum of Minterms (2 ข้อย่อย)",
          keywords: "3.5 complement minterm maxterm SOM",
          prompt: R`จงหาคอมพลีเมนต์ $F'$ ในรูปของ <strong>Sum of Minterms (SOM)</strong>:`,
          subItems: [
            {
              label: R`<strong>3.5.1)</strong> &nbsp; $F(A,B,C,D) = \sum(0, 2, 6, 11, 13, 14)$`,
              workSpaceMm: 85,
              solution: R`
                <p>สำหรับ $4$ ตัวแปร มีดัชนีทั้งหมด $0 \dots 15$ นำดัชนีที่ไม่อยู่ใน $F$ มาทั้งหมด:
                $$F'(A,B,C,D) = \mathbf{\sum(1, 3, 4, 5, 7, 8, 9, 10, 12, 15)}$$
                <em>(หมายเหตุ: แก้ไขเฉลยสไลด์ p.103 ที่เผลอตกเลข $4$ และเกินเลข $6$ ให้ถูกต้องแล้ว)</em></p>
              `
            },
            {
              label: R`<strong>3.5.2)</strong> &nbsp; $F(x,y,z) = \prod(0, 3, 6, 7)$`,
              workSpaceMm: 85,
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
          qjTitle: "3.6 ลดรูป T1 และ T2 จากตารางค่าความจริง",
          keywords: "3.6 T1 T2 truth table A B C",
          prompt: R`จงลดรูปนิพจน์บูลีนของ $T_1$ และ $T_2$ จากตารางค่าความจริงต่อไปนี้:
            <table class="data-table compact center-cols" style="max-width:260px;margin-top:8px;">
              <thead><tr><th>$A$</th><th>$B$</th><th>$C$</th><th>$T_1$</th><th>$T_2$</th></tr></thead>
              <tbody>
                <tr><td>0</td><td>0</td><td>0</td><td><strong>1</strong></td><td>0</td></tr>
                <tr><td>0</td><td>0</td><td>1</td><td><strong>1</strong></td><td>0</td></tr>
                <tr><td>0</td><td>1</td><td>0</td><td><strong>1</strong></td><td>0</td></tr>
                <tr><td>0</td><td>1</td><td>1</td><td>0</td><td><strong>1</strong></td></tr>
                <tr><td>1</td><td>0</td><td>0</td><td>0</td><td><strong>1</strong></td></tr>
                <tr><td>1</td><td>0</td><td>1</td><td>0</td><td><strong>1</strong></td></tr>
                <tr><td>1</td><td>1</td><td>0</td><td>0</td><td><strong>1</strong></td></tr>
                <tr><td>1</td><td>1</td><td>1</td><td>0</td><td><strong>1</strong></td></tr>
              </tbody>
            </table>`,
          workSpaceMm: 155,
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
          type: "sub-calc",
          qjTitle: "3.7 วาดวงจรลอจิกโดยไม่ลดรูป (3 ข้อย่อย)",
          keywords: "3.7 logic diagram unsimplified BC'+AB+ACD",
          prompt: R`จงวาดวงจรลอจิกไดอะแกรมตรงตามนิพจน์ต่อไปนี้ <strong>โดยไม่ต้องลดรูปสมการ</strong>:`,
          subItems: [
            {
              label: R`<strong>3.7.1)</strong> &nbsp; $BC' + AB + ACD$`,
              workSpaceMm: 115,
              solution: R`
                <div class="svg-figure"><div class="svg-inline" data-svg="ex37_1"></div></div>
                <p><strong>หลักการ:</strong> วงจร SOP 2 ระดับ ใช้เกต AND 3 ตัว ($BC'$, $AB$, $ACD$) ป้อนเข้า OR Gate ตัวสุดท้าย (พร้อม NOT Gate สำหรับ $C'$)</p>
              `
            },
            {
              label: R`<strong>3.7.2)</strong> &nbsp; $(A + B)(C + D)(A' + B + D)$`,
              workSpaceMm: 115,
              solution: R`
                <div class="svg-figure"><div class="svg-inline" data-svg="ex37_2"></div></div>
                <p><strong>หลักการ:</strong> วงจร POS 2 ระดับ ใช้เกต OR 3 ตัว ($A+B$, $C+D$, $A'+B+D$) ป้อนเข้า AND Gate ตัวสุดท้าย (พร้อม NOT Gate สำหรับ $A'$)</p>
              `
            },
            {
              label: R`<strong>3.7.3)</strong> &nbsp; $(AB + A'B')(CD' + C'D)$`,
              workSpaceMm: 130,
              solution: R`
                <div class="svg-figure"><div class="svg-inline" data-svg="ex37_3"></div></div>
                <p><strong>หลักการ:</strong> วงจร 3 ระดับ ใช้ชุด AND-OR สองชุด ($AB + A'B'$ และ $CD' + C'D$) ป้อนเข้า AND Gate ตัวสุดท้าย</p>
              `
            }
          ]
        },
        {
          id: "ex3-q38",
          num: "3.8",
          badge: "แบบฝึกหัดท้ายบท 3.8",
          qjTitle: "3.8 วิเคราะห์วงจร Bistable SR Latch (9V, IC 4011B)",
          keywords: "3.8 bistable latch 4011B 9V active low LED",
          prompt: R`จงอธิบายหลักการทำงานของวงจร <strong>Bistable Latch</strong> ด้านล่าง (แหล่งจ่ายไฟ $9\text{ V}$, NAND Gate เบอร์ 4011B จำนวน $2$ ตัว คือ IC1/IC2, ตัวต้านทาน Pull-up R1/R2 $100\text{ k}\Omega$, สวิตช์ Set SW1 / Reset SW2 ต่อลง $0\text{ V}$ และ LED D1/D2 พร้อมตัวต้านทาน R3/R4 $680\,\Omega$):`,
          svgKeys: ["ex38_latch"],
          workSpaceMm: 160,
          solution: R`
            <p>วงจรนี้คือ <strong>Active-LOW SR Bistable Latch</strong> (สภาวะคงตัวได้ 2 สถานะ) ทำงานด้วยลอจิก NAND แบบป้อนกลับไขว้ (Cross-coupled):</p>
            <table class="data-table compact">
              <thead><tr><th>Set SW1 ($\overline{S}$)</th><th>Reset SW2 ($\overline{R}$)</th><th>การทำงาน</th><th>LED D1 ($Q$)</th><th>LED D2 ($Q'$)</th></tr></thead>
              <tbody>
                <tr><td>ไม่กด ($1$)</td><td>ไม่กด ($1$)</td><td><strong>Hold / Memory</strong> (จำค่าสถานะเดิมค้างไว้ตลอดไป)</td><td>คงเดิม</td><td>ตรงข้าม $Q$</td></tr>
                <tr><td><strong>กด ($0$)</strong></td><td>ไม่กด ($1$)</td><td><strong>Set ($Q = 1$)</strong> (เอาต์พุตบนเป็น HIGH)</td><td><strong>สว่าง ($1$)</strong></td><td>ดับ ($0$)</td></tr>
                <tr><td>ไม่กด ($1$)</td><td><strong>กด ($0$)</strong></td><td><strong>Reset ($Q = 0$)</strong> (เอาต์พุตล่าง $Q'=1$)</td><td>ดับ ($0$)</td><td><strong>สว่าง ($1$)</strong></td></tr>
                <tr><td>กด ($0$)</td><td>กด ($0$)</td><td><strong>Forbidden State</strong> (ทั้ง $Q$ และ $Q'$ เป็น $1$ พร้อมกัน)</td><td>สว่าง ($1$)</td><td>สว่าง ($1$)</td></tr>
              </tbody>
            </table>
            <p><em>หน้าที่อุปกรณ์:</em> ตัวต้านทาน R1/R2 ($100\text{ k}\Omega$) ทำหน้าที่เป็น <strong>Pull-up</strong> ดึงอินพุตให้เป็น $9\text{ V}$ (ลอจิก $1$) เมื่อปล่อยสวิตช์ และเมื่อกดสวิตช์จะเป็น $0\text{ V}$ (ลอจิก $0$) ส่วนตัวต้านทาน R3/R4 ($680\,\Omega$) ทำหน้าที่ <strong>จำกัดกระแส</strong> ไม่ให้ LED D1/D2 เสียหาย</p>
          `
        }
      ]
    }
  };
})();

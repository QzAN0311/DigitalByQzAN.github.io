(() => {
  window.DIGITAL_CHAPTER_4 = window.DIGITAL_CHAPTER_4 || { topics: [], sets: {} };
  const R = String.raw;

  window.DIGITAL_CHAPTER_4.topics.push({
    id: "ex4",
    code: "แบบฝึกหัด",
    shortTitle: "แบบฝึกหัดท้ายบทที่ 4 (4.1–4.10)",
    title: "แบบฝึกหัดท้ายบทที่ 4: การลดทอนบูลีนฟังก์ชัน (ข้อ 4.1 – 4.10)",
    subtitle: "รวบรวมโจทย์ต้นฉบับจากตำราบทที่ 4 (ข้อ 4.1–4.8) และโจทย์เสริมพร้อมเฉลยจากสไลด์สอนครั้งที่ 4 (ไม่มีโจทย์แต่งเพิ่ม)",
    isExerciseSection: true,
    subtopics: [],
    notesHtml: R`
      <div class="note-block">
        <div class="note-tip"><strong>แหล่งที่มา 100% จากเอกสารประกอบการสอน:</strong> แบบฝึกหัดทุกข้อนำมาจากตำรา <em>บทที่ 4 การลดทอนบูลลีนฟังก์ชั่น</em> (หน้า 4-43 – 4-44) และ <em>สไลด์สอนครั้งที่ 4_Karnaugh Map</em> (หน้า 54–55, 74–89) โดยตรง พร้อมพื้นที่ว่างไร้เส้นบรรทัดสำหรับวาด K-Map และวงจรเผื่อ $2$ เท่า</div>
      </div>
    `,
    examples: []
  });

  window.DIGITAL_CHAPTER_4.sets.original = {
    id: "original",
    label: "ต้นฉบับ PDF & สไลด์ 100%",
    hint: "แบบฝึกหัดท้ายบทที่ 4 จากตำรา (4.1–4.8) และโจทย์เพิ่มจากสไลด์สอนครั้งที่ 4 (4.3 สไลด์, 4.9, 4.10)",
    sections: {
      ex4: [
        {
          id: "ch4-q41",
          num: "4.1",
          badge: "ตำราบทที่ 4 (p.4-43) / สไลด์ p.80",
          qjTitle: "ข้อ 4.1: ลดทอนบูลีนฟังก์ชันด้วย K-Map 3 ตัวแปร",
          keywords: "4.1 3 ตัวแปร x y z A B C",
          type: "sub-calc",
          prompt: R`จงลดทอนบูลีนฟังก์ชันต่อไปนี้ โดยใช้ผังของคาร์นอ $3$ ตัวแปร`,
          subItems: [
            {
              label: R`<strong>4.1.1</strong> &nbsp;$F(x,y,z) = \sum(0,2,6,7)$`,
              workSpaceMm: 120,
              solution: R`
                <p>ลงค่า $1$ ในช่อง $m_0, m_2, m_6, m_7$ วนรอบข้ามขอบ $(m_0,m_2)=x'z'$ และ $(m_6,m_7)=xy$</p>
                $$F(x,y,z) = x'z' + xy$$
                <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex41_1"></div></div>
              `
            },
            {
              label: R`<strong>4.1.2</strong> &nbsp;$F(A,B,C) = \sum(0,2,3,4,6)$`,
              workSpaceMm: 120,
              solution: R`
                <p>วนรอบ $4$ ช่องข้ามขอบซ้าย–ขวา ($m_0,m_2,m_4,m_6$) ได้ $C'$ และจับ $(m_2,m_3)$ ได้ $A'B$</p>
                $$F(A,B,C) = A'B + C'$$
                <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex41_2"></div></div>
              `
            }
          ]
        },
        {
          id: "ch4-q42",
          num: "4.2",
          badge: "ตำราบทที่ 4 (p.4-43) / สไลด์ p.81",
          qjTitle: "ข้อ 4.2: ลดทอนบูลีนฟังก์ชันด้วย K-Map 4 ตัวแปร",
          keywords: "4.2 4 ตัวแปร w x y z A B C D",
          type: "sub-calc",
          prompt: R`จงลดทอนบูลีนฟังก์ชันต่อไปนี้ โดยใช้ผังของคาร์นอ $4$ ตัวแปร`,
          subItems: [
            {
              label: R`<strong>4.2.1</strong> &nbsp;$F(w,x,y,z) = \sum(1,4,5,6,12,14,15)$`,
              workSpaceMm: 140,
              solution: R`
                <p>จับ $4$ ช่องข้ามขอบ $(m_4,m_6,m_{12},m_{14})=xz'$, คู่ $(m_1,m_5)=w'y'z$ และคู่ $(m_{14},m_{15})=wxy$</p>
                $$F(w,x,y,z) = xz' + w'y'z + wxy$$
                <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex42_1"></div></div>
              `
            },
            {
              label: R`<strong>4.2.2</strong> &nbsp;$F(A,B,C,D) = \sum(0,2,4,5,6,7,8,10,13,15)$`,
              workSpaceMm: 140,
              solution: R`
                <p>จับ $4$ ช่องกลาง $(m_5,m_7,m_{13},m_{15})=BD$, แถว $01$ ทั้งแถว $(m_4,m_5,m_6,m_7)=A'B$ และ $4$ มุม $(m_0,m_2,m_8,m_{10})=B'D'$</p>
                $$F(A,B,C,D) = BD + A'B + B'D'$$
                <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex42_2"></div></div>
              `
            }
          ]
        },
        {
          id: "ch4-q43",
          num: "4.3",
          badge: "ตำราบทที่ 4 (p.4-43)",
          qjTitle: "ข้อ 4.3: ลดทอนบูลีนฟังก์ชันด้วย K-Map 5 ตัวแปร",
          keywords: "4.3 5 ตัวแปร 32 ช่อง",
          type: "sub-calc",
          prompt: R`จงลดทอนบูลีนฟังก์ชันต่อไปนี้ โดยใช้ผังของคาร์นอ $5$ ตัวแปร`,
          subItems: [
            {
              label: R`<strong>4.3.1</strong> &nbsp;$F(A,B,C,D,E) = \sum(0,1,4,5,16,17,21,25,29)$`,
              workSpaceMm: 170,
              solution: R`
                <p>จับกลุ่มบนตาราง $A=0$ และ $A=1$ พร้อมการซ้อนทะลุแผ่น:</p>
                <ul class="sol-steps">
                  <li>ช่อง $0,1,4,5$ บนแผ่น $A=0 \implies A'B'D'$</li>
                  <li>ช่อง $0,1$ ($A=0$) ซ้อนกับ $16,17$ ($A=1$) $\implies B'C'D'$</li>
                  <li>ช่อง $17,21,25,29$ บนแผ่น $A=1 \implies AD'E$</li>
                </ul>
                $$F(A,B,C,D,E) = A'B'D' + B'C'D' + AD'E$$
                <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex43_1"></div></div>
              `
            },
            {
              label: R`<strong>4.3.2</strong> &nbsp;$F = A'B'CE' + A'B'C'D' + B'D'E' + B'CD' + CDE' + BDE'$`,
              workSpaceMm: 180,
              solution: R`
                <p>แปลงทุกเทอมเป็นมินเทอม $5$ ตัวแปรได้:</p>
                $$F(A,B,C,D,E) = \sum(0,1,4,5,6,10,14,16,20,21,22,26,30)$$
                <p>ลงตาราง 5 ตัวแปรและจับกลุ่มขนาดใหญ่ที่สุด (แต่ละกลุ่มข้ามระหว่าง $A=0$ และ $A=1$ ได้ 4 ช่อง):</p>
                $$\begin{aligned}
                F &= A'B'D' + B'D'E' + B'CD' + BDE' + CDE' \\
                &\text{(หมายเหตุ: สามารถเลือกใช้ } B'CE' \text{ แทน } CDE' \text{ ได้เพราะครอบช่อง } 6, 22 \text{ เท่ากัน)}
                \end{aligned}$$
                <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex43_2"></div></div>
              `
            }
          ]
        },
        {
          id: "ch4-q43-slide",
          num: "4.3 (สไลด์)",
          badge: "โจทย์แทนในสไลด์ p.54 & p.82",
          qjTitle: "ข้อ 4.3 (สไลด์): ออกแบบวงจรให้คะแนนมวย (กรรมการ 3 ใน 4 คน)",
          keywords: "4.3 สไลด์ ชกมวย กรรมการ 3 ใน 4 กดพร้อมกัน",
          prompt: R`ในการแข่งขันชกมวย จะมีกรรมการ $4$ คนในการตัดสินการให้คะแนนโดยการกดปุ่ม โดยที่การตัดสินให้คะแนนต้องมีกรรมการอย่างน้อย $3$ คนกดปุ่มให้คะแนนพร้อมกัน จงออกแบบวงจรที่ใช้ในการพิจารณาให้คะแนนดังกล่าว (สร้างตารางความจริง, ลดทอนด้วย K-Map และวาดวงจร)`,
          workSpaceMm: 180,
          solution: R`
            <p>กำหนดให้กรรมการ $4$ คนคืออินพุต $a, b, c, d$ ($1=$ กดปุ่ม) และเอาต์พุตให้คะแนนคือ $F$ ($1=$ มีตั้งแต่ $3$ คนขึ้นไป)</p>
            <p><strong>มินเทอมที่ให้ค่า $1$:</strong> $\binom{4}{3} + \binom{4}{4} = 5$ กรณี ได้แก่ $0111(7), 1011(11), 1101(13), 1110(14), 1111(15)$</p>
            $$F(a,b,c,d) = \sum(7,11,13,14,15) = abd + bcd + acd + abc$$
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex43_slide_kmap"></div></div>
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex43_slide_circ"></div></div>
          `
        },
        {
          id: "ch4-q44",
          num: "4.4",
          badge: "ตำราบทที่ 4 (p.4-43) / สไลด์ p.83",
          qjTitle: "ข้อ 4.4: ลดทอนฟังก์ชันโดยใช้ Don't-Care (X)",
          keywords: "4.4 don't care X ตารางความจริง SOP",
          type: "sub-calc",
          prompt: R`จงลดทอนบูลีนฟังก์ชันที่กำหนดมาให้ต่อไปนี้ โดยให้ใช้สภาวะที่ไม่สนใจ ($X$) ช่วยลดทอนได้ แล้วเขียนฟังก์ชันให้อยู่ในรูปผลบวกของมินเทอม (SOP)`,
          subItems: [
            {
              label: R`<strong>4.4.1</strong> &nbsp;$F(A,B,C,D) = \sum(1,3,5,7,9,15) + X(4,6,12,13)$`,
              workSpaceMm: 140,
              solution: R`
                <p>นำ $X$ ($m_{13}$ ฯลฯ) มารวมกับ $1$ เพื่อจับกลุ่ม $4$ ช่องได้ $3$ กลุ่ม $(1,3,5,7)=A'D$, $(5,7,13,15)=BD$, $(1,5,9,13)=C'D$</p>
                $$F(A,B,C,D) = A'D + BD + C'D$$
                <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex44_1"></div></div>
              `
            },
            {
              label: R`
                <strong>4.4.2</strong> &nbsp;กำหนดตารางความจริงมาให้ดังนี้:
                <table class="data-table compact center-cols" style="max-width:440px;margin-top:8px;">
                  <thead><tr><th>$ABCD$</th><th>เอาต์พุต</th><th>&nbsp;</th><th>$ABCD$</th><th>เอาต์พุต</th><th>&nbsp;</th><th>$ABCD$</th><th>เอาต์พุต</th></tr></thead>
                  <tbody>
                    <tr><td>0000</td><td>0</td><td></td><td>0110</td><td>1</td><td></td><td>1100</td><td>X</td></tr>
                    <tr><td>0001</td><td>0</td><td></td><td>0111</td><td>1</td><td></td><td>1101</td><td>X</td></tr>
                    <tr><td>0010</td><td>0</td><td></td><td>1000</td><td>1</td><td></td><td>1110</td><td>X</td></tr>
                    <tr><td>0011</td><td>0</td><td></td><td>1001</td><td>1</td><td></td><td>1111</td><td>X</td></tr>
                    <tr><td>0100</td><td>0</td><td></td><td>1010</td><td>X</td><td></td><td>&nbsp;</td><td>&nbsp;</td></tr>
                    <tr><td>0101</td><td>1</td><td></td><td>1011</td><td>X</td><td></td><td>&nbsp;</td><td>&nbsp;</td></tr>
                  </tbody>
                </table>
              `,
              workSpaceMm: 150,
              solution: R`
                <p>จากตารางความจริงได้ $F(A,B,C,D) = \sum(5,6,7,8,9) + X(10,11,12,13,14,15)$ จับกลุ่ม $8$ ช่อง 1 กลุ่ม ($A$) และ $4$ ช่อง 2 กลุ่ม ($BD, BC$)</p>
                $$F(A,B,C,D) = A + BD + BC$$
                <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex44_2"></div></div>
              `
            }
          ]
        },
        {
          id: "ch4-q45",
          num: "4.5",
          badge: "ตำราบทที่ 4 (p.4-44) / สไลด์ p.84",
          qjTitle: "ข้อ 4.5: ลดทอนนิพจน์และสร้างวงจร 2 ระดับด้วยเกต NAND",
          keywords: "4.5 NAND 2 ระดับ ลดทอน",
          prompt: R`จงลดทอนนิพจน์ต่อไปนี้และสร้างเป็นวงจร $2$ ระดับโดยใช้เกตแบบแนนด์ (NAND)<br/>$$F = AB' + ABD + ABD' + A'C'D' + A'BC'$$`,
          workSpaceMm: 170,
          solution: R`
            <p><strong>1) ลดทอนด้วยพีชคณิต หรือ K-Map:</strong></p>
            $$\begin{aligned}
            F &= AB' + AB(D + D') + A'C'D' + A'BC'\\
            &= AB' + AB + A'C'D' + A'BC' = A(B'+B) + A'C'D' + A'BC'\\
            &= A + A'(C'D' + BC') = A + C'D' + BC' \quad \text{(หรือลง K-Map: } \sum(0,4,5,8..15)\text{)}
            \end{aligned}$$
            <p><strong>2) แปลงเป็นวงจร NAND 2 ระดับ:</strong></p>
            $$F = (A + BC' + C'D')'' = ((A')(BC')'(C'D')')'$$
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex45_sol"></div></div>
          `
        },
        {
          id: "ch4-q46",
          num: "4.6",
          badge: "ตำราบทที่ 4 (p.4-44) / สไลด์ p.85",
          qjTitle: "ข้อ 4.6: สร้างวงจรแทนบูลีนฟังก์ชัน E และ F",
          keywords: "4.6 สร้างวงจร E F NAND AND-OR",
          type: "sub-calc",
          prompt: R`จงสร้างวงจรที่ใช้แทนบูลีนฟังก์ชันต่อไปนี้`,
          subItems: [
            {
              label: R`<strong>4.6.1</strong> &nbsp;$E = A'BC + AB'C$`,
              workSpaceMm: 130,
              solution: R`
                <p>สร้างเป็นวงจร 2 ระดับ AND-OR หรือแปลงเป็น NAND ล้วน: $E = ((A'BC)'(AB'C)')'$ (หรือจัดรูปเป็น $E = C(A \oplus B)$ ใช้ $1$ XOR + $1$ AND)</p>
                <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex46_1"></div></div>
              `
            },
            {
              label: R`<strong>4.6.2</strong> &nbsp;$F = ABC' + (A' + B')C$`,
              workSpaceMm: 130,
              solution: R`
                <p>กระจายให้อยู่ในรูป SOP ตามแนวเฉลยสไลด์ p.85: $F = ABC' + A'C + B'C = ((ABC')'(A'C)'(B'C)')'$ (สังเกตด้วยว่า $(A'+B')=(AB)'$ จึงสมมูลกับ $(AB)\oplus C$)</p>
                <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex46_2"></div></div>
              `
            }
          ]
        },
        {
          id: "ch4-q47",
          num: "4.7",
          badge: "ตำราบทที่ 4 (p.4-44) / สไลด์ p.86",
          qjTitle: "ข้อ 4.7: เขียนลอจิกไดอะแกรมด้วยเกต NAND 2 อินพุตเท่านั้น",
          keywords: "4.7 NAND 2 อินพุต 8 ตัว AB+A'B' CD'+C'D",
          prompt: R`จงเขียนลอจิกไดอะแกรมเพื่อแทนบูลีนฟังก์ชันต่อไปนี้ โดยใช้เกตแบบแนนด์ (NAND) ที่มี $2$ อินพุตเท่านั้น<br/>$$F = (AB + A'B')(CD' + C'D)$$`,
          workSpaceMm: 180,
          solution: R`
            <p>แปลงทีละวงเล็บให้เป็น NAND 2 อินพุต แล้วเชื่อมผลคูณด้วย AND (ใช้ NAND 2 ตัวต่ออนุกรม):</p>
            $$\begin{aligned}
            F &= ((AB)'(A'B')')' \cdot ((CD')'(C'D)')'\\
            &= \Big(\big[((AB)'(A'B')')' \cdot ((CD')'(C'D)')'\big]'\Big)'
            \end{aligned}$$
            <p>รวมใช้เกต <strong>2-input NAND จำนวน $8$ ตัว</strong> (หากไม่นับอินเวอร์เตอร์สร้าง $A',B',C',D'$)</p>
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex47_sol"></div></div>
          `
        },
        {
          id: "ch4-q48",
          num: "4.8",
          badge: "ตำราบทที่ 4 (p.4-44) / สไลด์ p.87",
          qjTitle: "ข้อ 4.8: ออกแบบวงจร NAND และ NOR จากไดอะแกรมเวลา",
          keywords: "4.8 timing diagram ไดอะแกรมเวลา NAND NOR A B C Y",
          type: "sub-calc",
          svgKeys: ["ch4_ex48_timing"],
          prompt: R`ให้ออกแบบวงจรลอจิกที่มีการทำงานตามไดอะแกรมเวลาที่กำหนดมาให้ ดังนี้`,
          subItems: [
            {
              label: R`<strong>4.8.1</strong> &nbsp;โดยใช้เกตแบบแนนด์ (NAND) อย่างเดียว`,
              workSpaceMm: 150,
              solution: R`
                <p>อ่านค่าจาก Timing Diagram ทุกช่วงเวลาจะได้ตารางความจริง: $Y(A,B,C) = \sum(0,4,5,6,7) = \prod(1,2,3)$</p>
                <p>ลดทอนในรูป SOP ได้ $Y = A + B'C' \implies$ แปลงเป็น <strong>NAND ล้วน:</strong></p>
                $$Y = (A + B'C')'' = (A' \cdot (B'C')')'$$
                <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex48_sol"></div></div>
              `
            },
            {
              label: R`<strong>4.8.2</strong> &nbsp;โดยใช้เกตแบบนอร์ (NOR) อย่างเดียว`,
              workSpaceMm: 150,
              solution: R`
                <p>จาก K-Map ข้างต้น วนรอบ $0$ ในรูป POS ($\prod(1,2,3)$) ได้ $Y = (A+B')(A+C') \implies$ แปลงเป็น <strong>NOR ล้วน:</strong></p>
                $$Y = ((A+B')' + (A+C')')'$$
                <p>(ดูวงจร 4.8.2 ในภาพประกอบด้านบน)</p>
              `
            }
          ]
        },
        {
          id: "ch4-q49",
          num: "4.9 (สไลด์)",
          badge: "โจทย์เพิ่มจากสไลด์ p.55 & p.88",
          qjTitle: "ข้อ 4.9 (สไลด์): สร้างวงจรด้วย NOR Gate ล้วนสำหรับสมการ D",
          keywords: "4.9 สไลด์ NOR gate D AB'C A'BC' AB",
          prompt: R`<strong>Using NOR gates only</strong> implement the following Boolean function:<br/>$$D = A\overline{B}C + \overline{A}B\overline{C} + AB$$`,
          workSpaceMm: 170,
          solution: R`
            <p>หามินเทอมของ $D$: $A\overline{B}C = m_5$, $\overline{A}B\overline{C} = m_2$, $AB = m_6 + m_7 \implies D(A,B,C) = \sum(2,5,6,7) = \prod(0,1,3,4)$</p>
            <p>วนรอบ $0$ เพื่อหา POS แล้วแปลงเป็น NOR ล้วน ($3$ ตัว):</p>
            $$D = (A+C')(B+C) = ((A+C')' + (B+C)')'$$
            <p>(หมายเหตุจากสไลด์ p.88: หากถามเป็นรูป NAND จาก SOP จะได้ $D = AB'C + A'BC' + AB = AC + BC' + AB$)</p>
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex49_sol"></div></div>
          `
        },
        {
          id: "ch4-q410",
          num: "4.10 (สไลด์)",
          badge: "โจทย์เพิ่มจากสไลด์ p.55, 77 & 89",
          qjTitle: "ข้อ 4.10 (สไลด์): ออกแบบวงจรเกตน้อยที่สุด (SOP & POS พร้อม Don't-Care)",
          keywords: "4.10 สไลด์ Don't care SOP POS เกตน้อยที่สุด",
          prompt: R`จงออกแบบวงจรลอจิกที่ใช้เกตจำนวนน้อยที่สุดในการลดรูปสมการต่อไปนี้<br/>$$f(A,B,C,D) = \sum m(1,3,4,7,11) + d(5,12,13,14,15)$$`,
          workSpaceMm: 190,
          solution: R`
            <p><strong>1) รูปแบบ SOP (วนรอบ $1$ ร่วมกับ $d$):</strong> ได้ 3 เทอม 6 ลิเทอรัล (ใช้ AND 3 ตัว + OR 1 ตัว หรือ NAND 4 ตัว)</p>
            $$f = A'D + BC' + CD = ((A'D)'(BC')'(CD)')'$$
            <p><strong>2) รูปแบบ POS (วนรอบ $0$ คือ $\prod(0,2,6,8,9,10)$ ร่วมกับ $d$):</strong></p>
            <ul class="sol-steps">
              <li>$4$ มุม $(0,2,8,10)$ มี $B=0, D=0 \implies$ แมกซ์เทอม $(B+D)$</li>
              <li>กลุ่ม $8,9,12,13$ มี $A=1, C=0 \implies$ แมกซ์เทอม $(A'+C)$</li>
              <li>คอลัมน์ $10$ $(2,6,10,14)$ มี $C=1, D=0 \implies$ แมกซ์เทอม $(C'+D)$</li>
            </ul>
            $$f = (B+D)(A'+C)(C'+D) = ((B+D)' + (A'+C)' + (C'+D)')'$$
            <div class="note-warn"><strong>หมายเหตุแก้ไขจุดผิดพลาดในสไลด์ p.89:</strong> ในเฉลยลายมือสไลด์ p.89 เขียนพจน์ POS เป็น $(B'+D')(A+C')(C+D')$ ซึ่งกลับขั้วตัวแปรของแมกซ์เทอมผิดด้าน ทำให้ไม่ตรงกับค่า $0$ ในช่อง $0,2,6,8,9,10$ — คำตอบ POS ที่ถูกต้องทางคณิตศาสตร์คือ <strong>$f = (B+D)(A'+C)(C'+D)$</strong></div>
            <div class="svg-figure"><div class="svg-inline" data-svg="ch4_ex410_sol"></div></div>
          `
        }
      ]
    }
  };
})();

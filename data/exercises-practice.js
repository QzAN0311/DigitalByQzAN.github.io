(() => {
  window.DIGITAL_CHAPTER = window.DIGITAL_CHAPTER || { topics: [], sets: {} };
  const R = String.raw;

  // Set 2: ชุดฝึกฝนเพิ่มเติมและแนวข้อสอบ (Practice & Exam Prep)
  window.DIGITAL_CHAPTER.sets.practice = {
    id: "practice",
    label: "ชุดฝึกฝนเพิ่มเติม & แนวข้อสอบ",
    hint: "โจทย์ฝึกซ้อมเพิ่มความชำนาญครบทุกหัวข้อ 3.1–3.6 และแนวข้อสอบประยุกต์ท้ายบท พร้อมเฉลยละเอียด",
    sections: {
      t31: [
        {
          id: "prac-t31-1",
          num: "P3.1",
          badge: "วิเคราะห์ Timing",
          prompt: R`ป้อนสัญญาณ $A = \text{0110 1001}_2$ และ $B = \text{1100 1010}_2$ (อ่านจากซ้ายไปขวาตามช่วงเวลา $t_0 \dots t_7$) เข้าสู่ <strong>OR Gate</strong> และ <strong>AND Gate</strong> จงหาบิตเอาต์พุต $X_{\text{OR}}$ และ $X_{\text{AND}}$`,
          lines: 3,
          solution: R`
            <ul class="sol-steps">
              <li>$X_{\text{OR}} = A + B = \mathbf{1110\,1011_2}$</li>
              <li>$X_{\text{AND}} = A \cdot B = \mathbf{0100\,1000_2}$</li>
            </ul>
          `
        },
        {
          id: "prac-t31-2",
          num: "P3.2",
          badge: "สัจพจน์ฮันทิงตัน",
          prompt: R`จงระบุชื่อสัจพจน์ของฮันทิงตันที่ใช้ในสมการต่อไปนี้: (ก) $x \cdot 1 = x$ &nbsp; (ข) $x + x' = 1$ &nbsp; (ค) $x + yz = (x+y)(x+z)$`,
          lines: 2,
          solution: R`
            <p>(ก) <strong>Identity (เอกลักษณ์)</strong>, (ข) <strong>Complement (ส่วนเติมเต็ม)</strong>, (ค) <strong>Distributive (การกระจาย)</strong></p>
          `
        }
      ],
      t32: [
        {
          id: "prac-t32-1",
          num: "P3.3",
          badge: "ลดรูปสมการ",
          prompt: R`จงลดรูปฟังก์ชัน $F = (A + B)(A + B')(A' + B)$ ให้เหลือน้อยที่สุด`,
          lines: 3,
          solution: R`
            $$(A + B)(A + B') = A + BB' = A \implies F = A(A' + B) = AA' + AB = \mathbf{AB}$$
          `
        },
        {
          id: "prac-t32-2",
          num: "P3.4",
          badge: "DeMorgan",
          prompt: R`จงหาคอมพลีเมนต์ $G'$ ของ $G = (AB' + C)(D + E')$ ในรูปผลบวก/ผลคูณที่ไม่มีบาร์ยาว`,
          lines: 3,
          solution: R`
            $$G' = \overline{(AB' + C)} + \overline{(D + E')} = \mathbf{(A' + B)C' + D'E}$$
          `
        }
      ],
      t33: [
        {
          id: "prac-t33-1",
          num: "P3.5",
          badge: "SOM & POM",
          prompt: R`กำหนด $F(x,y,z) = x'y + xz'$ จงเขียน $F$ ให้อยู่ในรูป <strong>Sum of Minterms ($\Sigma$)</strong> และ <strong>Product of Maxterms ($\Pi$)</strong>`,
          lines: 4,
          solution: R`
            <p>$x'y = x'y(z + z') = x'yz' + x'yz = m_2 + m_3$ และ $xz' = x(y + y')z' = xy'z' + xyz' = m_4 + m_6$
            <br/>$\therefore F = \mathbf{\sum(2, 3, 4, 6)} = \mathbf{\prod(0, 1, 5, 7)}$</p>
          `
        }
      ],
      t34: [
        {
          id: "prac-t34-1",
          num: "P3.6",
          badge: "IC 74xx",
          prompt: R`ถ้าต้องการสร้างวงจร $Y = (A + B)'(C + D)'$ บนบอร์ดทดลอง ควรเลือกใช้ไอซีตระกูล 74xx เบอร์ใดที่สามารถใช้ไอซีเพียงตัวเดียวต่อ $2$-input NOR ได้ทั้งสองส่วน และขาไฟเลี้ยง GND/$V_{CC}$ อยู่ที่ขาใด?`,
          lines: 2,
          solution: R`
            <p>ใช้ไอซี <strong>7402 (Quad 2-Input NOR Gate)</strong> หรือ 74LS02 เพียง $1$ ตัว โดยต่อ $\text{GND} = \text{Pin 7}$ และ $V_{CC} (+5\text{V}) = \text{Pin 14}$</p>
          `
        }
      ],
      t35: [
        {
          id: "prac-t35-1",
          num: "P3.7",
          badge: "Universal Gate",
          prompt: R`จงแสดงวิธีสร้างฟังก์ชัน $F = A + BC$ โดยใช้ <strong>NAND Gate ล้วน</strong> จะต้องใช้เกต NAND ทั้งหมดกี่ตัว?`,
          lines: 3,
          solution: R`
            <p>$$F = A + BC = \overline{\overline{A + BC}} = \overline{A' \cdot \overline{BC}}$$
            ใช้ NAND $1$ ตัวทำ $A'$ + NAND $1$ ตัวทำ $(BC)'$ + NAND $1$ ตัวรวมขาออก = <strong>$3$ ตัว</strong></p>
          `
        }
      ],
      t36: [
        {
          id: "prac-t36-1",
          num: "P3.8",
          badge: "XOR & Parity",
          prompt: R`เหตุใดการนำ <strong>2-Input NAND Gate</strong> มาต่อพ่วงแบบ $(A \uparrow B) \uparrow C$ จึง<u>ไม่เท่ากับ</u> 3-Input NAND $(ABC)'$? จงแสดงสมการเปรียบเทียบ`,
          lines: 3,
          solution: R`
            <p>$$(A \uparrow B) \uparrow C = \overline{(AB)' \cdot C} = \overline{(AB)'} + C' = \mathbf{AB + C'}$$ ซึ่งไม่เท่ากับ $(ABC)' = A' + B' + C'$ เพราะ NAND ไม่มีคุณสมบัติเปลี่ยนกลุ่ม (Non-Associative)</p>
          `
        }
      ],
      ex3: [
        {
          id: "prac-ex-1",
          num: "E1",
          badge: "แนวข้อสอบข้อเขียน",
          type: "mcq",
          prompt: R`นิพจน์ $F(A,B,C) = (A + B)(A' + C)(B + C)$ สามารถลดรูปตามทฤษฎีฉันทามติ (Consensus Theorem: $XY + X'Z + YZ = XY + X'Z$) ได้ตรงกับข้อใด?`,
          choices: [
            R`ก. $(A + B)(A' + C)$`,
            R`ข. $A + BC$`,
            R`ค. $(A + C)(B' + C)$`,
            R`ง. $AB + A'C$`
          ],
          lines: 2,
          solution: R`
            <p><strong>ตอบ ก.</strong> รูปทวิภาวะของ Consensus Theorem คือ $(X + Y)(X' + Z)(Y + Z) = (X + Y)(X' + Z)$ สามารถตัดเทอม $(B+C)$ ออกได้ทันที</p>
          `
        },
        {
          id: "prac-ex-2",
          num: "E2",
          badge: "แนวข้อสอบวิเคราะห์วงจร",
          prompt: R`วงจร <strong>4-Bit Controlled Inverter</strong> รับอินพุต $A_3A_2A_1A_0 = 1001_2$ หากต้องการเปลี่ยนค่าเอาต์พุตให้กลับเป็น $1111_2$ ก่อนเข้าวงจรบวก ต้องป้อนค่าควบคุม $X$ เป็นเท่าใด และหากตั้ง $X=1$ จะได้เอาต์พุต $Y$ เป็นค่าใด?`,
          lines: 3,
          solution: R`
            <p>เมื่อตั้ง $X = 1$: $Y_3Y_2Y_1Y_0 = \overline{1001}_2 = \mathbf{0110_2}$ (หากนำ $A + A' = 1001 + 0110$ มาบวกกันจะได้ $1111_2$)</p>
          `
        }
      ]
    }
  };
})();

"""Thai for the schedules and calculations. A text that is missing here stops the build of the Thai library."""
TH = dict(line.split(" ¦ ", 1) for line in """
Room Schedule ¦ ตารางห้อง
Room Data (Updated v4) ¦ ข้อมูลห้อง (ปรับปรุง v4)
Room ¦ ห้อง
Name ¦ ชื่อ
Net Dimensions (W×L×H) ¦ ขนาดภายใน (กว้าง×ยาว×สูง)
Floor Area ¦ พื้นที่พื้น
Volume ¦ ปริมาตร
Ceiling ¦ ฝ้า
Capacity ¦ จำนวนคน
Bathroom/Sauna 1 ¦ ห้องน้ำ/ซาวน่า 1
Bathroom/Sauna 2 ¦ ห้องน้ำ/ซาวน่า 2
Vestibule ¦ โถง
N/A ¦ ไม่มี
Total Suite ¦ รวมทั้งชุด
Metric ¦ รายการ
Value ¦ ค่า
Envelope dimensions ¦ ขนาดภายนอก
Gross floor area (with walls) ¦ พื้นที่รวมผนัง
Living area (net) ¦ พื้นที่ใช้สอยสุทธิ
Ground surface (no walls) ¦ พื้นที่พื้นไม่รวมผนัง
Doors ¦ ประตู
Windows ¦ หน้าต่าง
Combined capacity ¦ จำนวนคนรวม
10 max (8 comfortable) ¦ สูงสุด 10 คน (สบาย 8 คน)
Room R-01: Bathroom/Sauna 1 (7.85 m²) ¦ ห้อง R-01: ห้องน้ำ/ซาวน่า 1 (7.85 ตร.ม.)
Room R-02: Bathroom/Sauna 2 (4.05 m²) ¦ ห้อง R-02: ห้องน้ำ/ซาวน่า 2 (4.05 ตร.ม.)
Room R-03: Vestibule (3.46 m²) ¦ ห้อง R-03: โถง (3.46 ตร.ม.)
R-01: Bathroom/Sauna 1 (7.85 m²) ¦ R-01: ห้องน้ำ/ซาวน่า 1 (7.85 ตร.ม.)
R-02: Bathroom/Sauna 2 (4.05 m²) ¦ R-02: ห้องน้ำ/ซาวน่า 2 (4.05 ตร.ม.)
R-03: Vestibule (3.46 m²) ¦ R-03: โถง (3.46 ตร.ม.)
Dimensions ¦ ขนาด
**Main dimensions:** 2.62m × 3.00m ¦ **ขนาดหลัก:** 2.62 × 3.00 ม.
**Main dimensions:** 2.68m × 1.51m ¦ **ขนาดหลัก:** 2.68 × 1.51 ม.
**Main dimensions:** 2.68m × 1.29m ¦ **ขนาดหลัก:** 2.68 × 1.29 ม.
**Volume:** 23.6 m³ ¦ **ปริมาตร:** 23.6 ลบ.ม.
**Volume:** 12.1 m³ ¦ **ปริมาตร:** 12.1 ลบ.ม.
**Volume:** 10.4 m³ ¦ **ปริมาตร:** 10.4 ลบ.ม.
**Volume:** ~9.87 m³ ¦ **ปริมาตร:** ราว 9.87 ลบ.ม.
**Doors:** 1 ¦ **ประตู:** 1
**Doors:** 3 ¦ **ประตู:** 3
**Windows:** 0 ¦ **หน้าต่าง:** 0
**Windows:** 1 (5.89 m²) ¦ **หน้าต่าง:** 1 (5.89 ตร.ม.)
**Windows:** 1 (4.93 m²) ¦ **หน้าต่าง:** 1 (4.93 ตร.ม.)
Area Breakdown ¦ แยกพื้นที่
Surface ¦ พื้นผิว
Area ¦ พื้นที่
Floor ¦ พื้น
Walls (with openings) ¦ ผนัง (รวมช่องเปิด)
Walls (without openings) ¦ ผนัง (ไม่รวมช่องเปิด)
Materials ¦ วัสดุ
Material ¦ วัสดุ
Walls ¦ ผนัง
White ¦ สีขาว
Vertical Wooden Planks ¦ แผ่นไม้แนวตั้ง
Vertical wooden planks ¦ แผ่นไม้แนวตั้ง
Pattern ¦ ลวดลาย
Wood log ¦ ไม้ซุง
Wood Log ¦ ไม้ซุง
wood-solid-birch ¦ ไม้เบิร์ชจริง
Equipment ¦ อุปกรณ์
Solzaima Radiator (93.3 × 87.7 cm) × 1 ¦ เครื่องทำความร้อน Solzaima (93.3 × 87.7 ซม.) × 1
Amazon LED Panel (59.4 × 59.2 cm) × 1 ¦ แผงไฟ LED Amazon (59.4 × 59.2 ซม.) × 1
Amazon LED Panel (59.4 × 59.2 cm) × 2 ¦ แผงไฟ LED Amazon (59.4 × 59.2 ซม.) × 2
Construction elements (50 × 50 cm) × 8 ¦ ชิ้นส่วนโครงสร้าง (50 × 50 ซม.) × 8
Construction elements (50 × 50 cm) × 3 ¦ ชิ้นส่วนโครงสร้าง (50 × 50 ซม.) × 3
Construction elements (50 × 50 cm) × 2 ¦ ชิ้นส่วนโครงสร้าง (50 × 50 ซม.) × 2
Cost Estimate ¦ ประมาณราคา
**Furniture & Decor:** ฿94,998 ¦ **เฟอร์นิเจอร์และของตกแต่ง:** ฿94,998
**Furniture & Decor:** ฿95,897 ¦ **เฟอร์นิเจอร์และของตกแต่ง:** ฿95,897
**Flooring & Walls:** TBD ¦ **พื้นและผนัง:** ยังไม่กำหนด
**Total:** ฿94,998 ¦ **รวม:** ฿94,998
**Total:** ฿95,897 ¦ **รวม:** ฿95,897
Cost Summary ¦ สรุปราคา
Furniture & Decor ¦ เฟอร์นิเจอร์และของตกแต่ง
Flooring & Walls ¦ พื้นและผนัง
Total ¦ รวม
TBD ¦ ยังไม่กำหนด
**Project Total** ¦ **รวมทั้งโครงการ**
*Source: Room Planner App (sauna v4.pdf)* ¦ *ที่มา: แอป Room Planner (sauna v4.pdf)*
Finish Schedule (v4 Update) ¦ ตารางวัสดุตกแต่ง (ปรับปรุง v4)
Room Finishes ¦ วัสดุตกแต่งแต่ละห้อง
Finish ¦ ผิวสำเร็จ
Notes ¦ หมายเหตุ
Birch solid ¦ ไม้เบิร์ชจริง
Waterproof treatment ¦ เคลือบกันน้ำ
Painted/finished ¦ ทาสีหรือตกแต่งผิว
Wood planks ¦ แผ่นไม้
Main cladding ¦ วัสดุกรุหลัก
Accent pattern ¦ ลวดลายเน้น
Accent ¦ ส่วนเน้น
Natural wood ¦ ไม้ธรรมชาติ
Accent cladding ¦ วัสดุกรุส่วนเน้น
Material Summary ¦ สรุปวัสดุ
Floor Finishes ¦ วัสดุพื้น
Total Area ¦ พื้นที่รวม
Unit ¦ หน่วย
sqm ¦ ตร.ม.
Solid birch flooring ¦ พื้นไม้เบิร์ชจริง
Wall Finishes ¦ วัสดุผนัง
White (painted) ¦ สีขาว (ทาสี)
Smooth finish ¦ ผิวเรียบ
Natural wood cladding ¦ กรุไม้ธรรมชาติ
Decorative accent ¦ ส่วนตกแต่ง
Accent feature ¦ จุดเน้น
Ceiling Finishes ¦ วัสดุฝ้า
Natural wood ceiling ¦ ฝ้าไม้ธรรมชาติ
Material Specifications ¦ ข้อกำหนดวัสดุ
Birch Wood (Flooring) ¦ ไม้เบิร์ช (พื้น)
**Species:** Solid birch ¦ **ชนิดไม้:** เบิร์ชจริง
**Application:** All floor areas ¦ **ใช้กับ:** พื้นทุกห้อง
**Finish:** Waterproof treatment for sauna/wet areas ¦ **ผิวสำเร็จ:** เคลือบกันน้ำสำหรับซาวน่าและส่วนเปียก
**Moisture content:** 8-12% at installation ¦ **ความชื้นไม้:** 8-12% ขณะติดตั้ง
**Application:** Wall cladding accent ¦ **ใช้กับ:** ผนังส่วนเน้น
**Finish:** Natural, may be sealed for moisture protection ¦ **ผิวสำเร็จ:** ธรรมชาติ เคลือบกันชื้นได้
**Installation:** Vertical orientation ¦ **การติดตั้ง:** แนวตั้ง
**Application:** Ceilings and accent walls ¦ **ใช้กับ:** ฝ้าและผนังส่วนเน้น
**Finish:** Natural, untreated ¦ **ผิวสำเร็จ:** ธรรมชาติ ไม่เคลือบ
**Character:** Rustic, natural log appearance ¦ **ลักษณะ:** เห็นเนื้อไม้ซุงธรรมชาติ
White Finish ¦ ผนังสีขาว
**Application:** Primary wall surface ¦ **ใช้กับ:** ผนังหลัก
**Type:** Paint or smooth finish ¦ **ชนิด:** ทาสีหรือผิวเรียบ
**Moisture:** Use moisture-resistant paint in wet areas ¦ **ความชื้น:** ใช้สีทนชื้นในส่วนเปียก
Openings ¦ ช่องเปิด
Type ¦ ชนิด
Quantity ¦ จำนวน
See door schedule ¦ ดูตารางประตู
Large pool-view glazing ¦ กระจกบานใหญ่เห็นสระ
Color Palette ¦ ชุดสี
Element ¦ ส่วนประกอบ
Color/Tone ¦ สีและโทน
Birch flooring ¦ พื้นไม้เบิร์ช
Natural blonde/honey ¦ สีอ่อนธรรมชาติถึงน้ำผึ้ง
Warm undertones ¦ โทนอุ่น
Natural medium brown ¦ น้ำตาลกลางธรรมชาติ
Ceiling character ¦ ลักษณะของฝ้า
Wooden planks ¦ แผ่นไม้
Vertical accent ¦ เส้นแนวตั้ง
White walls ¦ ผนังสีขาว
Clean white ¦ ขาวสะอาด
Primary background ¦ พื้นหลังหลัก
Hardware ¦ อุปกรณ์ประตู
Brushed stainless ¦ สเตนเลสขัดด้าน
Throughout ¦ ทุกจุด
Glass ¦ กระจก
Clear ¦ ใส
Windows and doors ¦ หน้าต่างและประตู
Material Schedule (v4 Update) ¦ ตารางวัสดุ (ปรับปรุง v4)
Summary (from Room Planner v4) ¦ สรุป (จาก Room Planner v4)
Material Type ¦ ชนิดวัสดุ
Birch solid wood flooring ¦ พื้นไม้เบิร์ชจริง
All rooms ¦ ทุกห้อง
Wood log ceiling ¦ ฝ้าไม้ซุง
Wall cladding ¦ กรุผนัง
Pattern walls ¦ ผนังลวดลาย
Accent areas ¦ ส่วนเน้น
Wood log walls ¦ ผนังไม้ซุง
3 doors total ¦ ประตูรวม 3 บาน
2 windows total ¦ หน้าต่างรวม 2 บาน
Wood Materials ¦ วัสดุไม้
Item ¦ รายการ
Size/Spec ¦ ขนาดหรือสเปก
Location ¦ ตำแหน่ง
Qty (Est.) ¦ จำนวน (ประมาณ)
From v4 spec ¦ จากสเปก v4
Ceiling & accent ¦ ฝ้าและส่วนเน้น
Ceiling + wall accent ¦ ฝ้าและผนังส่วนเน้น
Flooring ¦ พื้น
Solid birch floor ¦ พื้นไม้เบิร์ชจริง
Hinoki T&G ¦ ไม้ฮิโนกิรางลิ้น
12-15mm × 100mm ¦ 12-15 × 100 มม.
Premium upgrade ¦ ทางเลือกเพิ่มเติม
Optional ¦ ทางเลือก
Clear grade ¦ เกรดไม่มีตา
Furring strips ¦ ไม้คร่าว
Wall battens ¦ คร่าวผนัง
TBD lm ¦ ยังไม่กำหนด (เมตร)
Behind cladding ¦ หลังแผ่นกรุ
Floor Materials (by Room) ¦ วัสดุพื้น (แยกตามห้อง)
Floor Material ¦ วัสดุพื้น
**Total** ¦ **รวม**
Wall Materials (by Room) ¦ วัสดุผนัง (แยกตามห้อง)
Ceiling Materials (by Room) ¦ วัสดุฝ้า (แยกตามห้อง)
Insulation & Vapor Barrier ¦ ฉนวนและแผ่นกันไอน้ำ
Mineral wool ¦ ใยหิน
100mm, R-3.5+ ¦ 100 มม. R-3.5 ขึ้นไป
Sauna walls ¦ ผนังซาวน่า
TBD m² ¦ ยังไม่กำหนด (ตร.ม.)
Non-combustible ¦ ไม่ติดไฟ
Aluminum foil ¦ แผ่นอะลูมิเนียมฟอยล์
Sauna-rated ¦ ใช้กับซาวน่าได้
All sauna surfaces ¦ ทุกพื้นผิวในซาวน่า
Continuous ¦ ต่อเนื่องทั้งผืน
Aluminum tape ¦ เทปอะลูมิเนียม
75mm width ¦ กว้าง 75 มม.
Foil seams ¦ รอยต่อฟอยล์
TBD rolls ¦ ยังไม่กำหนด (ม้วน)
Heat-resistant ¦ ทนความร้อน
Glazing ¦ กระจก
Qty ¦ จำนวน
Window glazing ¦ กระจกหน้าต่าง
Double-glazed ¦ กระจกสองชั้น
Tempered glass ¦ กระจกเทมเปอร์
Doors (3) ¦ ประตู (3)
Per door spec ¦ ตามสเปกประตู
**Total Windows** ¦ **รวมหน้าต่าง**
Glass Cost Estimate (Thailand Market) ¦ ประมาณราคากระจก (ตลาดไทย)
Option ¦ ทางเลือก
Unit Cost ¦ ราคาต่อหน่วย
10.8 sqm Total ¦ รวม 10.8 ตร.ม.
฿4,000–5,000/sqm ¦ ฿4,000–5,000 ต่อ ตร.ม.
฿5,000–7,000/sqm ¦ ฿5,000–7,000 ต่อ ตร.ม.
Air-filled IGU ¦ กระจกสองชั้นเติมอากาศ
**Recommended** ¦ **แนะนำ**
Argon-filled IGU ¦ กระจกสองชั้นเติมอาร์กอน
Optional upgrade ¦ ทางเลือกเพิ่มเติม
See 04-calculations/glass-cost-comparison.md for detailed analysis. ¦ รายละเอียดอยู่ใน[ตารางเปรียบเทียบราคากระจก](#glass-cost-comparison)ด้านล่าง
SS hinges ¦ บานพับสเตนเลส
3 per door ¦ บานละ 3 ตัว
Magnetic latches ¦ กลอนแม่เหล็ก
No keyed locks ¦ ไม่มีกุญแจล็อก
Door handles ¦ มือจับประตู
Wood/low-conductivity ¦ ไม้หรือวัสดุนำความร้อนต่ำ
Both sides ¦ ทั้งสองด้าน
SS fasteners ¦ ตัวยึดสเตนเลส
Countersunk ¦ ฝังหัว
All cladding ¦ แผ่นกรุทั้งหมด
Hidden ¦ ซ่อนไว้
Equipment Schedule (v4 Update) ¦ ตารางอุปกรณ์ (ปรับปรุง v4)
Heating Systems ¦ ระบบทำความร้อน
ID ¦ รหัส
Specification ¦ สเปก
Cost (THB) ¦ ราคา (บาท)
Solzaima Radiator ¦ เครื่องทำความร้อน Solzaima
93.3 × 87.7 cm ¦ 93.3 × 87.7 ซม.
59.4 × 59.2 cm ¦ 59.4 × 59.2 ซม.
50 × 50 cm ¦ 50 × 50 ซม.
Tower heater ¦ เครื่องทรงตั้ง
**Total Heaters** ¦ **รวมเครื่องทำความร้อน**
**Design Update (v4):** All three rooms use Solzaima radiators (cylindrical tower style). ¦ **ปรับแบบ (v4):** ทั้งสามห้องใช้เครื่องทำความร้อน Solzaima (ทรงกระบอกตั้ง)
Lighting ¦ แสงสว่าง
Amazon LED Panel ¦ แผงไฟ LED Amazon
Ceiling mounted ¦ ติดฝ้า
**Total Lighting** ¦ **รวมแสงสว่าง**
Construction Elements ¦ ชิ้นส่วนโครงสร้าง
Construction elements ¦ ชิ้นส่วนโครงสร้าง
Structural ¦ งานโครงสร้าง
Controls ¦ ชุดควบคุม
Sauna controller ¦ ชุดควบคุมซาวน่า
Digital, timer + temp ¦ ดิจิทัล ตั้งเวลาและอุณหภูมิ
For electric heater ¦ สำหรับเตาไฟฟ้า
Temperature sensor ¦ เซนเซอร์อุณหภูมิ
Interior, head height ¦ ภายในห้อง ระดับศีรษะ
Each sauna ¦ ซาวน่าแต่ละห้อง
Wired to controller ¦ ต่อสายเข้าชุดควบคุม
Overheat cutoff ¦ ตัวตัดไฟเมื่อร้อนเกิน
Automatic, 105°C ¦ อัตโนมัติ 105 °C
Safety required ¦ จำเป็นต่อความปลอดภัย
Ventilation ¦ ระบายอากาศ
Supply vent ¦ ช่องลมเข้า
Adjustable louver, 100-150mm ¦ บานเกล็ดปรับได้ 100-150 มม.
Sauna rooms (low) ¦ ห้องซาวน่า (ระดับต่ำ)
Near heater ¦ ใกล้เตา
Exhaust vent ¦ ช่องลมออก
Sauna rooms (high) ¦ ห้องซาวน่า (ระดับสูง)
Opposite wall ¦ ผนังตรงข้าม
Exhaust fan ¦ พัดลมดูดอากาศ
Low-volume, quiet ¦ ลมน้อย เสียงเบา
Optional, for humidity ¦ ทางเลือก สำหรับความชื้น
Plumbing (Optional Add-ons) ¦ งานน้ำ (ทางเลือก)
Cold rinse shower ¦ ฝักบัวน้ำเย็น
Wall-mounted, compact ¦ ติดผนัง ขนาดเล็ก
Premium add-on ¦ ส่วนเสริม
Bucket shower ¦ ถังน้ำราดตัว
Traditional wood ¦ ไม้แบบดั้งเดิม
Alternative to rinse ¦ ใช้แทนฝักบัว
Accessories ¦ ของใช้
Towel shelf ¦ ชั้นวางผ้าเช็ดตัว
Wood or SS ¦ ไม้หรือสเตนเลส
Robe hooks ¦ ขอแขวนเสื้อคลุม
SS or wood ¦ สเตนเลสหรือไม้
Bench ¦ ม้านั่ง
Facing window ¦ หันหาหน้าต่าง
Equipment Cost Summary ¦ สรุปราคาอุปกรณ์
Category ¦ หมวด
Heaters (3× Solzaima) ¦ เครื่องทำความร้อน (3× Solzaima)
Lighting (4× LED Panel) ¦ แสงสว่าง (4× แผง LED)
**Total Equipment** ¦ **รวมอุปกรณ์**
Door Schedule ¦ ตารางประตู
Door ID ¦ รหัสประตู
From ¦ จาก
To ¦ ไปยัง
Width ¦ กว้าง
Height ¦ สูง
800mm ¦ 800 มม.
2000mm ¦ 2000 มม.
Swing ¦ ทิศเปิด
Vestibule wall ¦ ผนังโถง
Infrared Sauna ¦ ซาวน่าอินฟราเรด
Glass in wood frame ¦ กระจกในกรอบไม้
Outward (into vestibule) ¦ เปิดออก (เข้าโถง)
SS hinges, magnetic latch ¦ บานพับสเตนเลส กลอนแม่เหล็ก
Tempered 8-10mm ¦ เทมเปอร์ 8-10 มม.
Electric Sauna ¦ ซาวน่าไฟฟ้า
Sauna partition ¦ ผนังกั้นระหว่างซาวน่า
Entry ¦ ทางเข้า
Exterior/Corridor ¦ ภายนอกหรือทางเดิน
Per code ¦ ตามกฎหมายอาคาร
Standard ¦ มาตรฐาน
Entry door ¦ ประตูทางเข้า
Door Types ¦ ชนิดประตู
Type A: Sauna Glass Door (D1, D2, D3) ¦ แบบ A: ประตูกระจกซาวน่า (D1, D2, D3)
**Glass:** Tempered, 8-10mm, clear or bronze tint ¦ **กระจก:** เทมเปอร์ 8-10 มม. ใสหรือสีบรอนซ์
**Frame:** Hinoki or treated wood, 60mm profile ¦ **กรอบ:** ไม้ฮิโนกิหรือไม้อบน้ำยา หน้ากว้าง 60 มม.
**Hinges:** 3× stainless steel, sauna-rated ¦ **บานพับ:** สเตนเลส 3 ตัว ใช้กับซาวน่าได้
**Latch:** Magnetic catch only — no keyed locks ¦ **กลอน:** แม่เหล็กเท่านั้น ไม่มีกุญแจล็อก
**Handle:** Wood or silicone-wrapped (low thermal conductivity) ¦ **มือจับ:** ไม้หรือหุ้มซิลิโคน (นำความร้อนต่ำ)
**Seal:** Silicone gasket, heat-resistant ¦ **ซีล:** ยางซิลิโคน ทนความร้อน
Type B: Entry Door (D4) ¦ แบบ B: ประตูทางเข้า (D4)
Per building code requirements ¦ ตามข้อกำหนดกฎหมายอาคาร
May be standard interior or exterior rated ¦ ใช้ประตูภายในหรือภายนอกมาตรฐานได้
Specification TBD based on corridor conditions ¦ ยังไม่กำหนดสเปก ขึ้นกับสภาพทางเดิน
Critical Notes ¦ ข้อสำคัญ
**All sauna doors swing outward** — this is a safety requirement for emergency egress ¦ **ประตูซาวน่าทุกบานเปิดออก** เป็นข้อกำหนดเพื่อความปลอดภัยเมื่อต้องออกฉุกเฉิน
**No keyed locks on sauna doors** — magnetic latches only ¦ **ประตูซาวน่าไม่มีกุญแจล็อก** ใช้กลอนแม่เหล็กเท่านั้น
**Minimum clear opening:** 700mm (800mm preferred) ¦ **ช่องเปิดสุทธิขั้นต่ำ:** 700 มม. (แนะนำ 800 มม.)
**D3 swing direction** to be determined based on heater placement and bench layout ¦ **ทิศเปิดของ D3** ยังไม่กำหนด ขึ้นกับตำแหน่งเตาและม้านั่ง
Heater Sizing Calculations ¦ การคำนวณขนาดเครื่องทำความร้อน
Electric Sauna (Traditional) ¦ ซาวน่าไฟฟ้า (แบบดั้งเดิม)
Room Parameters ¦ ข้อมูลห้อง
**Net dimensions:** 1.90m × 2.31m × 2.25m (dropped ceiling) ¦ **ขนาดสุทธิ:** 1.90 × 2.31 × 2.25 ม. (ฝ้าลดระดับ)
**Target temperature:** 75-90°C ¦ **อุณหภูมิเป้าหมาย:** 75-90 °C
**Target temperature:** 45-60°C ¦ **อุณหภูมิเป้าหมาย:** 45-60 °C
Sizing Factors ¦ ปัจจัยที่ใช้คำนวณ
Factor ¦ ปัจจัย
Adjustment ¦ ค่าปรับ
Base volume ¦ ปริมาตรตั้งต้น
Glass door (8mm) ¦ ประตูกระจก (8 มม.)
+1.0 m³ per m² glass ¦ +1.0 ลบ.ม. ต่อกระจก 1 ตร.ม.
Connecting door (glass) ¦ ประตูเชื่อม (กระจก)
Insulation quality ¦ คุณภาพฉนวน
Climate (ambient temp) ¦ อากาศ (อุณหภูมิแวดล้อม)
Estimated Effective Volume ¦ ปริมาตรคิดคำนวณโดยประมาณ
Base: 9.87 m³ ¦ ตั้งต้น: 9.87 ลบ.ม.
Glass door (~1.6 m²): +1.6 m³ ¦ ประตูกระจก (ราว 1.6 ตร.ม.): +1.6 ลบ.ม.
Connecting door (~1.6 m²): +1.6 m³ ¦ ประตูเชื่อม (ราว 1.6 ตร.ม.): +1.6 ลบ.ม.
**Effective volume:** ~13 m³ ¦ **ปริมาตรคิดคำนวณ:** ราว 13 ลบ.ม.
Heater Power Recommendation ¦ กำลังเตาที่แนะนำ
**Rule of thumb:** 1 kW per 1.0-1.5 m³ ¦ **หลักคร่าว ๆ:** 1 กิโลวัตต์ ต่อ 1.0-1.5 ลบ.ม.
**Calculated range:** 8.7-13 kW ¦ **ช่วงที่คำนวณได้:** 8.7-13 กิโลวัตต์
**Recommended:** **8-10 kW** class heater ¦ **แนะนำ:** เตาขนาด **8-10 กิโลวัตต์**
Final sizing per heater manufacturer's calculator ¦ ขนาดสุดท้ายให้ใช้เครื่องคำนวณของผู้ผลิตเตา
Account for actual insulation R-value ¦ คิดตามค่า R ของฉนวนจริง
Consider 3-phase power for 9+ kW heaters ¦ เตา 9 กิโลวัตต์ขึ้นไปควรพิจารณาไฟสามเฟส
Panel Configuration ¦ การวางแผงอินฟราเรด
Infrared saunas sized by body coverage, not air volume. ¦ ซาวน่าอินฟราเรดคิดขนาดจากพื้นที่ที่แผงส่องถึงตัว ไม่ใช่ปริมาตรอากาศ
Position ¦ ตำแหน่ง
Panel Size ¦ ขนาดแผง
Power ¦ กำลังไฟ
Back wall (bench) ¦ ผนังหลัง (ม้านั่ง)
Full length ¦ เต็มความยาว
Side panels ¦ แผงด้านข้าง
Per layout ¦ ตามผัง
~0.5-1.0 kW each ¦ แผงละราว 0.5-1.0 กิโลวัตต์
Calf/foot level ¦ ระดับน่องและเท้า
Total Power Recommendation ¦ กำลังรวมที่แนะนำ
**Typical range:** 2.0-3.5 kW total ¦ **ช่วงทั่วไป:** รวม 2.0-3.5 กิโลวัตต์
**Recommended:** **2.5-3.0 kW** for this room size ¦ **แนะนำ:** **2.5-3.0 กิโลวัตต์** สำหรับห้องขนาดนี้
Carbon panels: broader coverage, gentler heat ¦ แผงคาร์บอน: กระจายกว้าง ความร้อนนุ่ม
Ceramic panels: more intense, focused heat ¦ แผงเซรามิก: ร้อนแรงและเจาะจงกว่า
Position panels for even body exposure ¦ วางแผงให้ความร้อนถึงตัวสม่ำเสมอ
Double Glazed Glass Cost Comparison — Thailand ¦ เปรียบเทียบราคากระจกสองชั้นในไทย
**Project:** Pool-View Dual Sauna Suite **Glass Area:** 2 × 5 sqm = **10 sqm total** **Application:** Floor-level pool-view windows (as shown in Figma design) ¦ **โครงการ:** ห้องซาวน่าสองห้องวิวสระ **พื้นที่กระจก:** 2 × 5 ตร.ม. = **รวม 10 ตร.ม.** **ใช้กับ:** หน้าต่างระดับพื้นเห็นสระ (ตามแบบใน Figma)
Cost Comparison: Argon Fill vs. Air Fill ¦ เปรียบเทียบราคา: เติมอาร์กอนกับเติมอากาศ
Air-Filled IGU ¦ กระจกสองชั้นเติมอากาศ
Argon-Filled IGU ¦ กระจกสองชั้นเติมอาร์กอน
**Configuration** ¦ **ส่วนประกอบ**
6mm + 12mm air + 6mm ¦ 6 มม. + อากาศ 12 มม. + 6 มม.
6mm + 12mm argon + 6mm ¦ 6 มม. + อาร์กอน 12 มม. + 6 มม.
**Price per sqm** ¦ **ราคาต่อ ตร.ม.**
**10 sqm total** ¦ **รวม 10 ตร.ม.**
**U-value** ¦ **ค่า U**
~2.8 W/m²K ¦ ราว 2.8 W/m²K
~2.5 W/m²K ¦ ราว 2.5 W/m²K
**Thermal improvement** ¦ **กันความร้อนดีขึ้น**
Baseline ¦ ค่าอ้างอิง
~10-15% better ¦ ดีขึ้นราว 10-15%
Price Difference ¦ ส่วนต่างราคา
Scenario ¦ กรณี
Air-Filled ¦ เติมอากาศ
Argon-Filled ¦ เติมอาร์กอน
Difference ¦ ส่วนต่าง
Low estimate ¦ ประมาณต่ำ
Mid estimate ¦ ประมาณกลาง
High estimate ¦ ประมาณสูง
Recommendation ¦ ข้อแนะนำ
For Sauna Suite Application: **Air-filled is sufficient** ¦ สำหรับห้องซาวน่านี้ **เติมอากาศก็เพียงพอ**
**Rationale:** ¦ **เหตุผล:**
**Location:** Glass is in the vestibule/cool-down area (not inside hot saunas) ¦ **ตำแหน่ง:** กระจกอยู่ในโถงพัก ไม่ได้อยู่ในห้องร้อน
**Temperature differential:** Vestibule is near ambient temp — argon's insulation benefit is minimal ¦ **ความต่างอุณหภูมิ:** โถงมีอุณหภูมิใกล้อากาศภายนอก อาร์กอนจึงช่วยได้น้อย
**Thailand climate:** Tropical environment means less heating/cooling demand ¦ **อากาศไทย:** เขตร้อน ต้องการความร้อนและความเย็นน้อยกว่า
**Cost savings:** ฿6,000–17,500 saved for negligible performance difference in this application ¦ **ประหยัด:** ฿6,000–17,500 โดยผลต่างแทบไม่มีสำหรับงานนี้
When Argon IS worth it: ¦ เมื่อไรอาร์กอนจึงคุ้ม
Cold climates (heating cost savings) ¦ อากาศหนาว (ประหยัดค่าทำความร้อน)
Glass directly adjacent to sauna hot zones ¦ กระจกติดกับส่วนร้อนของซาวน่า
Large window walls with significant thermal bridging ¦ ผนังกระจกใหญ่ที่ความร้อนรั่วมาก
Additional Considerations for Floor Glass ¦ ข้อเพิ่มเติมสำหรับกระจกพื้น
Your design shows **floor-level glazing** — additional requirements: ¦ แบบนี้มี **กระจกระดับพื้น** จึงมีข้อกำหนดเพิ่ม
Requirement ¦ ข้อกำหนด
Est. Cost Impact ¦ ผลต่อราคา
**Laminated glass** ¦ **กระจกลามิเนต**
Required for floor application (safety) ¦ จำเป็นสำหรับพื้น (ความปลอดภัย)
**Walk-on rating** ¦ **รับน้ำหนักคนเดิน**
Min 10mm laminated or 12mm tempered ¦ ลามิเนตอย่างน้อย 10 มม. หรือเทมเปอร์ 12 มม.
**Anti-slip treatment** ¦ **ผิวกันลื่น**
Recommended if walking surface ¦ แนะนำหากเป็นพื้นเดิน
**Load rating** ¦ **น้ำหนักที่รับได้**
2.5 kN/m² minimum for residential ¦ อย่างน้อย 2.5 kN/m² สำหรับบ้านพัก
Included ¦ รวมแล้ว
Revised Estimate for Floor Glass (10 sqm) ¦ ประมาณราคาใหม่สำหรับกระจกพื้น (10 ตร.ม.)
Glass Type ¦ ชนิดกระจก
Standard IGU ¦ กระจกสองชั้นมาตรฐาน
Floor-rated IGU ¦ กระจกสองชั้นสำหรับพื้น
Air-filled ¦ เติมอากาศ
Argon-filled ¦ เติมอาร์กอน
Summary Decision Matrix ¦ ตารางสรุปการเลือก
Priority ¦ สิ่งที่ให้ความสำคัญ
Choose Air-Fill ¦ เลือกเติมอากาศ
Choose Argon-Fill ¦ เลือกเติมอาร์กอน
Budget-conscious ¦ คุมงบประมาณ
✓ ¦ ✓
Maximum insulation ¦ กันความร้อนสูงสุด
Vestibule/non-heated area ¦ โถงหรือส่วนที่ไม่ทำความร้อน
Adjacent to hot sauna ¦ ติดกับห้องร้อน
Thailand tropical climate ¦ อากาศเขตร้อนของไทย
Cold climate export ¦ ส่งไปประเทศอากาศหนาว
**Recommended for this project:** **Air-filled double glazed, floor-rated laminated** **Estimated budget:** ฿40,000–50,000 for 10 sqm ¦ **แนะนำสำหรับโครงการนี้:** **กระจกสองชั้นเติมอากาศ ลามิเนตสำหรับพื้น** **งบประมาณ:** ฿40,000–50,000 สำหรับ 10 ตร.ม.
Supplier Notes ¦ หมายเหตุสำหรับผู้ขาย
Contact local IGU manufacturers for precise quotes: ¦ ขอใบเสนอราคาจากผู้ผลิตกระจกสองชั้นในประเทศ:
Provide exact dimensions (2 panels × 5 sqm each) ¦ แจ้งขนาดที่แน่นอน (2 แผ่น แผ่นละ 5 ตร.ม.)
Specify floor/walk-on application ¦ ระบุว่าใช้เป็นพื้นเดิน
Request both air and argon quotes for final comparison ¦ ขอราคาทั้งเติมอากาศและอาร์กอนเพื่อเปรียบเทียบ
Confirm lead time (typically 2-4 weeks for custom sizes) ¦ ยืนยันเวลาผลิต (ปกติ 2-4 สัปดาห์สำหรับขนาดสั่งทำ)
""".strip().split("\n"))

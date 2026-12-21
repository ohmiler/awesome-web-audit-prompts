# Awesome Web Audit Prompts

ชุดคำสั่งสำหรับตรวจ Web App ด้วย AI Coding Agent โดย MilerDev • 19 Prompts • รายงานภาษาไทย

## เริ่มตรงนี้

| คุณกำลังทำอะไร | เลือกหนึ่งไฟล์ | รายงาน |
| --- | --- | --- |
| เพิ่งแก้โค้ด อยากรู้ว่ากระทบอะไร | [Quick Audit](prompts/quick-audit.md) | QUICK-AUDIT.md |
| อยากตรวจโปรเจกต์ทั้งระบบ | [Full Audit](prompts/full-audit.md) | WEB-AUDIT.md |
| แก้บั๊กแล้ว อยากยืนยันผล | [Re-Audit](prompts/re-audit.md) | RE-AUDIT.md |

1. เปิดโฟลเดอร์ **แอปของคุณ** ใน Claude Code, Codex, Cursor หรือเครื่องมือที่อ่านโปรเจกต์ได้
2. คลิกลิงก์ด้านบน กด Copy ที่มุมกรอบโค้ด แล้ววางคำสั่งในแชตของ Agent
3. อ่านผลตรวจและหลักฐานก่อนตัดสินใจแก้โค้ด หากมีรายงานเดิม ให้ระบุชื่อไฟล์ตอนตรวจซ้ำ

แต่ละไฟล์ใช้งานได้จบในตัว ไม่ต้องติดตั้งแพ็กเกจจาก repo นี้ ถ้าเลือก Full Audit ระบบจะรวมทั้ง 16 หัวข้อในคำสั่งเดียว ระยะเวลาและค่าใช้จ่ายขึ้นอยู่กับโปรเจกต์และเครื่องมือที่ใช้

### ตัวอย่างการเพิ่มบริบทท้าย Prompt

> โปรเจกต์นี้เป็นเว็บขายคอร์ส Next.js + SQLite ให้เน้นเส้นทางซื้อคอร์สจนถึงเข้าเรียน ใช้ Payment Mock เท่านั้น ถ้าได้รับเหตุการณ์ชำระเงินเดิมสองครั้ง ผู้เรียนต้องได้รับสิทธิ์และระบบต้องบันทึกยอดขายเพียงครั้งเดียว

## เลือกตรวจเฉพาะเรื่อง

| Prompt | ใช้เมื่อ |
| --- | --- |
| [Frontend](prompts/frontend.md) | ตรวจหน้าจอ การใช้งาน และ Responsive |
| [Backend](prompts/backend.md) | ตรวจการทำงานฝั่งเซิร์ฟเวอร์และข้อมูล |
| [Database](prompts/database.md) | ตรวจ Schema, Query และ Transaction |
| [Security controls](prompts/security.md) | ทบทวนมาตรการป้องกันและหลักฐานที่มีอยู่ |
| [API contracts](prompts/api.md) | ตรวจข้อมูลที่รับส่งระหว่างระบบ |
| [Architecture](prompts/architecture.md) | ดูโครงสร้างก่อนเพิ่มฟีเจอร์ |
| [Business logic](prompts/business-logic.md) | ตรวจเงื่อนไขธุรกิจ ยอดเงิน และสถานะ |
| [Performance](prompts/performance.md) | หาจุดช้าจากผลวัดจริง |
| [Testing and QA](prompts/testing.md) | ตรวจว่า Test ป้องกันบั๊กได้จริงไหม |
| [Integration](prompts/integration.md) | ตรวจเส้นทางจาก UI ถึงฐานข้อมูลและบริการภายนอก |
| [DevOps](prompts/devops.md) | ตรวจกระบวนการ Build, Deploy และ Rollback |
| [Reliability and observability](prompts/reliability.md) | ตรวจการติดตามเหตุขัดข้องและการกู้คืน |
| [SEO and accessibility](prompts/seo-accessibility.md) | ตรวจหน้าสาธารณะและการเข้าถึง |
| [Privacy](prompts/privacy.md) | ตรวจวงจรข้อมูลส่วนบุคคล |
| [AI-generated code](prompts/ai-code.md) | ตรวจฟีเจอร์ที่ดูเหมือนเสร็จแต่ยังเป็น Mock |
| [Production readiness](prompts/production-readiness.md) | ประเมินความพร้อมก่อนปล่อยเวอร์ชัน |

## อ่านผลอย่างไร

- **P0** พบปัญหาที่ยืนยันแล้วว่าขวางการปล่อยเวอร์ชัน
- **P1** กระทบการใช้งานหลักอย่างมาก
- **P2** มีผลต่อการใช้งานหรือการดูแลระบบ
- **P3** รายละเอียดเล็กน้อย
- **Blocked / Not tested** ยังไม่มีผลยืนยัน ให้ดูเหตุผลและหลักฐานที่ขาด

ตรวจในสภาพแวดล้อมทดสอบด้วยข้อมูลจำลอง ตรวจคำสั่งก่อนอนุญาตให้รัน และตรวจรายงานก่อนเผยแพร่ โดยเฉพาะข้อมูลผู้ใช้และข้อมูลลับ ผลจาก AI ใช้ประกอบการตัดสินใจ ขอบเขตขึ้นอยู่กับสิทธิ์และเครื่องมือที่ Agent เข้าถึงได้

ชุดนี้เขียนสำหรับงานตรวจโดยเฉพาะ ไม่มีขั้นตอนแก้ซอร์สโค้ดหรือ Deploy อัตโนมัติ

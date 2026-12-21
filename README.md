# Awesome Web Audit Prompts

**28 Prompts** โดย MilerDev สำหรับให้ AI ตรวจเว็บและสรุปผลเป็นภาษาไทย พร้อมหลักฐานและคำแนะนำว่าควรแก้อะไรก่อน

## เริ่มจากตัวไหนดี

| อยากตรวจอะไร | เลือก Prompt | ไฟล์รายงาน |
| --- | --- | --- |
| ตรวจเว็บครั้งแรก หรืออยากดูภาพรวมทั้งระบบ | [Full Audit](prompts/full-audit.md) | WEB-AUDIT.md |
| เพิ่งแก้โค้ด อยากรู้ว่ากระทบส่วนไหนบ้าง | [Quick Audit](prompts/quick-audit.md) | QUICK-AUDIT.md |
| แก้บั๊กแล้ว อยากเทียบผลกับรายงานเดิม | [Re-Audit](prompts/re-audit.md) | RE-AUDIT.md |

ถ้ายังไม่แน่ใจ ให้เริ่มจาก **Full Audit** ไฟล์เดียว AI จะสำรวจฟีเจอร์ของเว็บและเลือกหมวดที่เกี่ยวข้องให้

## วิธีใช้

1. เปิดโปรเจกต์เว็บไซต์ของคุณใน Claude Code, Codex หรือ Cursor
2. คลิกชื่อ Prompt ในตาราง แล้วกด **Copy** ที่มุมกรอบโค้ด
3. วางในแชตของ AI ถ้าใช้ Re-Audit ให้ระบุชื่อไฟล์รายงานเดิมด้วย แล้วกดส่ง

ถ้าอยากเน้นจุดใดเป็นพิเศษ ให้พิมพ์ต่อท้าย Prompt เช่น

> เว็บนี้ขายคอร์สออนไลน์ ช่วยตรวจตั้งแต่ชำระเงินจนเข้าเรียน ถ้าผู้ใช้รีเฟรชหน้ายืนยัน ต้องไม่บันทึกยอดขายหรือให้สิทธิ์เรียนซ้ำ ใช้การชำระเงินจำลองเท่านั้น

ชุดคำสั่งนี้ใช้ตรวจและรายงานผล โดยไม่แก้โค้ดหรือ Deploy เว็บ หากพบ **Blocked** หรือ **Not tested** แปลว่ายังยืนยันผลส่วนนั้นไม่ได้

## เลือกตรวจเฉพาะเรื่องได้ 25 หมวด

### หน้าจอและการใช้งาน

| อยากตรวจอะไร | เลือก Prompt | ไฟล์รายงาน |
| --- | --- | --- |
| หน้าจอแสดงผลและใช้งานได้ดีทั้งมือถือและคอมพิวเตอร์ไหม | [Frontend](prompts/frontend.md) | FRONTEND-AUDIT.md |
| ใช้คีย์บอร์ดหรือโปรแกรมอ่านหน้าจอทำงานจนจบได้ไหม | [Accessibility](prompts/accessibility.md) | ACCESSIBILITY-AUDIT.md |
| มีอะไรทำให้ Google ค้นหาหน้าเว็บที่ต้องการไม่เจอ | [SEO](prompts/seo.md) | SEO-AUDIT.md |
| เปลี่ยนภาษาแล้วข้อความ วันที่ และสกุลเงินถูกต้องไหม | [Localization](prompts/i18n.md) | I18N-AUDIT.md |
| เน็ตหลุดแล้วกลับมาใช้งานต่อได้ไหม | [PWA & Offline](prompts/pwa.md) | PWA-AUDIT.md |

### โค้ดและข้อมูล

| อยากตรวจอะไร | เลือก Prompt | ไฟล์รายงาน |
| --- | --- | --- |
| เซิร์ฟเวอร์จัดการคำขอและงานเบื้องหลังได้ถูกต้องไหม | [Backend](prompts/backend.md) | BACKEND-AUDIT.md |
| โครงสร้างฐานข้อมูลและคำสั่งค้นหามีจุดที่ควรปรับไหม | [Database](prompts/database.md) | DATABASE-AUDIT.md |
| ข้อมูลที่ API ส่งกลับตรงกับที่แอปต้องใช้ไหม | [API Contracts](prompts/api.md) | API-AUDIT.md |
| ถ้าเพิ่มฟีเจอร์ใหม่ ต้องแก้ส่วนไหนบ้าง | [Architecture](prompts/architecture.md) | ARCHITECTURE-AUDIT.md |
| ชุดทดสอบจับข้อผิดพลาดที่สำคัญได้จริงไหม | [Testing & QA](prompts/testing.md) | TESTING-AUDIT.md |
| ฟีเจอร์ที่บอกว่าเสร็จแล้วทำงานได้จริงแค่ไหน | [Feature Verification](prompts/ai-code.md) | AI-CODE-AUDIT.md |

### ธุรกิจและบริการที่เชื่อมต่อ

| อยากตรวจอะไร | เลือก Prompt | ไฟล์รายงาน |
| --- | --- | --- |
| ยอดเงิน ส่วนลด การคืนเงิน และสิทธิ์ผู้ใช้ถูกต้องไหม | [Business Logic](prompts/business-logic.md) | BUSINESS-LOGIC-AUDIT.md |
| ยอดซื้อใน Analytics ตกหล่นหรือถูกนับซ้ำไหม | [Analytics](prompts/analytics.md) | ANALYTICS-AUDIT.md |
| ข้อมูลจากหน้าจอไปถึงฐานข้อมูลและบริการอื่นครบไหม | [Integration](prompts/integration.md) | INTEGRATION-AUDIT.md |
| อัปโหลด ดาวน์โหลด และจัดการไฟล์ได้ครบไหม | [Files & Media](prompts/file-media.md) | FILE-MEDIA-AUDIT.md |
| อีเมลและการแจ้งเตือนส่งถูกคน ถูกเวลา และไม่ซ้ำไหม | [Notifications](prompts/notifications.md) | NOTIFICATIONS-AUDIT.md |
| คำตอบของ AI ในเว็บถูกต้องและมีแหล่งอ้างอิงรองรับไหม | [AI Features](prompts/ai-features.md) | AI-FEATURES-AUDIT.md |

### ความปลอดภัยและข้อมูลส่วนบุคคล

| อยากตรวจอะไร | เลือก Prompt | ไฟล์รายงาน |
| --- | --- | --- |
| มีหลักฐานยืนยันมาตรการป้องกันตามนโยบายครบไหม | [Security Controls](prompts/security.md) | SECURITY-AUDIT.md |
| เว็บเก็บ ใช้ และลบข้อมูลตามที่แจ้งผู้ใช้ไว้ไหม | [Privacy](prompts/privacy.md) | PRIVACY-AUDIT.md |

### ประสิทธิภาพและการนำเว็บขึ้นใช้งาน

| อยากตรวจอะไร | เลือก Prompt | ไฟล์รายงาน |
| --- | --- | --- |
| เว็บช้าตรงไหน และมีผลวัดอะไรยืนยันบ้าง | [Performance](prompts/performance.md) | PERFORMANCE-AUDIT.md |
| เมื่อระบบขัดข้อง ทีมจะรู้ทันและกู้คืนได้ไหม | [Reliability](prompts/reliability.md) | RELIABILITY-AUDIT.md |
| ขั้นตอน Build, Deploy และย้อนเวอร์ชันมีจุดเสี่ยงตรงไหน | [DevOps](prompts/devops.md) | DEVOPS-AUDIT.md |
| ค่าใช้จ่ายมาจากไหน และต้นทุนต่อผู้ใช้เท่าไร | [Infrastructure Cost](prompts/cost.md) | COST-AUDIT.md |
| ก่อนปล่อยเวอร์ชันใหม่ ยังมีอะไรที่ต้องแก้หรือยืนยัน | [Production Readiness](prompts/production-readiness.md) | PRODUCTION-READINESS.md |
| หลังปล่อยเวอร์ชันใหม่ เว็บช้าลงหรือเกิดข้อผิดพลาดเพิ่มไหม | [Post-Deployment](prompts/post-deployment.md) | POST-DEPLOYMENT-AUDIT.md |

สำหรับ **Security Controls**, **Infrastructure Cost** และ **Post-Deployment** ให้เตรียมรายงานหรือเอกสารที่ปกปิดข้อมูลลับแล้ว AI จะตรวจจากหลักฐานที่ให้เท่านั้น

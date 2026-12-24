![Awesome Web Audit Prompts โดย MilerDev](assets/banner.webp)

# Awesome Web Audit Prompts

**29 Prompts** โดย MilerDev สำหรับให้ AI ตรวจเว็บและสรุปผลเป็นภาษาไทย พร้อมหลักฐานและคำแนะนำว่าควรแก้อะไรก่อน

## เริ่มจากตรงไหนดี

| เลือกวิธีตรวจ | Prompt | ไฟล์รายงาน |
| --- | --- | --- |
| ตรวจทั้งเว็บในครั้งเดียว ให้ AI เลือกหมวดที่เกี่ยวข้อง | [Full Audit](prompts/full-audit.md) | WEB-AUDIT.md |
| ตรวจทีละเรื่องตามลำดับ | [เริ่มที่ขั้นที่ 1](#audit-order) | แยกตามหมวด |
| ระหว่างพัฒนา เพิ่งแก้โค้ดและอยากดูผลกระทบ | [Quick Audit](prompts/quick-audit.md) | QUICK-AUDIT.md |
| หลังแก้บั๊ก อยากยืนยันผลเทียบกับรายงานเดิม | [Re-Audit](prompts/re-audit.md) | RE-AUDIT.md |

## วิธีใช้

1. เปิดโปรเจกต์เว็บไซต์ของคุณใน Claude Code, Codex หรือ Cursor
2. คลิกชื่อ Prompt ในตาราง แล้วกด **Copy** ที่มุมกรอบโค้ด
3. วางในแชตของ AI ถ้าใช้ Re-Audit ให้ใส่ชื่อไฟล์รายงานเดิมต่อท้าย แล้วกดส่ง

ถ้าอยากเน้นจุดใดเป็นพิเศษ ให้พิมพ์ต่อท้าย Prompt เช่น

> เว็บนี้ขายคอร์สออนไลน์ ช่วยตรวจตั้งแต่ชำระเงินจนเข้าเรียน ถ้าผู้ใช้รีเฟรชหน้ายืนยัน ต้องไม่บันทึกยอดขายหรือให้สิทธิ์เรียนซ้ำ ใช้การชำระเงินจำลองเท่านั้น

<a name="audit-order"></a>

## ลำดับแนะนำสำหรับการตรวจ 26 หมวด

ใช้ทีละ Prompt ตาม 7 ขั้นตอนด้านล่าง **ข้ามหมวดที่ไม่เกี่ยวข้องกับเว็บของคุณได้** หากพบปัญหาสำคัญ แนะนำให้แก้ไขแล้วใช้ **Re-Audit** ตรวจซ้ำก่อนไปขั้นถัดไป

### ขั้นที่ 1 ตรวจความถูกต้องของระบบ

| ลำดับ | Prompt | ตรวจอะไร | ไฟล์รายงาน |
| ---: | --- | --- | --- |
| 1 | [Feature Verification](prompts/ai-code.md) | ฟีเจอร์ที่ระบุว่าเสร็จแล้ว ใช้งานได้จริงครบทุกขั้นตอนไหม | AI-CODE-AUDIT.md |
| 2 | [Business Logic](prompts/business-logic.md) | ยอดเงิน ส่วนลด การคืนเงิน PromptPay และสิทธิ์ผู้ใช้ถูกต้องไหม | BUSINESS-LOGIC-AUDIT.md |
| 3 | [Architecture](prompts/architecture.md) | โค้ดแต่ละส่วนเชื่อมกันอย่างไร ถ้าแก้จุดหนึ่งจะกระทบอะไรบ้าง | ARCHITECTURE-AUDIT.md |

### ขั้นที่ 2 ตรวจโค้ดและโครงสร้างข้อมูล

| ลำดับ | Prompt | ตรวจอะไร | ไฟล์รายงาน |
| ---: | --- | --- | --- |
| 4 | [Frontend](prompts/frontend.md) | หน้าจอแสดงผลและใช้งานได้ดีทั้งมือถือและคอมพิวเตอร์ไหม | FRONTEND-AUDIT.md |
| 5 | [Backend](prompts/backend.md) | เซิร์ฟเวอร์จัดการคำขอและงานเบื้องหลังได้ถูกต้องไหม | BACKEND-AUDIT.md |
| 6 | [Database](prompts/database.md) | โครงสร้างฐานข้อมูลและคำสั่งค้นหามีจุดที่ควรปรับไหม | DATABASE-AUDIT.md |
| 7 | [API Contracts](prompts/api.md) | ข้อมูลที่ API ส่งกลับตรงกับที่แอปต้องใช้ไหม | API-AUDIT.md |
| 8 | [Integration](prompts/integration.md) | ข้อมูลจากหน้าจอไปถึงฐานข้อมูลและบริการอื่นครบไหม | INTEGRATION-AUDIT.md |

### ขั้นที่ 3 ตรวจประสบการณ์ผู้ใช้

| ลำดับ | Prompt | ตรวจอะไร | ไฟล์รายงาน |
| ---: | --- | --- | --- |
| 9 | [Accessibility](prompts/accessibility.md) | ใช้คีย์บอร์ดหรือโปรแกรมอ่านหน้าจอทำงานจนจบได้ไหม | ACCESSIBILITY-AUDIT.md |
| 10 | [Internationalization & Localization](prompts/i18n.md) | สลับภาษาแล้วข้อความ วันที่ เขตเวลา และสกุลเงินถูกต้องไหม | I18N-AUDIT.md |
| 11 | [SEO](prompts/seo.md) | มีอะไรทำให้ Google ค้นหาหน้าเว็บที่ต้องการไม่เจอ | SEO-AUDIT.md |
| 12 | [PWA & Offline](prompts/pwa.md) | เน็ตหลุดแล้วกลับมาใช้งานต่อได้ไหม | PWA-AUDIT.md |

### ขั้นที่ 4 ตรวจฟีเจอร์เฉพาะทาง

| ลำดับ | Prompt | ตรวจอะไร | ไฟล์รายงาน |
| ---: | --- | --- | --- |
| 13 | [Files & Media](prompts/file-media.md) | อัปโหลด ดาวน์โหลด และจัดการไฟล์ได้ครบไหม | FILE-MEDIA-AUDIT.md |
| 14 | [Email & Notifications](prompts/notifications.md) | อีเมลและการแจ้งเตือนส่งถูกคน ถูกเวลา ไม่ซ้ำ และไม่เสี่ยงเข้าสแปมไหม | NOTIFICATIONS-AUDIT.md |
| 15 | [Analytics & Tracking](prompts/analytics.md) | ยอดซื้อใน Analytics ตกหล่นหรือถูกนับซ้ำไหม | ANALYTICS-AUDIT.md |
| 16 | [AI Features](prompts/ai-features.md) | คำตอบของ AI ในเว็บถูกต้อง มีแหล่งอ้างอิง และไม่ทำเกินสิทธิ์ผู้ใช้ไหม | AI-FEATURES-AUDIT.md |

### ขั้นที่ 5 ตรวจความปลอดภัยและคุณภาพ

| ลำดับ | Prompt | ตรวจอะไร | ไฟล์รายงาน |
| ---: | --- | --- | --- |
| 17 | [Security Code Review](prompts/security-code.md) | โค้ดมีช่องโหว่ไหม เช่น ลืมเช็กสิทธิ์ เห็นข้อมูลข้ามบัญชี หรือฝังรหัสลับไว้ | SECURITY-CODE-AUDIT.md |
| 18 | [Security Controls](prompts/security.md) | เอกสารและหลักฐานยืนยันมาตรการป้องกันตามนโยบายครบไหม | SECURITY-AUDIT.md |
| 19 | [Privacy](prompts/privacy.md) | เว็บเก็บ ใช้ และลบข้อมูลตามที่แจ้งผู้ใช้ไว้ไหม | PRIVACY-AUDIT.md |
| 20 | [Testing & QA](prompts/testing.md) | ชุดทดสอบจับข้อผิดพลาดที่สำคัญได้จริงไหม | TESTING-AUDIT.md |
| 21 | [Performance](prompts/performance.md) | เว็บช้าตรงไหน และมีผลวัดอะไรยืนยันบ้าง | PERFORMANCE-AUDIT.md |

### ขั้นที่ 6 ตรวจความพร้อมก่อนเปิดใช้งาน

| ลำดับ | Prompt | ตรวจอะไร | ไฟล์รายงาน |
| ---: | --- | --- | --- |
| 22 | [Reliability & Observability](prompts/reliability.md) | เมื่อระบบขัดข้อง ทีมจะรู้ทันและกู้คืนได้ไหม | RELIABILITY-AUDIT.md |
| 23 | [DevOps](prompts/devops.md) | ขั้นตอน Build, Deploy และย้อนเวอร์ชันมีจุดเสี่ยงตรงไหน | DEVOPS-AUDIT.md |
| 24 | [Infrastructure Cost](prompts/cost.md) | ค่าใช้จ่ายมาจากไหน และต้นทุนต่อผู้ใช้เท่าไร | COST-AUDIT.md |
| 25 | [Production Readiness](prompts/production-readiness.md) | ยังมีปัญหาหรือผลตรวจที่ต้องยืนยันก่อนปล่อยเวอร์ชันนี้ไหม | PRODUCTION-READINESS.md |

### ขั้นที่ 7 ตรวจหลังเปิดใช้งานจริง

| ลำดับ | Prompt | ตรวจอะไร | ไฟล์รายงาน |
| ---: | --- | --- | --- |
| 26 | [Post-Deployment](prompts/post-deployment.md) | เวอร์ชันที่ปล่อยตรงกับที่ทดสอบไหม เว็บช้าลงหรือมีข้อผิดพลาดเพิ่มไหม | POST-DEPLOYMENT-AUDIT.md |

**Security Code Review** อ่านโค้ดอย่างเดียว ไม่ยิงทดสอบเว็บ และไม่ได้แทนการทดสอบเจาะระบบโดยผู้เชี่ยวชาญ ถ้าอยากตรวจช่องโหว่ใน package ด้วย ให้แนบรายงานที่มี หรือพิมพ์ต่อท้ายว่าอนุญาตให้รันคำสั่ง audit ของ package manager

สำหรับ **Security Controls**, **Infrastructure Cost** และ **Post-Deployment** ให้เตรียมรายงานหรือเอกสารที่ปกปิดข้อมูลลับแล้ว AI จะตรวจจากหลักฐานที่ให้เท่านั้น

ชุดคำสั่งนี้ใช้ตรวจและรายงานผล โดยไม่แก้โค้ดหรือ Deploy เว็บ หากพบ **Blocked** หรือ **Not tested** แปลว่ายังยืนยันผลส่วนนั้นไม่ได้

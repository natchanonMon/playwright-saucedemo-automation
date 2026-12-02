# Playwright E2E Test Automation (SauceDemo)
โปรเจกต์ทดสอบ End-to-End (E2E) Web UI อัตโนมัติด้วย **Playwright (TypeScript)** รองรับการรันแบบ Cross-Browser (Chromium, Firefox, WebKit) และเชื่อมต่อกับ **GitHub Actions CI/CD**

## ขอบเขตการทดสอบ (Test Coverage)
- **TC01 - Valid Login:** ทดสอบล็อคอินสำเร็จด้วยผู้ใช้งานที่มีข้อมูลอยู่ในระบบ
- **TC02 - Locked Out User (Negative Test):** ทดสอบล็อคอินด้วยผู้ใช้งานที่ถูกล็อคอยู่ในระบบห
- **TC03 - End-to-End Checkout Flow:** ทดสอบซื้อสินค้าลงตะกร้าจนจบขั้นตอน Checkout!'

## วิธีรันการทดสอบในเครื่อง (Local Execution)
```bash
npm install
npx playwright install
npx playwright test

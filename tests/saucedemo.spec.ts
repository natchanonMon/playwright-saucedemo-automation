import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    // เปิดหน้าเว็บ SauceDemo
    await page.goto('https://www.saucedemo.com/');
});


test('TC01 - ล็อคอินสำเร็จด้วยผู้ใช้งานที่มีข้อมูลอยู่ในระบบ', async ({ page }) => {

    // 1. กรอก Username และ Password
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // 2. คลิกปุ่ม Login
    await page.locator('[data-test="login-button"]').click();

    // 3. ตรวจสอบผลลัพธ์ว่า URL เปลี่ยนไปหน้า inventory และเห็นคำว่า Products
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
});

test('TC02 - ล็อคอินด้วยผู้ใช้งานที่ถูกล็อคอยู่ในระบบ', async ({ page }) => {

    // 1. กรอก Username และ Password ผู้ใช้งานที่ถูกล็อคอยู่ในระบบ
    await page.locator('[data-test="username"]').fill('locked_out_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // 2. คลิกปุ่ม Login
    await page.locator('[data-test="login-button"]').click();

    // 3. ตรวจสอบว่ามีข้อความแจ้งเตือน Error แสดงขึ้นมา
    await expect(page.locator('[data-test="error"]')).toContainText('Sorry, this user has been locked out.');
});


test('TC03 - ซื้อสินค้าลงตะกร้าจนจบขั้นตอน Checkout!', async ({ page }) => {

    // 1. กรอก Username และ Password 
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // 2. คลิกปุ่ม Login
    await page.locator('[data-test="login-button"]').click();

    // 3. ตรวจสอบผลลัพธ์ว่า URL เปลี่ยนไปหน้า inventory และเห็นคำว่า Products
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');

    // 4. เพิ่มสินค้า Sauce Labs Backpack ลงในตะกร้า 1 ชิ้น
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    // เช็กว่าเลขตะกร้าขึ้นเป็น "1" แล้วค่อยคลิกไปหน้าตะกร้า
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

    // 5. คลิกที่ไอคอนตะกร้าสินค้า
    await page.locator('[data-test="shopping-cart-link"]').click();

    // 6. ตรวจสอบผลลัพธ์ว่า URL เปลี่ยนไปหน้า cart และเห็นสินค้า Sauce Labs Backpack
    await expect(page).toHaveURL(/.*cart.html/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Your Cart');
    await expect(page.locator('[data-test="cart-list"]').locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');

    // 7. คลิกปุ่ม Checkout
    await page.locator('[data-test="checkout"]').click();

    // 8. ตรวจสอบผลลัพธ์ว่า URL เปลี่ยนไปหน้า checkout-step-one และเห็นคำว่า Checkout: Your Information
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Your Information');

    // 9. กรอกข้อมูล First Name, Last Name และ Postal Code
    await page.locator('[data-test="firstName"]').fill('Natchanon');
    await page.locator('[data-test="lastName"]').fill('QA');
    await page.locator('[data-test="postalCode"]').fill('11000');
    
    // 10. คลิกปุ่ม Continue
    await page.locator('[data-test="continue"]').click();

    // 11. ตรวจสอบผลลัพธ์ว่า URL เปลี่ยนไปหน้า checkout-step-two และเห็นคำว่า Checkout: Overview
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Overview');

    // 12. คลิกปุ่ม Finish
    await page.locator('[data-test="finish"]').click();

    // 13. ตรวจสอบผลลัพธ์ว่า URL เปลี่ยนไปหน้า checkout-complete และเห็นคำว่า Checkout: Complete!
    await expect(page).toHaveURL(/.*checkout-complete.html/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Complete!');
    await expect(page.locator('[data-test="checkout-complete-container"]')).toContainText('Your order has been dispatched, and will arrive just as fast as the pony can get there!');
});
import { test, expect } from '@playwright/test';

// ─────────────────────────────────────────────
// 1. page.on('load') - fires when the page fully loads
// ─────────────────────────────────────────────
test('listen - page load event', async ({ page }) => {

    // Register the event listener BEFORE navigating
    page.on('load', () => {
        console.log('✅ page "load" event fired! URL:', page.url());
    });

    await page.goto('https://www.saucedemo.com');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // After clicking login, the page navigates - load event fires again
    await page.waitForLoadState('load');
    console.log('Current URL after login:', page.url());
    expect(page.url()).toContain('inventory.html');
});

// ─────────────────────────────────────────────
// 2. page.on('domcontentloaded') - fires when HTML is parsed
// ─────────────────────────────────────────────
test('listen - domcontentloaded event', async ({ page }) => {

    // Fires as soon as the HTML document is parsed
    // (before images, stylesheets etc. are loaded)
    page.on('domcontentloaded', () => {
        console.log('✅ "domcontentloaded" event fired! URL:', page.url());
    });

    await page.goto('https://www.saucedemo.com');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toContain('inventory.html');
});

// ─────────────────────────────────────────────
// 3. page.on('framenavigated') - fires when any frame navigates
// ─────────────────────────────────────────────
test('listen - framenavigated event', async ({ page }) => {

    // Fires every time the main frame or any iframe navigates to a new URL
    page.on('framenavigated', (frame) => {
        console.log('✅ "framenavigated" event fired! Frame URL:', frame.url());
    });

    await page.goto('https://www.saucedemo.com');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await page.waitForLoadState('load');
    expect(page.url()).toContain('inventory.html');
});

// ─────────────────────────────────────────────
// 4. page.waitForNavigation() - waits for navigation after an action
// ─────────────────────────────────────────────
test('waitForNavigation - after login click', async ({ page }) => {

    await page.goto('https://www.saucedemo.com');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');

    // Use Promise.all to click and wait for navigation simultaneously
    // This prevents a race condition where click fires before listener is ready
    await Promise.all([
        page.waitForNavigation({ waitUntil: 'load' }), // wait for navigation
        page.locator('#login-button').click()           // trigger the navigation
    ]);

    console.log('✅ Navigation complete! Current URL:', page.url());
    expect(page.url()).toContain('inventory.html');
});

// ─────────────────────────────────────────────
// 5. page.waitForURL() - waits until URL matches a pattern
// ─────────────────────────────────────────────
test('waitForURL - wait until URL matches', async ({ page }) => {

    await page.goto('https://www.saucedemo.com');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Waits until the page URL contains 'inventory.html'
    await page.waitForURL('**/inventory.html');
    console.log('✅ URL matched! Current URL:', page.url());
    expect(page.url()).toContain('inventory.html');
});

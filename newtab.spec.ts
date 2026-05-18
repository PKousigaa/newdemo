import { test, expect } from '@playwright/test';

test('clicking a button opens a new tab', async ({ page, context }) => {

    // Navigate to saucedemo and login
    await page.goto('https://www.saucedemo.com');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Navigate to a page that has a link/button opening a new tab
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Wait for the new tab/page event and click the link that opens it
    const [newTab] = await Promise.all([
        context.waitForEvent('page'),                              // wait for new tab to open
        page.getByRole('link', { name: 'Open New Tab' }).click()  // click the link that opens a new tab
    ]);

    // Wait for the new tab to fully load
    await newTab.waitForLoadState('load');
    console.log('New tab URL:', newTab.url());

    // Verify the URL of the new tab
    expect(newTab.url()).toContain('testautomationpractice.blogspot.com');

    // Close the new tab
    await newTab.close();
    console.log('New tab closed successfully');

    // Verify we are back on the original page
    console.log('Back on original page:', page.url());
    expect(page.url()).toContain('testautomationpractice.blogspot.com');
});

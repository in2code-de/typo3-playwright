"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.backendLogin = backendLogin;
exports.createBackendLoginSetup = createBackendLoginSetup;
const test_1 = require("@playwright/test");
/**
 * Log in to the TYPO3 backend.
 * Checks if already logged in (by looking for .scaffold-header) and skips login if so.
 *
 * @param page - Playwright Page instance
 * @param config - TYPO3 test configuration
 * @param options - Optional overrides for URL and credentials
 */
async function backendLogin(page, config, options) {
    const url = options?.url || config.backendUrl;
    const username = options?.username || config.login.backend?.username || 'admin';
    const password = options?.password || config.login.backend?.password || 'password';
    await page.goto(url);
    await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => { });
    const isLoggedIn = await page.locator('.scaffold-header')
        .isVisible({ timeout: 2000 })
        .catch(() => false);
    if (!isLoggedIn) {
        await page.getByLabel('Username').fill(username);
        await page.getByLabel('Password').fill(password);
        await page.getByRole('button', { name: 'Login' }).click();
        await page.waitForLoadState('networkidle');
        await (0, test_1.expect)(page.locator('.scaffold-header')).toBeVisible({ timeout: 15000 });
    }
}
/**
 * Create a global setup function that logs in to the TYPO3 backend and saves storageState.
 * Use this in your global.setup.ts project.
 *
 * @param config - TYPO3 test configuration
 * @param storageStatePath - Path to save the authentication state
 * @returns An async function suitable for Playwright's setup test
 */
function createBackendLoginSetup(config, storageStatePath) {
    return async (page) => {
        await backendLogin(page, config);
        await page.context().storageState({ path: storageStatePath });
    };
}
//# sourceMappingURL=backend-login.helper.js.map
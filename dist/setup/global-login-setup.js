"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createGlobalLoginSetup = createGlobalLoginSetup;
const backend_login_helper_1 = require("../helpers/backend-login.helper");
/**
 * Create a reusable global setup function for TYPO3 backend login.
 * Logs in and saves the storageState for reuse across all tests.
 *
 * Usage in global.setup.ts:
 * ```typescript
 * import { test as setup } from '@playwright/test';
 * import { createGlobalLoginSetup } from '@in2code/typo3-playwright/setup';
 *
 * const performLogin = createGlobalLoginSetup(config, 'Tests/Playwright/.auth/login.json');
 *
 * setup('authenticate', async ({ page }) => {
 *   await performLogin(page);
 * });
 * ```
 */
function createGlobalLoginSetup(config, storageStatePath) {
    return async (page) => {
        console.log('Authenticating as admin...');
        await (0, backend_login_helper_1.backendLogin)(page, config);
        await page.context().storageState({ path: storageStatePath });
        console.log('Authentication state saved to', storageStatePath);
    };
}
//# sourceMappingURL=global-login-setup.js.map
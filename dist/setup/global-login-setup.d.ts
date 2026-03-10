import { Page } from '@playwright/test';
import { Typo3TestConfig } from '../types';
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
export declare function createGlobalLoginSetup(config: Typo3TestConfig, storageStatePath: string): (page: Page) => Promise<void>;
//# sourceMappingURL=global-login-setup.d.ts.map
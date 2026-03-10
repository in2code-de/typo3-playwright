import { Page } from '@playwright/test';
import { Typo3TestConfig } from '../types';
/**
 * Log in to the TYPO3 backend.
 * Checks if already logged in (by looking for .scaffold-header) and skips login if so.
 *
 * @param page - Playwright Page instance
 * @param config - TYPO3 test configuration
 * @param options - Optional overrides for URL and credentials
 */
export declare function backendLogin(page: Page, config: Typo3TestConfig, options?: {
    url?: string;
    username?: string;
    password?: string;
}): Promise<void>;
/**
 * Create a global setup function that logs in to the TYPO3 backend and saves storageState.
 * Use this in your global.setup.ts project.
 *
 * @param config - TYPO3 test configuration
 * @param storageStatePath - Path to save the authentication state
 * @returns An async function suitable for Playwright's setup test
 */
export declare function createBackendLoginSetup(config: Typo3TestConfig, storageStatePath: string): (page: Page) => Promise<void>;
//# sourceMappingURL=backend-login.helper.d.ts.map
import { Page } from '@playwright/test';
import { Typo3TestConfig, FrontendLoginOptions } from '../types';
/**
 * Create a frontend login helper with project-specific selectors.
 *
 * Usage:
 * ```typescript
 * const frontendLogin = createFrontendLogin(config, {
 *   loginUrl: '/login',
 *   usernameSelector: '[name="user"]',
 *   passwordSelector: '[name="pass"]',
 *   submitSelector: 'button:has-text("Login")',
 * });
 * await frontendLogin.loginAs(page, 'user@example.com', 'password');
 * ```
 */
export declare function createFrontendLogin(config: Typo3TestConfig, options: FrontendLoginOptions): {
    /**
     * Log in with specific credentials.
     */
    loginAs(page: Page, username: string, password: string): Promise<void>;
    /**
     * Log in using the default frontend credentials from config.
     */
    login(page: Page): Promise<void>;
    /**
     * Log out from the frontend.
     */
    logout(page: Page): Promise<void>;
};
//# sourceMappingURL=frontend-login.helper.d.ts.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createFrontendLogin = createFrontendLogin;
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
function createFrontendLogin(config, options) {
    return {
        /**
         * Log in with specific credentials.
         */
        async loginAs(page, username, password) {
            await page.context().clearCookies();
            await page.goto(options.loginUrl);
            await page.waitForSelector(options.usernameSelector, { state: 'visible', timeout: 5000 });
            await page.fill(options.usernameSelector, username);
            await page.fill(options.passwordSelector, password);
            await page.click(options.submitSelector);
            await page.waitForLoadState('networkidle');
        },
        /**
         * Log in using the default frontend credentials from config.
         */
        async login(page) {
            const username = config.login.frontend?.username;
            const password = config.login.frontend?.password;
            if (!username || !password) {
                throw new Error('Frontend login credentials not configured. Set config.login.frontend.');
            }
            await this.loginAs(page, username, password);
        },
        /**
         * Log out from the frontend.
         */
        async logout(page) {
            if (options.logoutUrl) {
                await page.goto(options.logoutUrl);
                await page.waitForLoadState('networkidle');
            }
            else if (options.logoutSelector) {
                const logoutLink = page.locator(options.logoutSelector);
                if (await logoutLink.isVisible({ timeout: 2000 }).catch(() => false)) {
                    await logoutLink.click();
                    await page.waitForLoadState('networkidle');
                }
            }
            else {
                await page.context().clearCookies();
            }
        },
    };
}
//# sourceMappingURL=frontend-login.helper.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BackendPage = void 0;
const test_1 = require("@playwright/test");
const backend_login_helper_1 = require("../helpers/backend-login.helper");
/**
 * TYPO3 Backend Page Object.
 * Provides navigation helpers for TYPO3 backend modules, page tree, and content iframe.
 *
 * Usage:
 * ```typescript
 * const backend = new BackendPage(page, config);
 * await backend.login();
 * await backend.gotoModule('Page');
 * await backend.searchInPageTreeAndSelectFirstOccurrence('Home');
 * const heading = backend.contentFrame.locator('h1');
 * ```
 */
class BackendPage {
    constructor(page, config) {
        this.page = page;
        this.config = config;
        this.moduleNavigation = this.page.locator('#modulemenu');
        this.contentFrame = this.page.frameLocator('#typo3-contentIframe');
    }
    /**
     * Login to TYPO3 backend if not already logged in.
     * @param backendUrl Optional URL override (defaults to config.backendUrl)
     */
    async login(backendUrl) {
        await (0, backend_login_helper_1.backendLogin)(this.page, this.config, { url: backendUrl });
    }
    /**
     * Navigate to a TYPO3 backend module by its title attribute.
     * @param moduleName The title of the module link (e.g., 'Page', 'Publish Overview')
     */
    async gotoModule(moduleName) {
        const moduleLink = this.page.locator(`#modulemenu a.modulemenu-action[title="${moduleName}"]`);
        await moduleLink.click();
        // Wait for iframe to be visible
        await (0, test_1.expect)(this.page.locator('iframe#typo3-contentIframe')).toBeVisible({ timeout: 15000 });
        // Wait for module to be loaded (indicated by active class)
        await (0, test_1.expect)(moduleLink).toHaveClass(/modulemenu-action-active/, { timeout: 10000 });
        // Wait for network idle
        await this.page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => { });
        // Wait for iframe content to settle
        await this.page.waitForTimeout(1000);
        // Second network idle to catch secondary requests
        await this.page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => { });
    }
    /**
     * Search for a page in the page tree and select the first occurrence.
     * @param searchText The text to search for
     */
    async searchInPageTreeAndSelectFirstOccurrence(searchText) {
        const pageTree = this.page.locator('.scaffold-content-navigation-component');
        await (0, test_1.expect)(pageTree).toBeVisible({ timeout: 10000 });
        const searchInput = this.page.locator('input[placeholder="Enter search term"]');
        await (0, test_1.expect)(searchInput).toBeVisible({ timeout: 10000 });
        await searchInput.clear();
        await searchInput.fill(searchText);
        await searchInput.press('Enter');
        await this.page.waitForTimeout(800);
        await this.page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => { });
        const treeItems = this.page.locator('[role="treeitem"]');
        const matchingTreeItems = treeItems.filter({ hasText: searchText });
        const count = await matchingTreeItems.count();
        if (count === 0) {
            throw new Error(`No page tree nodes found matching "${searchText}"`);
        }
        const firstTreeItem = matchingTreeItems.first();
        await (0, test_1.expect)(firstTreeItem).toBeVisible({ timeout: 10000 });
        await firstTreeItem.waitFor({ state: 'visible', timeout: 5000 });
        await this.page.waitForTimeout(500);
        const clickableElement = firstTreeItem.locator('.node-contentlabel').first();
        await (0, test_1.expect)(clickableElement).toBeVisible({ timeout: 5000 });
        await clickableElement.scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(300);
        await clickableElement.click({ force: true });
        await this.page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => { });
        await this.page.waitForTimeout(1500);
    }
}
exports.BackendPage = BackendPage;
//# sourceMappingURL=backend-page.js.map
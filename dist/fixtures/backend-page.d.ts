import { Page, FrameLocator, Locator } from '@playwright/test';
import { Typo3TestConfig } from '../types';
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
export declare class BackendPage {
    readonly page: Page;
    readonly config: Typo3TestConfig;
    readonly moduleNavigation: Locator;
    readonly contentFrame: FrameLocator;
    constructor(page: Page, config: Typo3TestConfig);
    /**
     * Login to TYPO3 backend if not already logged in.
     * @param backendUrl Optional URL override (defaults to config.backendUrl)
     */
    login(backendUrl?: string): Promise<void>;
    /**
     * Navigate to a TYPO3 backend module by its title attribute.
     * @param moduleName The title of the module link (e.g., 'Page', 'Publish Overview')
     */
    gotoModule(moduleName: string): Promise<void>;
    /**
     * Search for a page in the page tree and select the first occurrence.
     * @param searchText The text to search for
     */
    searchInPageTreeAndSelectFirstOccurrence(searchText: string): Promise<void>;
}
//# sourceMappingURL=backend-page.d.ts.map
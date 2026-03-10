"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBackendTest = createBackendTest;
const test_1 = require("@playwright/test");
const backend_page_1 = require("./backend-page");
/**
 * Create an extended Playwright test with the `backend` fixture.
 * The `backend` fixture provides a BackendPage instance bound to the given config.
 *
 * Usage:
 * ```typescript
 * import { createBackendTest } from '@in2code/typo3-playwright/fixtures';
 *
 * const config = createConfig({ backendUrl: 'https://local.example.de/typo3/' });
 * export const { test, expect } = createBackendTest(config);
 * ```
 */
function createBackendTest(config) {
    const test = test_1.test.extend({
        backend: async ({ page }, use) => {
            const backend = new backend_page_1.BackendPage(page, config);
            await use(backend);
        },
    });
    return { test, expect: test_1.test.expect };
}
//# sourceMappingURL=setup-fixtures.js.map
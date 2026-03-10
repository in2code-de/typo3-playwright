import { BackendPage } from './backend-page';
import { Typo3TestConfig } from '../types';
export type BackendFixtures = {
    backend: BackendPage;
};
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
export declare function createBackendTest(config: Typo3TestConfig): {
    test: import("@playwright/test").TestType<import("@playwright/test").PlaywrightTestArgs & import("@playwright/test").PlaywrightTestOptions & BackendFixtures, import("@playwright/test").PlaywrightWorkerArgs & import("@playwright/test").PlaywrightWorkerOptions>;
    expect: import("@playwright/test").Expect<{}>;
};
//# sourceMappingURL=setup-fixtures.d.ts.map
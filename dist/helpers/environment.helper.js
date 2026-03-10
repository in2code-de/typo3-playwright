"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createEnvironment = createEnvironment;
const child_process_1 = require("child_process");
/**
 * Create an environment reset helper.
 *
 * Usage:
 * ```typescript
 * const env = createEnvironment({ command: 'make restore' });
 * await env.reset();
 * ```
 */
function createEnvironment(options) {
    return {
        /**
         * Reset the test environment (database, fileadmin, etc.).
         * Skips in CI mode if configured to do so.
         */
        async reset() {
            const skipInCi = options.skipInCi ?? true;
            if (skipInCi && process.env.CI === '1') {
                console.log('Skipping environment reset in CI/Docker mode.');
                console.log(`Ensure you have run "${options.command}" on the host before running tests.`);
                return;
            }
            const cwd = options.cwd || process.cwd();
            try {
                console.log(`Resetting environment (${options.command})...`);
                (0, child_process_1.execSync)(options.command, { cwd, stdio: 'inherit' });
                console.log('Environment reset complete.');
            }
            catch (error) {
                console.error('Failed to reset environment:', error);
                throw error;
            }
        },
    };
}
//# sourceMappingURL=environment.helper.js.map
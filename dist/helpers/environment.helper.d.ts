import { EnvironmentResetOptions } from '../types';
/**
 * Create an environment reset helper.
 *
 * Usage:
 * ```typescript
 * const env = createEnvironment({ command: 'make restore' });
 * await env.reset();
 * ```
 */
export declare function createEnvironment(options: EnvironmentResetOptions): {
    /**
     * Reset the test environment (database, fileadmin, etc.).
     * Skips in CI mode if configured to do so.
     */
    reset(): Promise<void>;
};
//# sourceMappingURL=environment.helper.d.ts.map
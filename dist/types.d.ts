/**
 * Configuration for TYPO3 backend login credentials.
 */
export interface BackendLoginCredentials {
    username: string;
    password: string;
}
/**
 * Configuration for TYPO3 frontend login credentials.
 */
export interface FrontendLoginCredentials {
    username: string;
    password: string;
}
/**
 * Configuration for frontend login form selectors.
 */
export interface FrontendLoginOptions {
    loginUrl: string;
    usernameSelector: string;
    passwordSelector: string;
    submitSelector: string;
    logoutSelector?: string;
    logoutUrl?: string;
}
/**
 * Database connection configuration.
 */
export interface DbConfig {
    host: string;
    port: number;
    user: string;
    password: string;
    database: string;
}
/**
 * Main configuration for TYPO3 Playwright tests.
 */
export interface Typo3TestConfig {
    /** Base URL of the TYPO3 instance (with trailing slash) */
    baseUrl: string;
    /** URL of the TYPO3 backend (e.g. https://example.com/typo3/) */
    backendUrl: string;
    /** Login credentials */
    login: {
        backend?: BackendLoginCredentials;
        frontend?: FrontendLoginCredentials;
    };
    /** Database configuration (optional, only needed for DB helpers) */
    db?: DbConfig;
    /** Path to the storageState file for backend auth */
    storageStatePath?: string;
}
/**
 * Options for environment reset.
 */
export interface EnvironmentResetOptions {
    /** Command to run for environment reset (e.g. 'make restore') */
    command: string;
    /** Working directory for the reset command */
    cwd?: string;
    /** Skip reset in CI mode */
    skipInCi?: boolean;
}
//# sourceMappingURL=types.d.ts.map
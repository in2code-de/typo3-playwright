"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createConfig = createConfig;
/**
 * Default backend login credentials.
 */
const defaultBackendLogin = {
    username: 'admin',
    password: 'password',
};
/**
 * Create a TYPO3 test configuration with sensible defaults.
 * All values can be overridden via environment variables or explicit config.
 */
function createConfig(overrides = {}) {
    const baseUrl = overrides.baseUrl
        || process.env.PLAYWRIGHT_BASE_URL
        || process.env.BASE_URL
        || 'https://localhost/';
    const backendUrl = overrides.backendUrl
        || process.env.PLAYWRIGHT_BACKEND_URL
        || `${baseUrl.replace(/\/$/, '')}/typo3/`;
    const config = {
        baseUrl,
        backendUrl,
        login: {
            backend: overrides.login?.backend ?? {
                username: process.env.TYPO3_BACKEND_ADMIN_USERNAME || defaultBackendLogin.username,
                password: process.env.TYPO3_BACKEND_ADMIN_PASSWORD || defaultBackendLogin.password,
            },
            frontend: overrides.login?.frontend,
        },
        storageStatePath: overrides.storageStatePath,
    };
    // Only include DB config if explicitly provided or env vars are set
    if (overrides.db || process.env.DB_HOST) {
        config.db = overrides.db ?? {
            host: process.env.DB_HOST || 'mysql',
            port: parseInt(process.env.DB_PORT || '3306', 10),
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || 'root',
            database: process.env.DB_NAME || 'testing',
        };
    }
    return config;
}
//# sourceMappingURL=config.js.map
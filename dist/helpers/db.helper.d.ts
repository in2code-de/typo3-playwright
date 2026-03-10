import { DbConfig } from '../types';
/**
 * Create a database helper with bound configuration.
 *
 * Usage:
 * ```typescript
 * const db = createDbHelper({
 *   host: 'mysql', port: 3306,
 *   user: 'app', password: 'app',
 *   database: 'testing',
 * });
 * await db.haveInDatabase('fe_users', { username: 'test' });
 * ```
 */
export declare function createDbHelper(config: DbConfig): {
    /**
     * Close the database connection pool.
     */
    closePool(): Promise<void>;
    /**
     * Restore the database from a SQL dump file.
     * Drops and recreates the database, then loads the dump.
     */
    restoreDatabase(dumpPath: string): Promise<void>;
    /**
     * Insert a record into a table and return the auto-increment ID.
     */
    haveInDatabase(table: string, data: Record<string, unknown>): Promise<number>;
    /**
     * Grab a single column value from the first matching row.
     */
    grabFromDatabase(table: string, column: string, criteria: Record<string, unknown>): Promise<any>;
    /**
     * Assert that at least one row exists matching criteria.
     */
    seeInDatabase(table: string, criteria: Record<string, unknown>): Promise<void>;
    /**
     * Assert that no row exists matching criteria.
     */
    dontSeeInDatabase(table: string, criteria: Record<string, unknown>): Promise<void>;
    /**
     * Update rows matching criteria with given data.
     */
    updateInDatabase(table: string, data: Record<string, unknown>, criteria: Record<string, unknown>): Promise<void>;
};
//# sourceMappingURL=db.helper.d.ts.map
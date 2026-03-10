"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createDbHelper = createDbHelper;
const promise_1 = __importDefault(require("mysql2/promise"));
const fs = __importStar(require("fs"));
let pool = null;
let currentConfig = null;
function getPool(config) {
    if (!pool || currentConfig !== config) {
        currentConfig = config;
        pool = promise_1.default.createPool({
            host: config.host,
            port: config.port,
            user: config.user,
            password: config.password,
            database: config.database,
            waitForConnections: true,
            connectionLimit: 5,
            queueLimit: 0,
            multipleStatements: true,
        });
    }
    return pool;
}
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
function createDbHelper(config) {
    return {
        /**
         * Close the database connection pool.
         */
        async closePool() {
            if (pool) {
                await pool.end();
                pool = null;
                currentConfig = null;
            }
        },
        /**
         * Restore the database from a SQL dump file.
         * Drops and recreates the database, then loads the dump.
         */
        async restoreDatabase(dumpPath) {
            // Close existing pool
            if (pool) {
                await pool.end();
                pool = null;
            }
            let connection;
            try {
                connection = await promise_1.default.createConnection({
                    host: config.host,
                    port: config.port,
                    user: config.user,
                    password: config.password,
                    multipleStatements: true,
                });
                console.log('[db] Dropping and recreating database...');
                await connection.query(`DROP DATABASE IF EXISTS \`${config.database}\``);
                await connection.query(`CREATE DATABASE \`${config.database}\``);
                await connection.query(`USE \`${config.database}\``);
                console.log('[db] Loading SQL dump...');
                const sql = fs.readFileSync(dumpPath, 'utf8');
                const cleanSql = sql
                    .replace(/\/\*!40\d{3}.*?\*\/;?/g, '')
                    .replace(/--.*$/gm, '')
                    .trim();
                await connection.query(cleanSql);
                console.log('[db] Database restored successfully.');
                // Clear MFA data
                try {
                    await connection.query(`UPDATE fe_users SET mfa = NULL WHERE mfa IS NOT NULL`);
                }
                catch {
                    // Column might not exist
                }
                await connection.end();
            }
            catch (e) {
                console.error('[db] Failed to restore database:', e.message);
                if (connection)
                    await connection.end();
                throw e;
            }
            pool = null;
        },
        /**
         * Insert a record into a table and return the auto-increment ID.
         */
        async haveInDatabase(table, data) {
            const p = getPool(config);
            const columns = Object.keys(data);
            const placeholders = columns.map(() => '?').join(', ');
            const values = columns.map(k => data[k]);
            const sql = `INSERT INTO \`${table}\` (${columns.map(c => `\`${c}\``).join(', ')}) VALUES (${placeholders})`;
            const [result] = await p.execute(sql, values);
            return result.insertId;
        },
        /**
         * Grab a single column value from the first matching row.
         */
        async grabFromDatabase(table, column, criteria) {
            const p = getPool(config);
            const where = buildWhere(criteria);
            const sql = `SELECT \`${column}\` FROM \`${table}\` WHERE ${where.clause} LIMIT 1`;
            const [rows] = await p.execute(sql, where.values);
            if (rows.length === 0) {
                throw new Error(`No record found in ${table} matching ${JSON.stringify(criteria)}`);
            }
            return rows[0][column];
        },
        /**
         * Assert that at least one row exists matching criteria.
         */
        async seeInDatabase(table, criteria) {
            const p = getPool(config);
            const where = buildWhere(criteria);
            const sql = `SELECT COUNT(*) as cnt FROM \`${table}\` WHERE ${where.clause}`;
            const [rows] = await p.execute(sql, where.values);
            const count = rows[0].cnt;
            if (count === 0) {
                throw new Error(`Expected to find record in ${table} matching ${JSON.stringify(criteria)}, but found none`);
            }
        },
        /**
         * Assert that no row exists matching criteria.
         */
        async dontSeeInDatabase(table, criteria) {
            const p = getPool(config);
            const where = buildWhere(criteria);
            const sql = `SELECT COUNT(*) as cnt FROM \`${table}\` WHERE ${where.clause}`;
            const [rows] = await p.execute(sql, where.values);
            const count = rows[0].cnt;
            if (count > 0) {
                throw new Error(`Expected NOT to find record in ${table} matching ${JSON.stringify(criteria)}, but found ${count}`);
            }
        },
        /**
         * Update rows matching criteria with given data.
         */
        async updateInDatabase(table, data, criteria) {
            const p = getPool(config);
            const setCols = Object.keys(data).map(k => `\`${k}\` = ?`).join(', ');
            const setVals = Object.values(data);
            const where = buildWhere(criteria);
            const sql = `UPDATE \`${table}\` SET ${setCols} WHERE ${where.clause}`;
            await p.execute(sql, [...setVals, ...where.values]);
        },
    };
}
function buildWhere(criteria) {
    const keys = Object.keys(criteria);
    if (keys.length === 0) {
        return { clause: '1=1', values: [] };
    }
    const clause = keys.map(k => `\`${k}\` = ?`).join(' AND ');
    const values = keys.map(k => criteria[k]);
    return { clause, values };
}
//# sourceMappingURL=db.helper.js.map
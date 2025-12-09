const { Pool } = require('pg');
const dotenv = require('dotenv').config();

// Prefer a full DATABASE_URL (postgres://user:pass@host:port/dbname)
const connectionString = process.env.DATABASE_URL || process.env.PG_CONNECTION_STRING || null;

const pool = new Pool({
    connectionString,
    // For external Postgres providers that require SSL (e.g., some managed DBs)
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

pool.on('connect', () => {
    console.log('Connected to Postgres database');
});

pool.on('error', (err) => {
    console.error('Unexpected error on idle Postgres client', err);
});

// Simple helper: convert MySQL-style `?` placeholders to Postgres `$1/$2` style
function convertQuestionMarks(text) {
    if (!text || text.indexOf('?') === -1) return text;
    let i = 0;
    return text.replace(/\?/g, () => {
        i += 1;
        return '$' + i;
    });
}

// Export a `query` function that supports callback style or promise style
function query(text, params, cb) {
    if (typeof params === 'function') {
        cb = params;
        params = [];
    }

    // If SQL uses `?` style placeholders, convert to $1, $2, ...
    if (typeof text === 'string' && text.indexOf('?') !== -1) {
        text = convertQuestionMarks(text);
    }

    const exec = pool.query(text, params);

    if (typeof cb === 'function') {
        exec.then((res) => cb(null, res)).catch((err) => cb(err));
        return;
    }

    return exec; // returns a Promise
}

module.exports = {
    query,
    pool,
};
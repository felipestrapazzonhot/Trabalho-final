const Database = require('better-sqlite3');
const path = require('node:path');

const dbPath = path.resolve(
    __dirname,'../../../database/banco.db'
);

const db = new Database(dbPath, {
    fileMustExist: true
});

db.pragma('foreign_keys = ON');

module.exports = db;
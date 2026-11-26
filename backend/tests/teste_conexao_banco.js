const db = require('../src/config/database.js');

const empresas = db.prepare(
    'SELECT * FROM empresas'
).all();

console.log(empresas);
const {Pool} = require ('pg');
const pool = new Pool({
    user:'empelado',
    host:'loacalhost',
    database: 'finanzas_hack',
    password: 'empleados123',
    port: 5432
});
module.exports =pool; 
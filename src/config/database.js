
const mysql = require('mysql2')

require('dotenv').config()

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,//maximo de connection
    queueLimit: 0// maximo de quers
})

module.exports = pool //Comando que cria a conexao de fato com todas as informações sensíveis

// Crea las tablas y el administrador inicial. Se puede correr más de una vez.
require('dotenv').config();
const fs = require('node:fs');
const path = require('node:path');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const { dbOptions, adminFromEnv } = require('../config/env');

async function setup() {
    const connection = await mysql.createConnection({
        ...dbOptions(process.env),
        multipleStatements: true
    });

    try {
        const schema = fs.readFileSync(path.join(__dirname, '../database/schema.sql'), 'utf8');
        await connection.query(schema);

        await connection.query(
            "INSERT IGNORE INTO configuracion (id, nombre_empresa, moneda) VALUES (1, 'Préstamos Pro', 'S/')"
        );

        const [admins] = await connection.query("SELECT id FROM usuarios WHERE rol = 'admin' LIMIT 1");
        if (admins.length === 0) {
            const { email, password } = adminFromEnv(process.env);
            const hash = await bcrypt.hash(password, 10);
            await connection.query(
                "INSERT INTO usuarios (nombre_completo, email, password, rol, estado) VALUES ('Administrador', ?, ?, 'admin', 1)",
                [email, hash]
            );
            console.log('Usuario administrador creado.');
        }

        console.log('Base de datos lista.');
    } finally {
        await connection.end();
    }
}

setup().catch((error) => {
    console.error('Error preparando la base de datos:', error.message);
    process.exit(1);
});

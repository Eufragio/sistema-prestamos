const crypto = require('node:crypto');

// En producción el secreto es obligatorio; en local se genera uno por arranque
function sessionSecret(env) {
    if (env.SESSION_SECRET) return env.SESSION_SECRET;
    if (env.NODE_ENV === 'production') {
        throw new Error('Falta SESSION_SECRET');
    }
    return crypto.randomBytes(32).toString('hex');
}

function dbOptions(env) {
    const options = {
        host: env.DB_HOST,
        user: env.DB_USER,
        password: env.DB_PASSWORD,
        database: env.DB_NAME,
        port: env.DB_PORT
    };
    if (env.DB_SSL === 'true') {
        options.ssl = { minVersion: 'TLSv1.2', rejectUnauthorized: true };
    }
    return options;
}

function adminFromEnv(env) {
    const password = env.ADMIN_PASSWORD;
    if (!password || password.length < 8) {
        throw new Error('ADMIN_PASSWORD es obligatorio (mínimo 8 caracteres)');
    }
    return { email: env.ADMIN_EMAIL || 'admin@sistema.com', password };
}

// El backup expone toda la base: apagado salvo que se pida
function backupEnabled(env) {
    return env.ENABLE_BACKUP === 'true';
}

module.exports = { sessionSecret, dbOptions, adminFromEnv, backupEnabled };

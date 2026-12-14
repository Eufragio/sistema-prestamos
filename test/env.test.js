const test = require('node:test');
const assert = require('node:assert');
const { sessionSecret, dbOptions, adminFromEnv, backupEnabled } = require('../config/env');

test('sessionSecret usa SESSION_SECRET cuando está definido', () => {
    assert.strictEqual(sessionSecret({ SESSION_SECRET: 'abc' }), 'abc');
});

test('sessionSecret es obligatorio en producción', () => {
    assert.throws(() => sessionSecret({ NODE_ENV: 'production' }), /SESSION_SECRET/);
});

test('sessionSecret sin definir en local genera uno aleatorio', () => {
    const uno = sessionSecret({});
    assert.ok(uno.length >= 32);
    assert.notStrictEqual(uno, sessionSecret({}));
});

test('dbOptions no usa SSL por defecto', () => {
    assert.strictEqual(dbOptions({ DB_HOST: 'localhost' }).ssl, undefined);
});

test('dbOptions activa SSL verificado con DB_SSL=true', () => {
    assert.deepStrictEqual(dbOptions({ DB_SSL: 'true' }).ssl, {
        minVersion: 'TLSv1.2',
        rejectUnauthorized: true
    });
});

test('adminFromEnv exige una contraseña de al menos 8 caracteres', () => {
    assert.throws(() => adminFromEnv({}), /ADMIN_PASSWORD/);
    assert.throws(() => adminFromEnv({ ADMIN_PASSWORD: '1234567' }), /ADMIN_PASSWORD/);
});

test('adminFromEnv devuelve email por defecto y la contraseña dada', () => {
    assert.deepStrictEqual(adminFromEnv({ ADMIN_PASSWORD: 'x'.repeat(8) }), {
        email: 'admin@sistema.com',
        password: 'x'.repeat(8)
    });
});

test('backupEnabled solo con ENABLE_BACKUP=true', () => {
    assert.strictEqual(backupEnabled({}), false);
    assert.strictEqual(backupEnabled({ ENABLE_BACKUP: 'true' }), true);
});

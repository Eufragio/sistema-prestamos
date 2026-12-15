const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const ejs = require('ejs');

const vista = (nombre) => path.join(__dirname, '..', 'views', nombre);

test('acerca: muestra autor y los 4 contactos', async () => {
    const html = await ejs.renderFile(vista('acerca.ejs'), {});
    assert.match(html, /Marco Eufragio/);
    assert.match(html, /linkedin\.com\/in\/marco-eufragio/);
    assert.match(html, /eufragio\.github\.io/);
    assert.match(html, /mailto:eufragio\.marco@gmail\.com/);
    assert.match(html, /wa\.me\/50432456344/);
});

test('acerca: vuelve al login', async () => {
    const html = await ejs.renderFile(vista('acerca.ejs'), {});
    assert.match(html, /href="\/auth\/login"/);
});

test('login: enlaza a Acerca de', async () => {
    const html = await ejs.renderFile(vista('login.ejs'), { mensajeError: '' });
    assert.match(html, /href="\/auth\/acerca"/);
});

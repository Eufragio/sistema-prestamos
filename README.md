# Sistema de Préstamos y Cobranzas

Aplicación web para administrar préstamos, cobros, empeños y ahorros de una financiera pequeña.

**Demo:** https://sistema-prestamos-ki7j.onrender.com (plan gratuito: la primera visita puede tardar cerca de un minuto). El acceso requiere usuario.

## Funcionalidades

- Clientes con foto y perfil
- Préstamos con cronograma de cuotas y control de vencidos
- Registro de pagos
- Empeños y cuentas de ahorro
- Caja, gastos y bitácora de auditoría
- Simulador de préstamos
- Reportes en PDF (contrato, ticket, cronograma, estado de cuenta) y Excel
- Usuarios con rol `admin` o `empleado`
- Avisos por correo (opcional)

## Stack

Node.js, Express 5, EJS y MySQL (compatible con TiDB).

## Instalación local

Requisitos: Node.js 18 o superior y un servidor MySQL 8 o TiDB.

1. Instalá las dependencias:

   ```bash
   npm ci
   ```

2. Creá una base de datos vacía.
3. Creá un archivo `.env` en la raíz con las variables de la tabla.
4. Creá las tablas y el usuario administrador:

   ```bash
   npm run setup
   ```

5. Arrancá la aplicación y abrí http://localhost:3000:

   ```bash
   npm start
   ```

## Variables de entorno

| Variable | Obligatoria | Descripción |
|---|---|---|
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | Sí | Conexión a la base de datos |
| `DB_SSL` | No | `true` si el proveedor exige SSL (por ejemplo, TiDB Cloud) |
| `SESSION_SECRET` | En producción | Secreto para firmar la sesión |
| `ADMIN_PASSWORD` | Para el primer `setup` | Contraseña del administrador (mínimo 8 caracteres) |
| `ADMIN_EMAIL` | No | Correo del administrador. Por defecto `admin@sistema.com` |
| `ENABLE_BACKUP` | No | `true` habilita la descarga de respaldos (requiere `mysqldump`) |
| `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS` | No | Envío de correos por SMTP seguro |
| `PORT` | No | Puerto del servidor. Por defecto `3000` |

## Despliegue en Render

- **Build command:** `npm ci --omit=dev`
- **Start command:** `npm run setup && npm start`
- Definí `NODE_ENV=production` y las variables anteriores.

En una demo pública, dejá sin definir las variables `EMAIL_*` y `ENABLE_BACKUP`.

En el plan gratuito, los archivos subidos (fotos y logo) se pierden cuando el servicio se reinicia.

## Tests

```bash
npm test
```

Cubren la configuración por variables de entorno.

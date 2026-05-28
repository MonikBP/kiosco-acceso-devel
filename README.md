# Reto. Kiosco de Acceso - Prueba Técnica

## Descripción del proyecto

Este proyecto consiste en el desarrollo de un Kiosco de Acceso, donde los usuarios ingresan su código de afiliado para validar si tienen permiso de entrada.

La aplicación está compuesta por un backend desarrollado con Node.js y Express, una base de datos PostgreSQL y un frontend en Angular. El flujo principal permite verificar si el código ingresado pertenece a un miembro existente y activo, registrar cada intento de acceso y mostrar una respuesta visual clara al usuario según el resultado de la validación.

## Tecnologías empleadas en el desarrollo

### Backend

* Node.js
* Express
* PostgreSQL
* pg
* dotenv
* cors
* nodemon

### Frontend

* Angular
* TypeScript
* RxJS
* HTML
* CSS

### Base de datos

* PostgreSQL

## Estructura del proyecto

```txt
kiosco_acceso_devel/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js 
│   │   ├── controllers/
│   │   │   └── checkIn.controller.js
│   │   ├── repositories/
│   │   │   ├── accessLog.repository.js
│   │   │   └── member.repository.js
│   │   ├── routes/
│   │   │   └── checkIn.routes.js
│   │   └── app.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── src/
│   │   └── app/
│   │       ├── services/
│   │       │   └── check-in.service.ts
│   │       ├── app.component.ts
│   │       ├── app.component.html
│   │       ├── app.component.css
│   │       └── app.config.ts
│   ├── package.json
│   └── package-lock.json
│
├── database.sql
└── README.md
```

## Instrucciones para configurar la base de datos

1. Abrir una terminal y conectarse a PostgreSQL:

```bash
psql -U postgres
```

2. Ejecutar el script incluido en el archivo `database.sql`.

También puede ejecutarse desde la terminal con:

```bash
psql -U postgres -f database.sql
```

El script crea la base de datos `kiosco_acceso_devel`, las tablas `members` y `access_logs`, y agrega registros de prueba para la tabla `members`.

> Nota: si la base de datos `kiosco_acceso_devel` ya existe, PostgreSQL puede mostrar un error al ejecutar `CREATE DATABASE`. En ese caso, se puede eliminar la base existente o ejecutar manualmente las sentencias de creación de tablas dentro de la base ya creada.

## Configuración del backend

1. Entrar a la carpeta del backend:

```bash
cd backend
```

2. Instalar dependencias:

```bash
npm install
```

3. Crear el archivo `.env` tomando como referencia el archivo `.env.example`:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=contraseña
DB_NAME=kiosco_acceso_devel
```

4. Levantar el backend en modo desarrollo:

```bash
npm run dev
```

El backend quedará disponible en:

```txt
http://localhost:3000
```

También puede ejecutarse con:

```bash
npm start
```

## Configuración del frontend

1. Entrar a la carpeta del frontend:

```bash
cd frontend
```

2. Instalar dependencias:

```bash
npm install
```

3. Levantar la aplicación Angular:

```bash
ng serve
```

El frontend quedará disponible en:

```txt
http://localhost:4200
```

## Endpoint principal

### POST `/api/check-in`

Permite validar el código de acceso de un miembro y registrar el intento de entrada.

URL local:

```txt
http://localhost:3000/api/check-in
```

### Body de ejemplo

```json
{
  "access_code": "1234"
}
```

### Ejemplo de respuesta de acceso concedido

```json
{
  "success": true,
  "message": "Acceso concedido",
  "member": {
    "id": 1,
    "name": "Ana Martínez"
  },
  "log": {
    "id": 1,
    "member_id": 1,
    "timestamp": "2026-05-27T18:59:31.709Z",
    "result": "concedido"
  }
}
```

### Ejemplo de respuesta de acceso denegado

```json
{
  "success": false,
  "message": "Acceso denegado o código inválido"
}
```

## Códigos de prueba

```txt
1234 → Acceso concedido
5678 → Acceso denegado, miembro inactivo
9876 → Acceso concedido
0000 → Acceso denegado, código inexistente
```

## Funcionamiento general

1. El usuario ingresa su código de afiliado en la pantalla del kiosco.
2. Angular envía una petición HTTP al backend.
3. El backend busca el código en la tabla `members`.
4. Si el miembro existe y está activo, el acceso se concede.
5. Si el miembro no existe o está inactivo, el acceso se deniega.
6. Cada intento se registra en la tabla `access_logs`, sin importar si fue concedido o denegado.
7. El frontend muestra un mensaje visual:

   * Verde para acceso concedido.
   * Rojo para acceso denegado.
8. Después de 3 segundos, la pantalla limpia el código y el mensaje para quedar lista para el siguiente usuario.

## Control de concurrencia en frontend

Para evitar múltiples peticiones cuando el usuario presiona varias veces el botón de ingreso, el componente utiliza una bandera `isLoading`.

Mientras la petición está en proceso:

* El botón queda deshabilitado.
* El input queda deshabilitado.
* El texto del botón cambia a `Validando...`.

Cuando la petición finaliza, se muestra el resultado y posteriormente se limpia la pantalla después de 3 segundos.

## Pruebas realizadas

Se realizaron pruebas desde Insomnia y desde la interfaz desarrollada en Angular con los códigos configurados en la base de datos.

Casos probados:

```txt
1234 - Acceso concedido
5678 - Acceso denegado por miembro inactivo
0000 - Acceso denegado por código inexistente
9876 - Acceso concedido
```

También se verificó en PostgreSQL que cada intento quedara registrado en la tabla `access_logs`, incluyendo los accesos concedidos y denegados.

## Scripts principales

### Backend

```bash
npm run dev
```

Ejecuta el backend en modo desarrollo con `nodemon`.

```bash
npm start
```

Ejecuta el backend usando Node.js.

### Frontend

```bash
ng serve
```

Levanta la aplicación Angular en modo desarrollo.

```bash
ng build
```

Compila la aplicación Angular para validar que no existan errores de construcción.



## Pregunta teórica: El Plus de IA

Para implementar un agente de IA local que analice los registros de `access_logs`, diseñaría una arquitectura separada del flujo principal del kiosco. La idea principal sería que el endpoint `POST /api/check-in` mantenga una responsabilidad concreta: validar el código de acceso, guardar el intento en PostgreSQL y responder al cliente lo más rápido posible.

Este endpoint sería parte del camino crítico de la aplicación, porque es el flujo que usa directamente la persona en el kiosco. Por esa razón, no debería ejecutar análisis de IA dentro de la misma petición. Si el análisis se hiciera en ese momento, podría aumentar el tiempo de respuesta y afectar la experiencia del usuario. En su lugar, usaría un proceso independiente que se ejecute en la consola del servidor local. Este proceso podría funcionar como un worker en Node.js, encargado de revisar los registros de acceso de forma periódica, por ejemplo cada minuto o cada cinco minutos. Así, el kiosco seguiría respondiendo rápido, mientras el análisis de anomalías trabaja en segundo plano.

La arquitectura propuesta tendría estos componentes:

1. **Endpoint principal del kiosco.**
   El backend seguiría recibiendo las solicitudes desde Angular. Su función sería validar el `access_code`, verificar si el miembro está activo, registrar el intento en `access_logs` y devolver una respuesta en formato JSON. Este flujo debe mantenerse simple y rápido.

2. **Base de datos PostgreSQL.**
   PostgreSQL funcionaría como la fuente principal de información. La tabla `access_logs` almacenaría cada intento de acceso, tanto concedido como denegado. Para evitar que el agente revise los mismos registros varias veces, podría agregarse un campo como `is_analyzed` o `processed_at`. También sería útil crear un índice sobre ese campo, de manera que las consultas periódicas sean más eficientes.

3. **Worker local para análisis.**
   El agente de IA se ejecutaría como un proceso separado del servidor principal. Este worker consultaría únicamente los registros pendientes de análisis, los procesaría por lotes pequeños y luego marcaría esos registros como revisados. Con esto se evita repetir trabajo y se reduce la carga innecesaria sobre la base de datos.

4. **Modelo de IA ejecutado localmente.**
   Para proteger la privacidad de los datos, el análisis se realizaría con una herramienta local como Ollama, usando modelos eficientes como Qwen o Hermes. La comunicación con el modelo podría hacerse mediante una API local o una integración desde el mismo worker. También elegiría un modelo ligero para evitar que el análisis consuma demasiados recursos del servidor y afecte el rendimiento del backend principal.

5. **Detección de anomalías.**
   El agente buscaría patrones sospechosos en los registros. Algunos ejemplos serían varios accesos denegados en poco tiempo, lo cual podría indicar intentos de fuerza bruta o prueba de códigos al azar; accesos fuera de horarios habituales; muchos intentos fallidos antes de un acceso concedido; o uso repetido de un mismo código en intervalos muy cortos, lo que podría sugerir abuso de credenciales.

6. **Reporte de resultados.**
   Cuando el agente detecte una anomalía, podría guardar el hallazgo en una tabla adicional, por ejemplo `access_anomalies`, o escribirlo en un archivo de log. En una versión más completa, también podría enviar una alerta al equipo encargado de seguridad o administración.
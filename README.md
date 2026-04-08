# REST API con Vite.js + Express.js + React.js + MySQL

Proyecto personal para practicar arquitectura **Full Stack** utilizando:

- **Backend:** Node.js + Express.js
- **Frontend:** React.js
- **Base de datos:** MySQL (local)

La REST API permite realizar operaciones HTTP:

- **GET**
- **POST**
- **PUT**
- **DELETE**

Los endpoints son consumidos por el cliente (React), el cual se encarga de renderizar los datos en pantalla.

---

# Librerías utilizadas

Backend:

- **express** → framework para construir la REST API
- **mysql** → conexión con la base de datos MySQL
- **cors** → permitir peticiones entre frontend y backend
- **nodemon** → reinicio automático del servidor durante desarrollo

Frontend:

- **axios** → realizar solicitudes HTTP a la API
- **react-router-dom** → manejo de rutas en la SPA

---

# Recordatorio para ejecutar el proyecto

Antes de ejecutar el backend:

1. Tener **MySQL instalado localmente**
2. Tener **MySQL corriendo**
3. Tener creada la base de datos:

```sql
CREATE DATABASE almacen;
```

4. Tener creada la tabla `products`.

Luego iniciar el backend con:

```bash
npm start
```

Esto ejecuta el servidor Express en:

```
http://localhost:3000
```

---

# Problema común

Si aparece el error:

```
ECONNREFUSED 127.0.0.1:3306
```

significa que **MySQL no está corriendo** o no está accesible en ese puerto.

Solución:

- iniciar el servicio de MySQL
- verificar que el puerto **3306** esté activo

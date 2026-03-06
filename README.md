🚀Actividad Full Stack Simple

Se construye una aplicación full stack con Node.js + Express y Sequelize (ORM) conectada a PostgreSQL.
Exponiendo una API REST sencilla y un frontend que la consuma. 
El objetivo es definir un modelo, sincronizar la base de datos, implementar GET/POST y operar desde un HTML con fetch().

Actividad

PARTE 1 — Backend (Node.js, Express y Sequelize)

-	Configurar un servidor en Node.js usando Express.

-	Conectar a PostgreSQL utilizando Sequelize.

-	Crear una BD (p. ej., clientes_db).

-	Configurar Sequelize para conectarse a esa BD.

-	Definir un modelo (Cliente con campos: nombre, email).


Implementar rutas:

GET /clientes: devuelve todos los registros.
POST /clientes: inserta un cliente (recibe nombre y email en el body).

Sincronizar la base con Sequelize para crear la tabla si no existe.

El servidor debe correr en el puerto 3000.


PARTE 2 — Frontend (HTML + JavaScript)
Crear una interfaz simple que se comunique con el backend.

Incluye:

Botón para obtener y mostrar la lista (consume GET /clientes).
Formulario con nombre y email, más botón para agregar (hace POST /clientes).
Usar fetch() para realizar las peticiones.

===========================================================

DESARROLLO DE APLICACIONES FULL STACK JAVASCRIPT TRAINEE V2.0

ASTRID EVA PALOMINOS ESPINOZA




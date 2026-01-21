Sistema de Gestión para Productos Agricolas (MERN Stack)

Es una aplicación web pensada para que los usuarios puedan registrarse, manejar su perfil personal (incluyendo opciones de seguridad) y administrar sus productos agrícolas de forma práctica y eficiente.
Cómo ejecutar la aplicación
1. Requisitos previos
•	Node.js instalado (versión 14 o superior).
•	MongoDB Atlas (la conexión ya está configurada en el código).
•	Git (opcional).
2. Configuración del Backend (Servidor)
•	Abre una terminal en la carpeta backend (o donde tengas tu servidor Express).
•	Instala las dependencias:
npm install 
•	Verifica que el archivo de conexión use esta URI:
mongodb+srv://agro_product:Jd3fL1NDPEWnP3Bn@cluster0.4akt0ql.mongodb.net/?appName=Cluster0
•	Inicia el servidor:
npm start 
El servidor se ejecutará en el puerto 4000.
3. Configuración del Frontend (React)
•	Abre otra terminal en la carpeta frontend.
•	Instala las dependencias:
npm install 
•	Inicia la aplicación:
npm start 
La aplicación se abrirá automáticamente en http://localhost:3000.

La aplicación está construida bajo una arquitectura que separa responsabilidades:
•	Autenticación y Seguridad: Se implementó un sistema de registro e inicio de sesión que usa Bcrypt para encriptar contraseñas y JSON Web Tokens (JWT) para proteger las rutas privadas.
•	Perfil de Usuario (CRUD): El módulo de perfil permite consultar y actualizar datos personales en tiempo real. Incluye una lógica especial para el cambio de contraseña, que solo se actualiza si el usuario ingresa un nuevo valor.
•	Diseño de Interfaz: Se utilizó React-Bootstrap para ofrecer una experiencia moderna, clara y adaptada al contexto agrícola.
•	Persistencia de Sesión: Se emplea localStorage para mantener la sesión activa y cargar los datos correctos del perfil usando la cédula del usuario tras el redireccionamiento.
Supuestos realizados
•	Cédula como Identificador Único: Se considera que la cédula es un número único e inmutable, usado como parámetro principal en las rutas de actualización (/users/update/:cedula).
•	Seguridad del Backend: Se asume que el backend tiene configurados los encabezados CORS para aceptar peticiones desde localhost:3000.
•	Estado de Autenticación: Se supone que el token JWT expira en poco tiempo y que el frontend lo envía en los encabezados de Axios (auth-token) para acceder a rutas protegidas.
•	Imágenes de Perfil: Al no contar con un servidor de almacenamiento (como AWS S3), se usa una URL genérica para representar la foto de perfil.
•	Conectividad: Se da por hecho que existe una conexión estable a internet para comunicarse con el clúster de MongoDB Atlas.
Tecnologías utilizadas
•	MongoDB (Atlas)
•	Express.js
•	React.js
•	Node.js
•	Bootstrap (UI/UX)
•	Axios (Peticiones HTTP)

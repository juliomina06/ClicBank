#  ClicBank - Gestión Financiera Digital

**Estudiante:** Julio Francisco Mina Advíncula  
**Institución:** Institución Universitaria Antonio José Camacho (UNIAJC)  
**Asignatura:** Ingeniería de Software I  

ClicBank es una aplicación web tipo SPA (Single Page Application) desarrollada para gestionar la evaluación crediticia de clientes en una entidad financiera 100% digital. El sistema permite autenticación, validación de reglas de negocio en tiempo real, cálculo de promedios salariales y persistencia de datos en el navegador.

---

##  Ingeniería de Requerimientos

### 1. Requerimientos Funcionales (RF)
*   **RF-01 (Autenticación):** El sistema debe permitir el ingreso mediante el usuario `Admin1` y la contraseña `Empresa1`.
*   **RF-02 (Navegación):** La app debe contar con una interfaz de 3 pestañas (Quiénes Somos, Registro Cliente, Cerrar Sesión) que cambien dinámicamente sin recargar la página.
*   **RF-03 (Información Corporativa):** La pestaña "Quiénes Somos" debe mostrar misión, visión y un botón que enlace a un video corporativo en YouTube.
*   **RF-04 (Captura de Datos):** El formulario debe permitir registrar: primer nombre, fecha de nacimiento, profesión y los últimos 3 salarios en COP.
*   **RF-05 (Cálculo Crediticio):** Al guardar, el sistema debe calcular el promedio de los 3 salarios.
*   **RF-06 (Evaluación):** Si el promedio es mayor a $3,000,000 COP, el préstamo es aprobado (mensaje verde). Si es menor, es rechazado (mensaje rojo).
*   **RF-07 (Persistencia en Vectores):** Los datos deben almacenarse en 4 vectores paralelos en JavaScript (`nombres`, `fechas`, `profesiones`, `promedios`).
*   **RF-08 (Persistencia Local):** El sistema debe guardar la información en el `localStorage` del navegador para evitar la pérdida de datos al recargar la página.
*   **RF-09 (Cierre de Sesión):** El sistema debe limpiar el formulario, bloquear los campos y regresar al Login.

### 2. Requerimientos No Funcionales (RNF)
*   **RNF-01 (Arquitectura):** El código debe estar separado por responsabilidades (HTML, CSS, JS Vanilla, Node y Test) en carpetas específicas (`public` y `tests`).
*   **RNF-02 (Calidad y Pruebas):** Se deben implementar pruebas automatizadas End-to-End con Playwright para validar los flujos críticos.
*   **RNF-03 (Usabilidad):** La interfaz debe ser responsiva, limpia y centrada, con retroalimentación visual (colores rojo/verde).
*   **RNF-04 (Seguridad):** Los campos de contraseña deben enmascarar los caracteres ingresados (`type="password"`).
*   **RNF-05 (Despliegue):** El código fuente y la documentación deben estar alojados en GitHub.

### 3. Requerimientos de Dominio (RD)
*   **RD-01 (Moneda):** Todos los montos y salarios operan en Pesos Colombianos (COP).
*   **RD-02 (Regla de Edad):** Es obligatorio ser mayor de 18 años para solicitar un préstamo. El sistema debe calcular la edad exacta usando la fecha de nacimiento.
*   **RD-03 (Umbral de Crédito):** El monto base para aprobación es estrictamente superior a 3 millones de pesos.

### 4. Requerimientos de Interfaz (RI)
*   **RI-01:** La ventana de Login debe estar centrada en la pantalla del usuario.
*   **RI-02:** Las pestañas activas deben resaltarse visualmente con una línea inferior azul.
*   **RI-03:** Los mensajes de error (edad o saldo) deben mostrarse en texto rojo.
*   **RI-04:** Debe existir un botón de auditoría (gris oscuro) para consultar los clientes guardados en la base de datos local.

---

##  Tecnologías Utilizadas
*   HTML5 / CSS3 / JavaScript (Vanilla)
*   Node.js (Entorno de ejecución y servidor local `http-server`)
*   Playwright (Framework de pruebas automatizadas)
*   Git / GitHub (Control de versiones)

---

##  Cómo ejecutar el proyecto localmente

1. Clonar el repositorio.
2. Instalar las dependencias de Node:
   ```bash
   npm install

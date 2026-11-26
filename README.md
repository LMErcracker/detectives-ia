# Detectives de la IA

Minijuego educativo estático en español. Los estudiantes participan individualmente, sin cuentas ni correos, y utilizan ChatGPT en una pestaña externa.

## Archivos
- `index.html`: estructura de la aplicación.
- `styles.css`: diseño adaptable a computadoras y celulares.
- `app.js`: expedientes ficticios, cronómetro, registro de prompts y evaluación.

## Publicar gratis con GitHub Pages
1. Inicia sesión en GitHub o crea una cuenta si aún no tienes una.
2. Crea un repositorio nuevo, por ejemplo `detectives-ia`.
3. Sube los tres archivos (`index.html`, `styles.css`, `app.js`) a la raíz del repositorio.
4. En el repositorio entra a **Settings → Pages**.
5. En **Build and deployment**, selecciona **Deploy from a branch**.
6. Selecciona la rama `main` y la carpeta `/ (root)`. Guarda.
7. Espera a que GitHub Pages publique el sitio. El enlace tendrá este formato:
   `https://TU-USUARIO.github.io/detectives-ia/`
8. Comparte ese enlace en Microsoft Teams.

## Cómo se juega
- El estudiante escribe nombre y grupo.
- El juego selecciona al azar uno de cinco casos ficticios.
- El estudiante abre ChatGPT en otra pestaña.
- Cada mensaje que envía a ChatGPT debe registrarlo en la bitácora del juego.
- Tiene 15 minutos y un máximo de cinco prompts.
- Entrega su conclusión, explicación y evidencias.
- Descarga su comprobante y lo entrega en Teams.

## Importante: privacidad y resultados
Esta versión no solicita ni almacena cuentas, contraseñas o correos. El juego no envía información a un servidor. El comprobante se genera localmente en el dispositivo del estudiante.

GitHub Pages aloja archivos estáticos; por sí solo NO permite que el docente vea un ranking centralizado ni que los resultados de todos se guarden en una base común. Para esta primera versión, solicita que cada estudiante descargue y entregue su comprobante por Teams. No publiques datos personales en un repositorio público.

## Personalización
- Para cambiar el tiempo: en `app.js`, modifica `seconds=900` (900 segundos = 15 minutos).
- Para cambiar el límite de prompts: busca los valores `5` en la función `addPrompt` y en la interfaz.
- Para añadir casos: agrega otro objeto al arreglo `CASES` en `app.js`, siguiendo la estructura de los casos existentes.
- La corrección de la respuesta principal se compara con la solución definida en cada expediente. La puntuación de explicación y evidencias es orientativa; revisa el comprobante si necesitas una calificación académica definitiva.

## Prueba local
Abre `index.html` en un navegador moderno. Para probar la publicación, usa GitHub Pages siguiendo los pasos anteriores.

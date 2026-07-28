# Generador de retos de IA · Compensar

Micrositio estático para el ejercicio **Oportunidad vs. riesgo** de la sesión de
Ingeniería de prompts, skills de IA y biblioteca corporativa.

## Qué hace

- Asigna un reto diferente a cada uno de 10 equipos.
- Mantiene asignaciones consistentes mediante un código de sesión.
- Incluye 20 retos de ingeniería y gestión de proyectos.
- Guía el análisis de datos permitidos, información restringida y validación humana.
- Genera un borrador de prompt profesional.
- Permite copiar o descargar el entregable.
- Incluye temporizador de 15 minutos.
- Funciona sin servidor, base de datos ni plan de pago.

## Publicar en GitHub Pages

1. Cree un repositorio público en GitHub.
2. Suba `index.html`, `styles.css` y `app.js` a la raíz.
3. Abra **Settings → Pages**.
4. En **Build and deployment**, seleccione:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/ (root)`
5. Guarde y espere a que GitHub publique el enlace.

## Configurar el formulario de entrega

Abra `app.js` y reemplace:

```js
const CONFIG = {
  formUrl: ""
};
```

por:

```js
const CONFIG = {
  formUrl: "PEGUE_AQUÍ_EL_ENLACE_DEL_FORMULARIO"
};
```

Puede usar Microsoft Forms o Google Forms.

## Cómo evitar retos repetidos

Los equipos deben seleccionar números del 1 al 10 y usar exactamente el mismo
**código de sesión**. El sitio mezcla el banco de retos de manera determinista:
cada equipo recibe un reto distinto y mantiene su asignación aunque recargue la página.

## Uso recomendado en clase

1. Organizar 10 equipos de 5 estudiantes.
2. Compartir el sitio mediante un código QR.
3. Cada equipo selecciona su número.
4. Analiza el caso antes de abrir ChatGPT.
5. Genera, prueba y mejora el prompt.
6. Entrega una sola respuesta por equipo.

## Nota de seguridad

El sitio no almacena información ni envía respuestas a ningún servidor.
Aun así, los estudiantes deben trabajar únicamente con datos ficticios,
públicos o anonimizados.

# Desafío de Accesibilidad Web 🎯

## Resumen
Este ejercicio contiene **dos versiones** de un sitio web de base de datos de películas:
- **`index-broken.html`** - Contiene múltiples problemas de accesibilidad
- **`index-fixed.html`** - Muestra la versión corregida y accesible

Tu objetivo es identificar los problemas de accesibilidad en la versión rota y entender cómo se solucionan en la versión corregida.

## Cómo usar este ejercicio

1. **Comienza con la versión rota**: Abre `index-broken.html` en tu navegador
2. **Prueba con diferentes métodos**:
   - Navega usando solo tu teclado (Tab, Enter, flechas, Escape)
   - Prueba usando un lector de pantalla (NVDA, JAWS o VoiceOver)
   - Verifica el contraste de color usando herramientas del navegador
   - Prueba con extensiones de accesibilidad para el navegador
3. **Compara con la versión corregida**: Abre `index-fixed.html` para ver las soluciones
4. **Estudia las diferencias de código** para entender cómo solucionar cada problema

## Problemas de Accesibilidad a Encontrar 🔍

### 1. **Problemas de Navegación y Menú**
**🔴 Problemas en la Versión Rota:**
- El botón de menú es un `<div>` en vez de un `<button>` adecuado
- No hay atributos ARIA para indicar el estado del menú
- Los elementos de navegación son `<div>` en vez de enlaces reales
- No hay soporte de navegación por teclado
- Falta gestión de foco

**🟢 Soluciones en la Versión Corregida:**
- El botón de menú es un `<button>` adecuado con el atributo `aria-expanded`
- La navegación está envuelta en un elemento `<nav>` con semántica correcta
- Los elementos del menú son enlaces `<a>` reales con atributos href
- La gestión de foco mueve el foco al primer enlace al abrir el menú
- La tecla Escape cierra el menú

### 2. **Problemas de Contraste de Color**
**🔴 Problemas en la Versión Rota:**
- La sección principal tiene texto amarillo claro sobre fondo claro (contraste muy pobre)
- El mensaje de alerta tiene colores de fondo y texto idénticos (¡texto invisible!)
- Ratios de contraste insuficientes para cumplir con WCAG

**🟢 Soluciones en la Versión Corregida:**
- La sección principal usa texto blanco/gris claro sobre fondo oscuro
- El mensaje de alerta tiene texto oscuro sobre fondo claro con contraste adecuado
- Todo el texto cumple con los requisitos de contraste WCAG AA (mínimo 4.5:1)

### 3. **Problemas de Accesibilidad en Formularios**
**🔴 Problemas en la Versión Rota:**
- Los campos de entrada no tienen etiquetas (solo texto de marcador de posición)
- El botón de búsqueda es un `<div>` sin semántica de botón
- El menú desplegable personalizado no tiene atributos ARIA
- No hay navegación por teclado para el desplegable
- Faltan roles y descripciones en el formulario

**🟢 Soluciones en la Versión Corregida:**
- Todos los campos tienen etiquetas adecuadas (algunas ocultas visualmente por diseño)
- El botón de búsqueda es un `<button>` real con aria-label adecuado
- El menú desplegable personalizado tiene soporte ARIA completo (`role="listbox"`, `aria-expanded`, etc.)
- El desplegable soporta navegación por teclado (flechas, Enter, Escape)
- El formulario tiene el atributo `role="search"` adecuado

### 4. **Problemas de Accesibilidad en Tarjetas/Botones**
**🔴 Problemas en la Versión Rota:**
- Las tarjetas de películas son `<div>` con solo `onclick`
- No hay soporte de navegación por teclado
- Los botones "Ver ahora" son `<div>`
- Falta texto alternativo en las imágenes
- No hay estructura semántica para la información de la película
- Las valoraciones con estrellas no son accesibles para lectores de pantalla

**🟢 Soluciones en la Versión Corregida:**
- Las tarjetas de películas son `<article>` con `role="button"`
- Las tarjetas son accesibles por teclado con `tabindex="0"`
- Las teclas Enter/Espacio activan las tarjetas
- "Ver ahora" son botones `<button>` reales
- Las imágenes tienen texto alternativo descriptivo
- Los títulos de películas usan etiquetas de encabezado (`<h3>`)
- Las valoraciones incluyen texto para lectores de pantalla ("4 de 5 estrellas")

### 5. **Problemas de Accesibilidad en el Carrusel**
**🔴 Problemas en la Versión Rota:**
- Los botones de flecha son `<div>`
- No hay atributos ARIA para el estado del carrusel
- Los indicadores son `<div>` sin roles adecuados
- No hay navegación por teclado
- No hay anuncios para cambios de diapositiva
- Las imágenes no tienen texto alternativo

**🟢 Soluciones en la Versión Corregida:**
- Los botones de flecha son `<button>` reales
- El contenedor del carrusel tiene `role="region"` y `aria-live="polite"`
- Los indicadores usan `role="tab"` y `aria-selected`
- Soporte completo de teclado (Enter, Espacio, flechas)
- Los cambios de diapositiva se anuncian a los lectores de pantalla
- Las imágenes tienen atributos alt descriptivos
- Las diapositivas ocultas tienen `aria-hidden="true"`

### 6. **Problemas de Accesibilidad en Diálogos Modal**
**🔴 Problemas en la Versión Rota:**
- No hay atributos `role="dialog"` o `aria-modal`
- El botón de cerrar es un `<div>` en vez de `<button>`
- No hay gestión de foco (el foco no se mantiene en el modal)
- No hay conexión entre el contenido del modal y el disparador
- Los botones de acción son `<div>`
- Falta soporte de teclado (tecla Escape)

**🟢 Soluciones en la Versión Corregida:**
- El modal tiene `role="dialog"` y `aria-modal="true"`
- Etiquetado adecuado con `aria-labelledby` y `aria-describedby`
- El botón de cerrar es un `<button>` real con aria-label
- El foco se mantiene dentro del modal
- El foco regresa al elemento disparador al cerrar
- La tecla Escape cierra el modal
- Los botones de acción son `<button>` reales

### 7. **Problemas Estructurales Generales**
**🔴 Problemas en la Versión Rota:**
- Faltan elementos semánticos HTML5 (`<header>`, `<main>`, `<footer>`)
- No hay enlace de salto para usuarios de teclado
- Los enlaces del pie de página son `<span>` en vez de `<a>`
- Faltan puntos de referencia ARIA
- No hay texto solo para lectores de pantalla en información importante

**🟢 Soluciones en la Versión Corregida:**
- Estructura semántica HTML5 adecuada
- El enlace de salto permite a los usuarios de teclado saltar al contenido principal
- Los enlaces del pie de página son `<a>` reales
- Puntos de referencia ARIA (`role="banner"`, `role="main"`, `role="contentinfo"`)
- El texto para lectores de pantalla proporciona contexto donde es necesario

## Métodos de Prueba 🧪

### 1. Pruebas de Teclado
- Usa solo `Tab`, `Shift+Tab`, `Enter`, `Espacio`, `Flechas` y `Escape`
- ¿Puedes llegar a todos los elementos interactivos?
- ¿El foco es visible y lógico?
- ¿Todos los botones y enlaces funcionan con Enter/Espacio?

### 2. Pruebas con Lector de Pantalla
**Windows:** Instala NVDA (gratis)
**Mac:** Usa VoiceOver integrado (Cmd+F5)
**Instrucciones:**
- Navega por la página con el lector de pantalla activado
- ¿Puedes entender qué hace cada elemento?
- ¿Las imágenes e íconos están bien descritos?
- ¿Los campos de formulario tienen etiquetas claras?

### 3. Pruebas de Contraste de Color
**Herramientas:**
- Panel de accesibilidad de las DevTools del navegador
- WebAIM Contrast Checker en línea
- Colour Contrast Analyser (aplicación de escritorio)

**Verifica:**
- Texto sobre colores de fondo
- Visibilidad del texto en botones
- Visibilidad de íconos
- Legibilidad de mensajes de alerta

### 4. Extensiones de Navegador
**Recomendadas:**
- axe DevTools (Chrome/Firefox)
- WAVE Web Accessibility Evaluator
- Auditoría de accesibilidad de Lighthouse

## Objetivos de Aprendizaje 📚

Al completar este ejercicio, deberías entender:

1. **HTML Semántico**: Por qué `<button>` es mejor que `<div onclick>`
2. **Atributos ARIA**: Cómo hacer accesibles los componentes personalizados
3. **Navegación por Teclado**: Esencial para usuarios que no pueden usar el ratón
4. **Contraste de Color**: Asegurando que el texto sea legible para todos
5. **Gestión de Foco**: Controlando a dónde va el foco del teclado
6. **Soporte para Lectores de Pantalla**: Haciendo el contenido comprensible al escucharlo
7. **Mejora Progresiva**: Construyendo accesibilidad desde el inicio

## Hoja de Trucos de Soluciones Rápidas 🔧

| **Problema** | **Solución Rápida** |
|--------------|--------------------|
| `<div onclick="">` | Usa `<button>` o `<a>` con href adecuado |
| Etiquetas faltantes | Agrega `<label>` o atributo `aria-label` |
| Mal contraste | Usa herramientas para verificar y ajustar colores |
| Sin soporte de teclado | Agrega `tabindex="0"` y manejadores de teclado |
| Componentes personalizados | Agrega roles y estados ARIA |
| Falta texto alternativo | Agrega atributos `alt` descriptivos a imágenes |
| Sin gestión de foco | Controla el flujo de foco con JavaScript |

## Escenarios de Prueba 💼

Prueba estos tests específicos:

1. **Navega todo el sitio roto usando solo la tecla Tab**
   - ¿Qué no puedes alcanzar?
   - ¿Qué es confuso o poco claro?

2. **Intenta completar estas tareas en la versión rota:**
   - Buscar una película
   - Seleccionar una valoración en el desplegable
   - Navegar por el carrusel
   - Ver una película
   - Cerrar el modal

3. **Compara la experiencia en la versión corregida**
   - ¿Qué tan más fluida es la navegación por teclado?
   - ¿Qué información está ahora disponible para lectores de pantalla?

## Desafíos Avanzados 🏆

Una vez que entiendas lo básico:

1. **Agrega más etiquetas ARIA** para hacer la interfaz aún más clara
2. **Implementa regiones vivas** para actualizaciones dinámicas de contenido
3. **Agrega soporte de modo alto contraste** con media queries de CSS
4. **Prueba con usuarios reales** que dependan de tecnología asistiva
5. **Crea tu propio componente inaccesible** y luego arréglalo

## Recursos 📖

- [Guía WCAG](https://www.w3.org/WAI/WCAG21/quickref/)
- [Accesibilidad en MDN](https://developer.mozilla.org/es/docs/Web/Accessibility)
- [Pruebas con lector de pantalla WebAIM](https://webaim.org/articles/screenreader_testing/)
- [Checklist de A11y Project](https://www.a11yproject.com/checklist/)

## Consejos Finales 💡

1. **La accesibilidad no es opcional** - es un requisito fundamental
2. **Comienza con HTML semántico** - proporciona accesibilidad de forma gratuita
3. **Prueba temprano y seguido** con usuarios reales y tecnología asistiva
4. **Aprende las guías WCAG** - son el estándar internacional
5. **Usa herramientas automáticas** pero no dependas solo de ellas
6. **Recuerda que la accesibilidad beneficia a todos**, no solo a personas con discapacidad

---

**¡Feliz aprendizaje! 🎉**

Recuerda: El objetivo no es solo arreglar el código roto, sino entender *por qué* cada cambio hace el sitio más accesible. Toda persona merece acceso igualitario a la información y funcionalidad en la web.

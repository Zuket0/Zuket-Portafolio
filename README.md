# Portafolio Profesional - Juan Chavez E.

Bienvenido al repositorio de mi portafolio personal. Soy desarrollador Full Stack y estudiante de Ingeniería de Sistemas enfocado en diseñar arquitecturas de software robustas, optimizar procesos empresariales y crear interfaces web eficientes.

## Sobre el Proyecto

Este sitio web es una aplicación estática interactiva diseñada para presentar mi experiencia técnica y mis desarrollos más recientes. Cuenta con animaciones fluidas, un carrusel interactivo desarrollado en JavaScript puro y modales descriptivos estilo "caso de estudio" para cada proyecto.

## Enlace en Vivo

* [Ver Portafolio en Vivo](https://zuket.vercel.app/)

## Arquitectura y Tecnologías

El portafolio fue construido priorizando el rendimiento, la accesibilidad y un diseño responsivo sin depender de frameworks pesados de JavaScript:

* **Estructura y Estilos:** HTML5, CSS3 (Variables CSS, Flexbox, Grid)
* **Interactividad:** JavaScript (Vanilla JS, Fetch API)
* **Diseño UI:** Bootstrap 5.3
* **Iconografía:** FontAwesome 6
* **Despliegue:** Vercel

## Proyectos Destacados Incluidos

El portafolio detalla soluciones arquitectónicas de diferentes sectores:

* **Zorval Web App:** Plataforma web para control de flujo de efectivo.
* **COSTOS MP:** Software corporativo en Java y SQL Server para cálculo de materias primas.
* **Lunix TV:** Plataforma de streaming de video para Android TV.
* **Habil Metal Import:** Catálogo web dinámico B2B desarrollado en PHP.
* **JC Metal Soluciones:** Catálogo de repuestos y componentes con búsqueda, fichas de productos y cotización por WhatsApp, desarrollado con PHP y MySQL.
* **iBusiness MTM & IAAUTOS:** Plataformas corporativas en Python para reportes técnicos e inspecciones vehiculares.

* **PDA Inventario:** Aplicación Android en Java para PDA, con conteo por lotes, persistencia local, consultas a SQL Server, reportes PDF/CSV y actualización opcional del APK.

## Contacto

Si deseas conversar sobre desarrollo de software o propuestas de colaboración, puedes contactarme directamente a través del formulario integrado en el portafolio.


## Editar o añadir proyectos

El portafolio no utiliza una base de datos ni un panel de administración. Los datos
están en `static/js/projects.js` y las imágenes en `static/res/`. Las tarjetas,
los filtros y los modales se generan en el navegador a partir de esa lista.

Para añadir un proyecto:

1. Guarda sus imágenes en una carpeta dentro de `static/res/`.
2. Copia un objeto de `window.portfolioProjects` en `static/js/projects.js` y edita sus campos.
3. Usa un `id` único (sin espacios), indica `orden` y elige una categoría: `web`, `corporativo` o `movil`.
4. Indica las rutas locales de las imágenes, respetando mayúsculas y minúsculas. La primera imagen de `img_galeria` se muestra inicialmente en el modal.
5. Guarda los cambios, compruébalos localmente y súbelos al repositorio para desplegarlos en Vercel.

Ejemplo de objeto para incorporar a la lista (separa los objetos con comas):

```javascript
{
    "id": "mi-nuevo-proyecto",
    "titulo": "Mi nuevo proyecto",
    "subtitulo": "Descripción breve | Stack o tipo de desarrollo",
    "categoria": "web",
    "descripcion": "Descripción completa del proyecto.",
    "tecnologias": ["fa-brands fa-html5", "fa-brands fa-js"],
    "caracteristicas": [
        {
            "icono": "fa-solid fa-check",
            "titulo": "Funcionalidad principal",
            "texto": "Explicación de la funcionalidad."
        }
    ],
    "img_principal": "/static/res/MiProyecto/portada.png",
    "img_galeria": ["/static/res/MiProyecto/captura.png"],
    "link_demo": "https://ejemplo.com",
    "link_repo": "",
    "orden": 9
}
```

`formato_imagen: "vertical"` es opcional y muestra completa la captura en la tarjeta de una aplicación móvil.

`img_galeria`, `tecnologias` y `caracteristicas` pueden ser listas vacías.
`link_demo` y `link_repo` pueden ser cadenas vacías para ocultar sus botones.
El contenido se inserta como HTML: edita únicamente contenido de confianza.

## Vista previa y despliegue

Desde la raíz del repositorio ejecuta `python -m http.server 8000` y abre
<http://localhost:8000>. No se requiere instalación de paquetes, compilación
ni variables de entorno. Vercel puede servir directamente los archivos estáticos.

El formulario de contacto continúa enviando mensajes a través de FormSubmit.
Bootstrap, Font Awesome y las fuentes se cargan desde sus CDN; el contenido de
los proyectos y sus imágenes se sirve desde este repositorio.

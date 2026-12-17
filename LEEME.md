# ISS Panamá — versión oscura

Sitio estático en español, listo para un hosting HTML, CSS y JavaScript. No necesita Node, npm, un servidor de aplicación ni una base de datos. La entrada tiene una transición y aparece una vez por sesión de pestaña al entrar por la portada.

## Cómo abrir y subir

1. Descomprimir el ZIP. Abrir `index.html` en el navegador para consultar el diseño local.
2. En el hosting, abrir la carpeta pública (normalmente `public_html`, `www` o la raíz de publicación). Subir **todos** los archivos HTML y la carpeta `assets`, conservando sus nombres y estructura. Los documentos Markdown son únicamente instrucciones y pueden mantenerse fuera de la carpeta pública.
3. Configurar el dominio y HTTPS desde el proveedor de hosting. Verificar que `index.html` sea el documento de inicio. No borrar el sitio antiguo sin respaldarlo.
4. Antes de publicar para clientes: confirmar el número telefónico, correo, dirección, horarios, estadísticas de flota y capacidad de bombeo con ISS. Se reconstruyeron a partir de la información histórica y del diseño aprobado; no se certifica que sigan vigentes.

## Estructura

- `index.html` — pantalla de entrada y página principal.
- `nosotros.html` — historia y descripción de ISS.
- `operaciones.html` — servicios y capacidades.
- `galeria.html` — fotografías con visor de ampliación.
- `reclutamiento.html` — solicitud y selección del archivo PDF.
- `blog.html` — sección lista para publicar noticias; no se inventaron artículos.
- `contacto.html` — datos de contacto, formulario y enlace al mapa.
- `assets/styles.css` — tema oscuro adaptable a escritorio, tablet y celular.
- `assets/site.js` — entrada animada, navegación móvil, visor y preparación de correo.
- `assets/images/` — archivos recuperados y facilitados.
- `assets/fonts/` — tipografías locales DM Sans y Manrope con las respectivas licencias OFL.

## Formularios

En esta versión estática el formulario de contacto prepara un correo dirigido a info@isspanama.com. El visitante debe enviarlo desde su aplicación de correo.
El formulario de reclutamiento permite seleccionar un PDF de hasta 10 MB, pero el archivo **no se transmite ni se almacena**: el visitante tiene que adjuntarlo manualmente en su cliente de correo. No se muestra una confirmación falsa de envío.

Para enviar directamente desde la web, se necesita un servicio backend o un servicio de formularios, una dirección receptora confirmada, configuración de correo y una política de privacidad adecuada. No poner claves de API ni contraseñas SMTP en el JavaScript público. El formulario de reclutamiento maneja información personal y debe proteger los archivos y definir el período de conservación.

## Comprobaciones

Se validaron los enlaces relativos, los destinos internos, la presencia de todos los recursos locales y la sintaxis de JavaScript. El entorno no disponía de un navegador ejecutable, así que antes de publicar hay que hacer una prueba visual y funcional en un navegador real, especialmente el envío por correo y la apariencia móvil.

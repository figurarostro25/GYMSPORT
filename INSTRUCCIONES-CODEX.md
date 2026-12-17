# Instrucciones para Codex

La web de ISS Panamá ya está implementada como sitio estático. Conservar esta versión como base, el diseño oscuro aprobado (#091521, #070f19 y #122737 con detalles azul/cian), el logo original (visualización blanca por CSS, sin modificar el SVG), la composición del home, y los textos existentes. No añadir la cifra de 500 trabajadores. La cifra 500 MT/h es capacidad de bombeo histórica, distinta del número de trabajadores.

## Recursos incluidos

- assets/images/logo-iss.svg — logo original.
- assets/images/iss-hero.jpg — fotografía panorámica de portada.
- assets/images/iss-flota-1.jpg — fotografía de flota.
- assets/images/iss-flota-4.jpg — fotografía de operación marítima.
- assets/images/s1.webp — fotografía nocturna de cubierta.
- assets/images/s2.webp — fotografía de barcaza roja.
- assets/fonts/ — DM Sans y Manrope; no depender de Google Fonts ni CDN.

## Tareas de despliegue

1. Extraer el archivo ZIP y utilizar el contenido tal como está. No sustituir las fotografías por imágenes de stock ni utilizar enlaces externos al archivo histórico.
2. Comprobar el sitio en 390, 768, 1024 y 1440 px, revisar capturas y corregir posibles desbordamientos. Comprobar teclado y enlace de cada página, visor de fotos, navegación móvil, sesión de bienvenida y accesibilidad.
3. Confirmar detalles corporativos con ISS antes de publicar. Mantener Blog sin artículos hasta recibir contenido auténtico. El sitio es en español; añadir inglés solo si se solicita y se revisa la traducción.
4. Si el propietario quiere formularios directos, confirmar correo receptor y proveedor de hosting, configurar un endpoint de servidor o servicio de formularios en contacto y reclutamiento y guardar secretos como variables de entorno. Validar entradas, limitar frecuencia, revisar el MIME y tamaño de PDF en el servidor, proteger documentos personales y definir el tratamiento de datos. El envío automático solo puede anunciarse como exitoso cuando el servidor confirme la recepción; actualmente se utiliza mailto y adjunto manual.
5. Publicar los siete HTML y assets en la raíz estática de la plataforma elegida; usar HTTPS. No hacer cambios de DNS ni de producción hasta confirmar el dominio, proveedor y autorización correspondiente.

No se requiere React, Next.js ni frameworks para desplegar esta versión. Solo migrar a otra arquitectura si el proyecto lo necesita. Todas las secciones ya están enlazadas mediante rutas relativas.

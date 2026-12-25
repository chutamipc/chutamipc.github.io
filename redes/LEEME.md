# Publicaciones para redes sociales

Imágenes de las publicaciones de lanzamiento de Chuta, Mi PC! (1080 × 1350 px), listas para Instagram, Facebook y TikTok.

- `lanzamiento/01-…` a `09-…`: una publicación por número. Las que tienen varias imágenes (`03-senales-1` a `-7`, `04-paquetes-1` a `-7`) son carruseles y van en ese orden.

- `banners/portada-facebook.jpg`: portada de la página de Facebook (1640 × 720).
- `banners/portada-whatsapp-business.jpg`: portada del perfil de WhatsApp Business (1920 × 1080).
- `banners/banner-horizontal.jpg`: banner horizontal para enlaces, anuncios o Marketplace (1200 × 628).
- `banners/banner-whatsapp-cuadrado.jpg` y `banners/banner-whatsapp-historia.jpg`: banners de contacto con el código QR de WhatsApp, para publicaciones, historias y estados.
- `banners/qr-whatsapp.png`: el código QR solo. Abre el chat de WhatsApp del negocio.

- `videos/01-…` a `05-…`: videos verticales (1080 × 1920, con música original) para TikTok, Reels de Instagram y Reels de Facebook.
- `videos/06-…` en adelante: videos animados con la mascota (1080 × 1920, 12 a 18 segundos, música y efectos originales).
- `videos/fuente/`: los guiones y el motor con que se generan los videos animados (HTML + GSAP, grabados cuadro a cuadro).
- `videos/33-…` a `52-…`: los 20 videos de enero de 2027 (de 23 a 40 segundos). Mezclan video real y clips de IA con la mascota, narración con varias voces, subtítulos por palabra y música.
- `videos/fuente/enero/`: guiones y motor de los videos de enero. `./hacer3.sh <nombre> muestras` saca una hoja de cuadros y `./hacer3.sh <nombre> todo` el video final. Los clips y la música no están en el repositorio: `clips3.py` los descarga de Coverr (licencia gratuita, sin redistribuir los archivos sueltos) y de la NASA (dominio público). Para volver a generarlos hacen falta GSAP en `enero/lib/`, las fuentes Baloo 2 y Poppins en `enero/fuentes/`, ffmpeg, Playwright y Supertonic 3.

Las voces son sintéticas (Supertonic 3) y varios clips están hechos con IA, así que cada publicación lleva la etiqueta de IA y lo dice en el texto.

Esta carpeta no forma parte de la página web.

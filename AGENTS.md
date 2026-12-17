# Reglas permanentes de producción y publicación — jrodriguezweb.it

Estas instrucciones se aplican a cada nuevo vídeo del proyecto y a cualquier agente que trabaje en él, incluidos Codex, Claude Code y OpenCode.

## Paquete obligatorio

- Preparar automáticamente el guion y las cinco descripciones de publicación en TXT UTF-8, sin esperar a que el usuario los pida por separado.
- Preparar también, automáticamente y para cada vídeo, un post de blog relacionado en Markdown y su archivo SEO en TXT UTF-8; ambos forman parte obligatoria del paquete.
- Incorporar el audio y el vídeo conforme estén disponibles; indicar qué falta, sin crear archivos vacíos ni dar el paquete por completo antes de tiempo.
- Guardar la entrega en `/Users/jesus/Desktop/www/jrodriguezweb.it/`, conservando las carpetas y el material existentes:

| Carpeta | Contenido | Nombre |
| --- | --- | --- |
| `0-guiones/` | Guion preparado para ElevenLabs | `video-<numero>-<titulo>-guion.txt` |
| `0-audios/` | Narración generada en MP3 | `video-<numero>-<titulo>-audio.mp3` |
| `0-videos/` | Vídeo final, preferiblemente MP4 vertical a 1080 × 1920 | `video-<numero>-<titulo>-video.mp4` |
| `0-descripciones/` | Textos de publicación y hashtags de las cinco plataformas | `video-<numero>-<titulo>-descripcion.txt` |
| `0-blog/` | Post de blog relacionado con el vídeo, en Markdown | `video-<numero>-<titulo>-blog.md` |
| `0-blog/` | Metadatos SEO del post, en TXT UTF-8 | `video-<numero>-<titulo>-blog-seo.txt` |

## Identificación y nomenclatura

- Usar el mismo prefijo `video-<numero>-<titulo>` en todos los archivos del vídeo: minúsculas, sin espacios ni acentos, con palabras separadas por guiones.
- La numeración es global e incremental: `video-0`, `video-1`, `video-2`, etc. Antes de asignar un número, comprobar los utilizados en las carpetas del paquete, los nombres heredados y el historial disponible; continuar desde el mayor asignado.
- No reiniciar la numeración, reutilizar números ni cambiar el identificador o el título del prefijo una vez asignados. Conservar referencia de los identificadores de vídeos retirados.
- No renumerar ni renombrar material anterior por aplicar esta regla a nuevos vídeos.
- Todos los archivos de entrega incluyen el identificador y el tema del vídeo para reconocerlos fácilmente. Por ejemplo, `video-2-algoritmos-video.mp4`, `video-2-algoritmos-blog.md` y `video-2-algoritmos-blog-seo.txt`. Conservar los identificadores existentes, incluido `N` para Mezcla de expertos.
- Ejemplo ilustrativo de formato, sin asignar un identificador real: `video-0-que-es-la-ia-guion.txt`, `video-0-que-es-la-ia-audio.mp3`, `video-0-que-es-la-ia-video.mp4` y `video-0-que-es-la-ia-descripcion.txt`.

## Guion y narración

- Duración máxima del guion: 1 minuto y 30 segundos. Estimarla al escribir y comprobarla con el audio cuando esté disponible; ajustar el guion si supera el límite.
- Preparar la narración para ElevenLabs con etiquetas expresivas adecuadas al texto y al modelo utilizado.
- Mantener un tono divulgativo, tecnológico, cercano y con humor; captar la atención con un hook en los primeros 3 segundos.
- Incluir una llamada a la acción (CTA) natural, adaptada al contenido.

## Descripciones de publicación

El archivo `-descripcion.txt` debe contener cinco secciones independientes, identificadas por plataforma y listas para copiar y pegar, con textos personalizados:

1. **YouTube Shorts:** título atractivo, descripción, palabras clave y hashtags. Separar título, descripción y palabras clave para facilitar su uso.
2. **Instagram Reels:** texto cercano, gancho inicial, CTA y hashtags temáticos.
3. **TikTok:** descripción breve que despierte curiosidad, invite a interactuar e incluya hashtags relevantes.
4. **Facebook Reels:** texto divulgativo orientado a compartir, con CTA y hashtags pertinentes.
5. **LinkedIn:** enfoque profesional, reflexión tecnológica y posicionamiento de la marca personal, con CTA y hashtags pertinentes.

- Trabajar el SEO dentro de las redes mediante títulos, primeras líneas y palabras clave naturales y coherentes con el vídeo; no limitarlo a hashtags.
- Elegir hashtags relevantes para el tema y la plataforma, con el objetivo de favorecer el alcance orgánico. Evitar etiquetas irrelevantes y no prometer viralidad.
- Al entregar, facilitar enlaces directos a los archivos disponibles del paquete y señalar los pendientes.

## Blog relacionado y SEO

- Usar la carpeta común `0-blog/` para los posts y archivos SEO de todos los vídeos, manteniendo los dos archivos relacionados con el identificador de cada vídeo.
- El post debe ampliar la idea del guion o del vídeo con contenido propio, no limitarse a una transcripción. Respetar el perfil y la voz del autor cuando corresponda, con ejemplos y contexto útiles para quien lee.
- Elegir la extensión según el propósito editorial. No imponer un mínimo de palabras por SEO ni convertir la longitud acordada para una entrega en una regla universal.
- El TXT SEO debe incluir título, metadescripción, slug propuesto, frase clave principal, términos secundarios, extracto, enlaces relevantes y fuentes cuando sean necesarias.
- Entregar ambos archivos como borradores listos para publicar, con enlaces directos a cada uno. Su preparación no implica publicación ni despliegue automáticos.

### Miniatura social obligatoria para cada post

- Cada post publicado debe tener una miniatura propia y relacionada directamente con su tema; no reutilizar el banner general del sitio como imagen social del artículo.
- Guardar la imagen en `cv-app/public/rebranding/blog/` con un nombre descriptivo basado en el tema o slug del post, y declarar su ruta pública en el campo obligatorio `image` de `cv-app/src/data/blog.ts`.
- Las traducciones del mismo artículo pueden compartir la miniatura; cada artículo distinto debe tener su propia imagen.
- Usar esa imagen en los metadatos Open Graph (`og:image`) y Twitter (`twitter:image`), y en la propiedad `image` del JSON-LD `BlogPosting`.
- Preparar la imagen en formato apaisado cercano a 1,91:1 y con al menos 1200 × 630 píxeles para que las vistas previas sociales tengan buena resolución.
- Antes de publicar el post, comprobar que la ruta de la imagen existe y que los metadatos de ambas traducciones apuntan a la miniatura correcta.

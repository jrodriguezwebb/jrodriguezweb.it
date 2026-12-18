# YouTube en Cloudflare Workers

El sitio conserva `output: 'export'` para sus páginas. Una Cloudflare Worker sirve los archivos estáticos y ofrece `/api/youtube-videos` como endpoint dinámico; no hace falta reconstruir ni publicar la web cuando subes un vídeo. No necesita una clave de API ni acceso a la cuenta de YouTube.

## Configurar el canal

El canal confirmado por el propietario está configurado en `src/data/youtube-channel.json`:

```json
{
  "channelId": "UCkjB4EnS_nAKdVlKtKfdQBw",
  "channelUrl": "https://www.youtube.com/@Jrodriguezweb",
  "uploadsPlaylistId": "UUkjB4EnS_nAKdVlKtKfdQBw"
}
```

La identidad «Jesús Rodríguez» se verificó en el enlace canónico y el enlace RSS del canal público. La página pública de la lista de subidas identifica al mismo canal como propietario. Si cambias de canal, el identificador real empieza por `UC` y tiene 24 caracteres: no uses el identificador de otro canal ni deduzcas la propiedad de un `@handle`. `channelUrl` también admite un enlace de handle verificado que corresponda a ese identificador.

`uploadsPlaylistId` es opcional: configura el identificador público de la lista de subidas una vez verificado. Permite abrir las publicaciones actuales en el reproductor de YouTube aunque las tarjetas de la web todavía correspondan a una compilación anterior. No se convierte automáticamente un identificador de canal en una lista sin comprobarla.

No se leen archivos `.env` ni se reutiliza ninguna clave de Google existente: esta integración sólo utiliza el archivo público anterior.

## Obtener vídeos

```sh
npm run sync:youtube
npm run build
```

`npm run build` sincroniza el feed Atom público para que la página ya tenga una lista inicial. Después, el navegador consulta `/api/youtube-videos` al cargar la portada y cada dos minutos mientras la pestaña está visible. Combina la respuesta dinámica con la lista estática por ID, evita duplicados, ordena por fecha y conserva como máximo los 15 vídeos más recientes. La Worker mantiene la última respuesta válida por centro de datos; si YouTube falla, la galería conserva lo que ya tenía. Cada registro muestra título, descripción, fecha y miniatura segura. No inventa duraciones, traducciones ni publicaciones de ejemplo.

La actualización suele aparecer en los visitantes activos en unos minutos. No hay un proceso programado permanente: la Worker vuelve a leer YouTube cuando llegan solicitudes después de vencer su caché local de dos minutos.

La interfaz y los títulos visibles de los vídeos cambian entre español e inglés. Las traducciones de títulos se mantienen en `src/data/youtube-title-translations.json`, asociadas por ID de vídeo; al añadir una traducción nueva, agrega allí los textos `es` y `en`. Si falta una traducción, se muestra el título original del feed. El reproductor recibe el idioma de la página.

## Fallos y privacidad

- El feed tiene un tiempo máximo de espera de 8 segundos y un límite de 1 MiB. No se siguen redirecciones ni se permite indicar servidores arbitrarios.
- Si YouTube falla, se reutiliza la última sincronización válida **del mismo canal**. Al cambiar de canal no se muestran datos del canal anterior.
- Sin configuración o sin una copia válida se exporta una sección vacía con su estado correspondiente; el resto del sitio sigue compilando.
- Se rechazan XML malformado, DTD y declaraciones de entidades. Se validan identificadores y fechas y se eliminan duplicados.
- El feed se consulta en la Worker; el navegador sólo solicita el endpoint del mismo sitio. El componente inicial sigue usando la copia de build como respaldo.
- Las miniaturas y los reproductores externos deben cargarse sólo con el permiso de contenido de YouTube o la acción explícita que ofrece la interfaz. Rechazar ese permiso mantiene disponibles los enlaces para abrir YouTube directamente.

## Publicar en Cloudflare

`wrangler.jsonc` configura una Worker con Assets para servir `out/` y ejecutar el script únicamente en `/api/youtube-videos`. Instala Wrangler localmente una vez siguiendo [las instrucciones oficiales de Cloudflare](https://developers.cloudflare.com/workers/wrangler/install-and-update/), luego ejecuta `npm run preview:cloudflare` para revisarlo localmente. Cuando decidas publicarlo, `npm run deploy:cloudflare` compila y sube la Worker con los archivos del sitio. Al desplegarla habrá que asociar el dominio actual de la web a esta Worker; esa configuración remota no se ha cambiado desde esta sesión.

Pruebas locales, sin red:

```sh
npm run test:youtube
```

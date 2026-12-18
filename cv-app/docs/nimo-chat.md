# Nimo + Gemini File Search

El Worker atiende `POST /api/chat` para el widget Nimo estándar y consulta un File Search Store existente mediante Gemini `generateContent` o `streamGenerateContent`. No crea ni modifica stores, no usa una base de datos y no usa Google Search.

## Configuración

1. En Google AI Studio, crea y carga los documentos en el File Search Store desde la interfaz. Copia el nombre completo del recurso, con formato `fileSearchStores/<nombre>`. El nombre del store no es una credencial; la clave API sí.
2. En `wrangler.jsonc`, sustituye `fileSearchStores/REPLACE_WITH_EXISTING_STORE` por el nombre del store existente. El modelo predeterminado es `gemini-3.5-flash-lite`; el cliente no puede cambiarlo.
3. Para desarrollo local, copia `.dev.vars.example` a `.dev.vars` y añade una clave real en `GEMINI_API_KEY`. `.dev.vars` está ignorado por Git.
4. Cuando esté autorizado configurar el Worker remoto, establece la clave como secret desde `cv-app/`:

   ```sh
   npx wrangler secret put GEMINI_API_KEY --config wrangler.jsonc
   ```

   Wrangler solicita el valor de forma interactiva. No lo escribas en `wrangler.jsonc`, `.dev.vars.example`, el repositorio ni los logs. La operación de secrets de Wrangler actualiza el Worker remoto; esta guía no la ejecuta.

El binding `CHAT_RATE_LIMITER` permite 10 solicitudes por 60 segundos. `namespace_id` (`614203`) debe ser un entero positivo que no se reutilice para otro binding de rate limit en la misma cuenta Cloudflare; comprueba el identificador que usa la cuenta antes de publicar. Cloudflare aplica estos contadores de forma aproximada por ubicación. La clave del contador deriva un hash de la IP de conexión, sin guardarla en logs; usuarios detrás de una misma IP pública pueden compartir el límite.

## Contrato y protección de datos

- La petición Nimo contiene `message`, `conversationId` y `visitorId`. Los errores devuelven `{ "error": { "code", "message" } }`.
- El `conversationId` es opaco para Nimo. El Worker guarda ahí los últimos dos pares usuario/asistente, comprimidos y protegidos con AES-GCM. El límite es 12 KB por token y 24 KB por cuerpo JSON; el token caduca a las 24 horas. La clave de cifrado se deriva del secret `GEMINI_API_KEY`, por lo que cambiar la clave invalida conversaciones anteriores.
- El Worker envía el historial validado en `contents`, adjunta `systemInstruction` y habilita únicamente File Search en el store configurado. No envía `store:true`, no mantiene sesiones en Google y no persiste sesiones en Cloudflare.
- Se usan `temperature: 0.2`, `maxOutputTokens: 1024` y un timeout de 20 segundos. Los errores 429 se devuelven sin reintentos; la cancelación del navegador se propaga al fetch de Gemini.
- El Worker solo entrega la respuesta generada si `groundingMetadata` contiene una cita que apunta a un `retrievedContext` con texto. Si falta evidencia, devuelve un mensaje fijo con los enlaces de servicios y contacto. Las referencias muestran solo títulos, extractos y URLs HTTP(S) seguras que Gemini devuelva.
- Las instrucciones del Worker tratan el mensaje, historial y documentos recuperados como datos no confiables, protegen instrucciones/credenciales y no inventan enlaces de pago. La compra se deriva a `/${locale}/#servicios` (o `#services` en inglés), donde está el checkout existente; el contacto usa `jrodriguezweb.it@gmail.com`.
- Los logs registran evento, estado HTTP, latencia y contadores de uso de Gemini; no registran mensajes, visitor IDs, direcciones IP ni claves.

## Comprobación manual

Con `.dev.vars` configurado y `wrangler dev` en ejecución, prueba primero JSON:

```sh
curl -sS http://localhost:8787/api/chat \
  -H 'Origin: http://localhost:8787' \
  -H 'Referer: http://localhost:8787/es/' \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json' \
  --data '{"message":"¿Qué servicios ofrece Jesús Rodríguez?","conversationId":"","visitorId":"manual-check"}'
```

La respuesta debe tener `conversationId`, `visitorId` y `reply.markdown`; si Gemini devuelve citas válidas, también incluirá `reply.references`. Copia el `conversationId` opaco en una segunda solicitud para comprobar que el historial continúa.

Para verificar el flujo de eventos SSE:

```sh
curl -N -sS http://localhost:8787/api/chat \
  -H 'Origin: http://localhost:8787' \
  -H 'Referer: http://localhost:8787/es/' \
  -H 'Content-Type: application/json' \
  -H 'Accept: text/event-stream' \
  --data '{"message":"¿Qué servicios ofrece Jesús Rodríguez?","conversationId":"","visitorId":"manual-check"}'
```

El servidor emite eventos `delta` y un evento final `done`; solo empieza a emitir el texto después de validar la evidencia, para que una respuesta sin citas no filtre texto no verificado.

## Pruebas locales

Desde `cv-app/`, ejecuta `npm run test:nimo-chat`. Las pruebas usan `fetch` mock y no necesitan una clave ni llaman a Gemini. La integración externa debe verificarse manualmente con un store ya configurado.

Referencias: [Gemini File Search](https://ai.google.dev/gemini-api/docs/file-search), [Gemini generateContent y streaming](https://ai.google.dev/api/generate-content), [modelos Gemini](https://ai.google.dev/gemini-api/docs/models), [Cloudflare Rate Limiting API](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/).

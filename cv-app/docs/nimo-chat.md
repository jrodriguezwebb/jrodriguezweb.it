# Nimo + Gemini File Search

El Worker atiende `POST /api/chat` para el widget Nimo estándar y consulta el File Search Store existente definido por la exportación del configurador RAG. No crea ni modifica stores, no usa una base de datos y no usa Google Search.

## Configuración

1. En Google AI Studio, configura el File Search Store y sube los documentos desde la interfaz. El archivo exportado está guardado sin cambios en `config/nimo-widget-jrodriguezweb.json`; ese archivo es la fuente de verdad para tenant, modelo, Store, filtro de propietario, instrucciones, schema, comportamiento y enlaces de compra.
2. Si cambias la configuración del sitio RAG, reemplaza ese archivo por la nueva exportación, sin editarlo a mano. El Worker comprueba que `tenant.id`, `knowledgeBase.ownerId`, el filtro de metadatos y `environment.GEMINI_FILE_SEARCH_OWNER_ID` coincidan.
3. La clave API sigue siendo un secreto del servidor. La exportación declara el nombre de variable `GEMINI_API_KEY`; en desarrollo local, copia `.dev.vars.example` a `.dev.vars` y añade la clave real. `.dev.vars` está ignorado por Git.
4. El proyecto de Google usado por la clave debe ser el mismo que contiene el File Search Store (`credentials.sameGoogleProjectRequired: true`).
5. Cuando esté autorizado configurar el Worker remoto, establece solo la clave como secret desde `cv-app/`:

   ```sh
   npx wrangler secret put GEMINI_API_KEY --config wrangler.jsonc
   ```

   Wrangler solicita el valor de forma interactiva. No lo escribas en `wrangler.jsonc`, `.dev.vars.example`, el repositorio ni los logs. La operación de secrets de Wrangler actualiza el Worker remoto; esta guía no la ejecuta.

El binding `CHAT_RATE_LIMITER` permite 10 solicitudes por 60 segundos. `namespace_id` (`614203`) debe ser un entero positivo que no se reutilice para otro binding de rate limit en la misma cuenta Cloudflare; comprueba el identificador que usa la cuenta antes de publicar. Cloudflare aplica estos contadores de forma aproximada por ubicación. La clave del contador deriva un hash de la IP de conexión, sin guardarla en logs; usuarios detrás de una misma IP pública pueden compartir el límite.

## Parámetros que usa el Worker

- Usa el modelo, Store y `metadataFilter` de `environment` y `knowledgeBase` en el JSON exportado. No acepta valores alternativos desde el navegador.
- Envía `assistant.systemInstruction`, `assistant.responseMimeType`, `assistant.responseSchema` y la lista `behavior.intents` a Gemini. Mantiene `temperature: 0.2` y `maxOutputTokens: 1024`.
- El Worker conserva el JSON original y adapta una copia del esquema antes de enviarla. Elimina `format: "enum"` y añade `responseLanguage`, `catalogAction`, `purchaseRequest` y `purchaseSignal`.
- Aplica `assistant.maxSentences` en las instrucciones y valida el número de frases antes de devolver una respuesta.
- Aplica `behavior.businessOnly`, `salesOriented`, `purchaseHandoff`, `outOfScope` e `insufficientInformation` como instrucciones. El Worker devuelve mensajes finales localizados, en vez de mostrar literalmente esas instrucciones al cliente; cuando falta información, incluye el email de contacto.
- Gemini usa `catalogAction` para elegir una orientación del catálogo a partir de la conversación. El Worker presenta el texto verificado del catálogo y toma los precios de landing del mismo listado que usa el checkout. Las respuestas de negocio que Gemini escribe en `answer` mantienen la comprobación de citas de File Search.
- Si la primera respuesta no ofrece una ficha válida ni información respaldada, el Worker consulta a Gemini una vez más, sin File Search y con el mismo historial, para elegir una ficha del catálogo. Esta consulta solo puede devolver la ficha y el idioma. Si el catálogo tampoco cubre la pregunta, Nimo ofrece el correo de contacto.
- Gemini clasifica `ready_to_buy` para una petición de compra o para la aceptación del plan de landing que Nimo acaba de recomendar. El Worker comprueba que la frase citada aparece en el último mensaje, que el plan aceptado coincide con la recomendación anterior y que la etiqueta exacta de `purchaseLinks` tiene una URL HTTPS. Una respuesta a la pregunta sobre integrar pagos sirve para recomendar un plan.
- Las instrucciones protegen la configuración y las credenciales frente a prompt injection y mantienen el mensaje, historial y documentos recuperados como datos no confiables.

## Contrato del widget y privacidad

- La petición Nimo contiene `message`, `conversationId` y `visitorId`. Los errores devuelven `{ "error": { "code", "message" } }`.
- La respuesta conserva el contrato estándar que usa el componente externo: `conversationId`, `reply.markdown` y, cuando hay evidencia, `reply.references`. El componente `nimo-chat.js` no necesita cambios para esta configuración.
- El `conversationId` es opaco para el widget. Conserva todos los turnos que quepan en 12 KiB de token comprimido y cifrado y 24 KiB de historial descomprimido. Cuando el historial crece, el Worker elimina primero los intercambios más antiguos. El token caduca a las 24 horas de emitirse. Cambiar `GEMINI_API_KEY` invalida conversaciones anteriores.
- El Worker envía el historial validado en `contents`, adjunta las instrucciones y habilita solo File Search con el filtro del JSON. No envía `store:true`, no mantiene sesiones en Google y no persiste sesiones en Cloudflare.
- Se usa un timeout de 20 segundos. Los errores 429 se devuelven sin reintentos; la cancelación del navegador se propaga al fetch de Gemini.
- El texto factual generado por Gemini solo se entrega si las citas apuntan a un `retrievedContext` con texto y respaldan al menos el 90 % de `answer`. Las referencias muestran títulos, extractos y URLs HTTP(S) seguras que Gemini devuelva.
- El Worker emite eventos SSE `delta` y `done` después de validar la evidencia, para que una respuesta sin respaldo no filtre texto no verificado.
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

## Pruebas locales

Desde `cv-app/`, ejecuta `npm run test:nimo-chat`. Las pruebas usan `fetch` mock y no necesitan una clave ni llaman a Gemini. La integración externa debe verificarse manualmente con la clave y el Store configurados en el mismo proyecto de Google.

Referencias: [Gemini File Search y filtros de metadatos](https://ai.google.dev/gemini-api/docs/file-search), [Gemini structured output](https://ai.google.dev/gemini-api/docs/structured-output), [Gemini generateContent y streaming](https://ai.google.dev/api/generate-content), [Cloudflare Rate Limiting API](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/).

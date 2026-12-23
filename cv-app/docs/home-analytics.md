# Analítica de portada ES y EN

El sitio publica eventos en `window.dataLayer` cuando se acepta la analítica. La entrega a GA4 depende de la configuración publicada en GTM-PVPTSQDS.

## Qué analizar

| Pregunta | Eventos | Desglose |
| --- | --- | --- |
| ¿Qué secciones llegan a verse? | section_view, scroll_depth | section_id, percent |
| ¿Qué ofertas despiertan interés? | service_impression → service_offer_open | service_id, placement |
| ¿Qué hacen en la ficha? | service_package_select, service_details_open, service_checkout_start | service_id, package_id |
| ¿Qué vídeos abren? | video_impression → video_open, video_carousel | video_id, video_title, video_category, direction |
| ¿Qué proyectos exploran? | project_impression → project_open, project_filter | project_id, filter_name |
| ¿Cuántas consultas se completan? | contact_open → form_start → generate_lead | form_id, placement |

En Exploraciones compara usuarios únicos por evento y por ID. Para la tasa de apertura de tarjetas filtra por `placement=services` y exige que el mismo usuario haya visto esa oferta antes de abrirla. Separa los clics del menú. Compara los idiomas con `site_locale`. Una apertura rápida puede ocurrir antes de que cuente la impresión. Abrir un vídeo no acredita su reproducción. Iniciar el pago tampoco acredita una venta.

Las impresiones requieren al menos un 50 % de la tarjeta visible durante un segundo continuo con la pestaña activa. Cada tarjeta cuenta una vez por vista de portada. Para las secciones se mide el encabezado.

## Conexión con GA4

1. En vista previa revisa qué etiquetas ya reenvían eventos. Amplía las existentes si corresponde y evita duplicar page_view, clics, descargas o interacciones automáticas de formularios.
2. Para los eventos que falten usa un activador de evento personalizado con coincidencia por expresión regular. Esta lista cubre las acciones principales y excluye page_view.

```
^(section_view|scroll_depth|service_impression|service_offer_open|service_package_select|service_details_open|service_checkout_start|service_quote_click|currency_toggle|video_impression|video_open|video_carousel|project_impression|project_open|project_filter|contact_open|contact_click|form_start|generate_lead|section_navigation|language_switch|link_click|outbound_click|file_download|button_click)$
```

3. En la etiqueta de evento GA4 usa la propiedad del sitio y el nombre dinámico `{{Event}}`. Crea variables de capa de datos para los parámetros de la tabla y para `site_locale` y `placement`. Envía solo los parámetros correspondientes a cada evento. Si agrupas eventos, evita arrastrar valores de eventos anteriores en GTM. Puedes separar etiquetas por familia y limitar cada parámetro opcional con una variable que lea solo el objeto del evento actual.
4. Registra como dimensiones personalizadas de evento los identificadores y categorías que vayas a consultar. Prioriza service_id, placement, site_locale, video_id, video_title, video_category, project_id y section_id. Usa generate_lead como evento clave si el objetivo es recibir consultas.
5. Comprueba en Tag Assistant y DebugView que cada acción llega una vez con el ID correcto y que al rechazar las cookies no se dispara la etiqueta. Verifica una oferta seguida de un vídeo para detectar parámetros residuales. Publica el contenedor tras validar.

[Guía de eventos de Google Tag Manager](https://support.google.com/tagmanager/answer/13034206?hl=es)

## Prueba local

Desde cv-app con las variables públicas de GTM y Web3Forms definidas, ejecuta `node_modules/.bin/next build`, luego `python3 -m http.server 8794 --bind 127.0.0.1 --directory out`. En otra terminal ejecuta `node tests/home-analytics.cjs` con Chrome y Playwright disponibles (puedes indicar el directorio node_modules de Playwright en NODE_PATH). La prueba intercepta las solicitudes externas y comprueba la capa de datos local.

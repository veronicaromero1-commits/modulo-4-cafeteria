# módulo 4 cafeteria - Evaluación NativeScript

Aplicación de ejemplo para una cafetería que cumple con los requisitos del módulo:

1. **Token de Firebase:** `app/services/notifications.service.ts` (configurado con `App_Resources/Android/google-services.json` propio).
2. **Toast de notificaciones entrantes:** `app/services/notifications.service.ts` dentro de `messaging().onMessage(...)` para mostrar promociones o avisos de pedidos.
3. **Social Share (texto):** `app/services/media-share.service.ts` (`shareTextContent`) para compartir el menú o recomendación del día.
4. **Social Share (imagen):** `app/services/media-share.service.ts` (`shareImageContent`) para compartir una foto de café/postre.
5. **Cámara:** `app/services/media-share.service.ts` (`takePhoto`) para tomar foto de una bebida o visita a la cafetería.
6. **Compartir foto de cámara:** `app/services/media-share.service.ts` (`shareCapturedPhoto`) para compartir la foto tomada con la cámara.
7. **Google Maps con cuenta propia:** `app/helpers/map.helper.ts` y `App_Resources/Android/src/main/AndroidManifest.xml` para ubicar la cafetería.
8. **Marker en el mapa:** `app/helpers/map.helper.ts` (`setupMapWithMarker`) marcando la ubicación de la cafetería.
9. **Pruebas Jasmine para reducer de Redux:** `app/store/items.reducer.ts` y `app/store/items.reducer.spec.ts` para gestionar la orden/carrito de la cafetería.
10. **Karma JUnit Reporter:** `karma.conf.js` para generar el reporte de pruebas en XML.
11. 

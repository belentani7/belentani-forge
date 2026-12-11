# BELENTANI — consolidación operativa de proyectos

## Objetivo

Recuperar, completar y consolidar proyectos de código y material creativo desde el PC y Google Drive. Tomar como punto de partida el trabajo ya hecho; entregar resultados verificables y continuar con la siguiente tarea concreta. Este documento es una guía operativa, no una autorización para gasto, publicación, borrado indiscriminado ni lectura de secretos.

## Estado comprobado el 9 de diciembre de 2026

- Drive ya tiene `proyectos codigo` (ID `1Zil9wvpQq9Ok7vqRTNFzLXwDaBBQbtBe`). El índice `00_LEEME_INDICE_MAESTRO.md` declara 44 ZIP consolidados, 32 carpetas y seis documentos. Sus fusiones guardan conflictos bajo `_CONFLICTOS/` y fuentes bajo `_FUENTES_FUSIONADAS/`.
- El índice `00_INDICE_CONSOLIDACION.json` declara 28 proyectos y 44 archivos fuente en un lote anterior, con 1784 entradas repetidas y 444 conflictos conservados. Son cifras del manifiesto previo, no una verificación independiente de cada ZIP.
- PC: `C:\Users\USER\Documents\PROYECTOS` contiene las seis áreas de trabajo y proyectos adicionales. `C:\Users\USER\Documents\BELENTANI_DELIVERY_20261208\5000_ACCIONES_POR_ARCHIVO.csv` tiene 5000 tareas propuestas ligadas a archivos. Una selección de 3000 filas está en `C:\Users\USER\Documents\BELENTANI-CODER-WORKSPACE\estado_json\COLA_3000_REAL_20261209.csv` (3000 filas verificadas, 533718 bytes). Los hallazgos de esa cola son propuestas: comprobar cada archivo antes de modificarlo.
- `rclone` tiene remoto `gdrive:` configurado, pero falla: token caducado sin refresh token. Usar el conector de Drive mientras siga así. `gcloud` instalado no implica permisos de Drive; el informe local de 4 de diciembre menciona un 403 por scopes insuficientes.

## Reglas de ejecución

1. Consultar primero los índices y manifests recientes. No repetir inventario general ya documentado. Preferir la carpeta de Drive y la familia canónica ya existentes.
2. Procesar una familia de proyecto cada vez. Prioridad: universo artístico oficial; Manos Abiertas y proyectos educativos separados; web El Racó; Genesis Studio y herramientas creativas; portafolio y CV; resto. No unir productos distintos para alcanzar una cifra de líneas.
3. Para cada familia: ubicar fuente local, ZIP canónico de Drive y repo remoto si lo hay; registrar IDs, rutas, tamaños y hashes de archivos descargados. Comparar por contenido y estructura. Una fecha o un nombre parecido no demuestran duplicidad.
4. Preservar variantes funcionales y conflictos. Excluir únicamente derivados regenerables de los nuevos paquetes (`node_modules`, caches, builds, mapas de depuración triviales), sin borrar fuentes antiguas. No aplicar `rclone dedupe --dedupe-mode newest` ni sincronización bidireccional destructiva.
5. Trabajar en una copia con nombre de revisión; integrar mejoras comprobables; ejecutar build, prueba o inspección de enlaces adecuada al proyecto. Cada modificación debe tener una razón y una comprobación.
6. Archivar el paquete resultante bajo la familia existente de `proyectos codigo`, con `MANIFEST_FUSION.json` que anote fuentes, hashes, exclusiones, conflictos, archivos aportados y prueba. Verificar tamaño, apertura y manifest del archivo remoto antes de marcar completado. Evitar crear un segundo ZIP canónico con el mismo nombre.
7. El usuario considera útiles las 3000 líneas funcionales de código fuente por proyecto. Medir sin dependencias ni líneas repetidas. Cuando falten, completar funcionalidades reales o integrar por familia coherente; no inflar, borrar ni mezclar proyectos educativos distintos por el umbral.
8. No volcar claves, tokens, JSON de credenciales, chats privados, expedientes ni permisos a prompts, registros, ZIP públicos o GitHub. Un JSON de Google debe contener metadatos de Drive o estado de proyecto, sin credenciales.
9. GitHub queda como fuente/versionado de repos ya conectados. Resolver divergencias antes de push; no crear repositorios nuevos por defecto ni sobrescribir historial. Google Cloud y NVIDIA/Kilo Code sólo si aportan capacidad real, hay autenticación válida y se entiende el coste; no enviar datos privados a modelos externos.
10. Registrar avance por fila: `id`, `fuente`, `ruta`, `familia`, `acción`, `estado` (`pendiente`, `bloqueado`, `en curso`, `completado`), `evidencia`, `destino_drive_id`, `fecha`, `siguiente_paso`. Marcar completado únicamente con evidencia del cambio, no por haber generado un inventario.

## Ciclo continuo

Leer los pendientes concretos, escoger el lote más útil, realizar cambios y verificar. Al cerrar el lote, actualizar la misma cola y crear nuevas filas sólo a partir de fallos o trabajos descubiertos. No duplicar las 5000 filas locales ni fabricar tareas de relleno. Si el entorno queda sin acceso a Drive, conservar el resultado local y anotarlo como bloqueado; retomar por el conector disponible. Publicar un resumen breve de qué proyecto cambió, qué prueba pasó, cuál es el enlace canónico y qué queda pendiente.

## Primeras tareas específicas

1. Comparar `belentani-artist-universe`, `belentani-galaxy` y `belentani.es` con sus fuentes y ZIP de Drive; preservar la identidad del sitio oficial sin temática bíblica en la versión Artist Universe.
2. Recuperar la ruta canónica vigente de Manos Abiertas; comprobar las 142 variantes conservadas en su ZIP antes de integrar cambios, manteniendo el producto educativo separado.
3. Revisar el hallazgo de recursos relativos en `belentani-omega-showcase/immersive-portal/index.html`; identificar si los recursos están en otro directorio antes de copiar o cambiar enlaces.
4. Revisar los `tsconfig.json` señalados por `HALLAZGOS_PRIORIZAR.csv`: JSONC con comentarios o comas no es automáticamente un fallo de TypeScript. Ejecutar el compilador adecuado antes de editar.
5. Mantener el índice maestro de Drive actualizado tras cada paquete efectivamente verificado. Comparar metadatos de los 44 ZIP existentes antes de añadir otros.

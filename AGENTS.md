# AGENTS.md

## ¿Qué es este repositorio

`belentani-forge` contiene el estándar de higiene y configuración base para repositorios del ecosistema BELENTANI / NOIACORE / PVC-U.

## Stack

- HTML estático, Node.js (generador de plataformas)
- Despliegue: destino autorizado por proyecto; no iniciar nuevos despliegues en Vercel sin autorización expresa.

## Cómo ejecutar

1. Clonar o abrir la carpeta en el editor.
2. `node platforma/new-platform.mjs <directorio-destino> --brand "Nombre" --course "Curso completo"`

## Despliegue

No hay configuración de despliegue activa. Verificar antes de publicar:
- HTML: `validate-html.ps1` (reglas de accesibilidad y semántica).

## Política CANONICAL — PVC-U Ω

- Un proyecto propio = un repositorio canónico = una rama de producción `main` = una carpeta activa de Drive = una versión de producción, cuando corresponda.
- No crear ramas, repositorios ni copias paralelas sin autorización expresa. Conservar el historial y las referencias existentes hasta verificar su recuperación.
- Inventariar todas las ramas, commits, tags, releases y versiones autorizadas de Drive. Comparar procedencia, funcionalidad, licencias y pruebas; no fusionar ramas automáticamente ni asumir equivalencia por nombre.
- Integrar solo mejoras verificadas en `main`, respetando límites de privacidad, propiedad y licencias. No trasladar material privado a repositorios públicos sin verificar que su publicación esté autorizada.
- No borrar, forzar push, reescribir historial ni retirar referencias sin comprobar restauración y contar con la autorización que corresponda. Archivar copias descartadas en `ARCHIVE_LEGACY` cuando sea aplicable.
- Cloud-first; reutilizar objetos Git, limitar concurrencia y usar entornos aislados para ejecutar código recuperado. No descargar toda la flota simultáneamente.
- Ejecutar pruebas nativas, escaneo de secretos, build y validaciones funcionales/visuales pertinentes. Marcar los controles no ejecutados como `NOT_RUN`, nunca como aprobados.
- Desplegar únicamente la versión canónica validada al destino autorizado y comprobar URL, rutas, recursos y rollback. Un push no demuestra un despliegue.
- Estas reglas prevalecen sobre planes históricos incompatibles de este repositorio. Priorizar funcionalidad demostrable, no cantidades arbitrarias de líneas de código.

## Seguridad

- No commitear `.env`, claves ni secretos. Usar variables de entorno de usuario.
- Escaneo de secretos: `.gitleaks.toml` (gitleaks).

## Licencia

MIT (código del ecosistema © Pedro Marcos Santos Belentani).

## Idioma de documentación

Português > Español > English + Català

---
Generado automáticamente por NOIACORE forge. Revisar y completar antes de publicar.

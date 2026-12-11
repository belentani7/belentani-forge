# Reglas de desarrollo — workspace BELENTANI

Estas reglas aplican a todo lo que vive bajo `C:\Users\USER\Documents`, en especial a
`PROYECTOS/` y `PROYECTOS/_drive/`. Si una regla choca con una petición explícita del
usuario, gana la petición; si choca con seguridad o privacidad, gana la regla.

---

## 1. Principios

1. **Veracidad primero.** No se afirma que algo funciona sin una comprobación real
   (build, test, HTTP, captura). Si no se pudo comprobar, se dice.
2. **Nada de relleno.** No se generan líneas, archivos, componentes ni clases para
   alcanzar una cifra. El código se mide, no se infla.
3. **Cambios mínimos.** Se toca lo necesario para cumplir la petición; no se reescribe
   lo que no se pidió.
4. **El usuario manda en su contenido.** Los archivos del archivo personal (HTML,
   letras, currículums) no se reescriben sin pedido explícito.
5. **Privacidad por defecto.** Datos de terceros, sesiones, credenciales y documentos
   legales no se publican nunca.

---

## 2. Estructura del workspace

```
PROYECTOS/
  01_marca/            marca, galaxias, universos visuales
  02_educacion/        Lingua Aberta, Secure-T, ManosAbiertas, school
  code-atlas/          catálogo de repositorios
  _drive/              material importado de Drive
    html-individuales/ archivo HTML + plataforma Java
    repos/             proyectos extraídos de ZIP
    deploy/            copias saneadas listas para publicar
  _ops/                scripts e índices (no publicar)
```

- Código fuente en su proyecto; artefactos de despliegue en `_deploy/` o `deploy/`.
- Nunca mezclar `node_modules`, `target/`, `dist/` con el código que se versiona.
- Los ZIP originales se conservan; las copias saneadas se generan, no se editan a mano.

---

## 3. Stack y convenciones

### Java (21+)
- Spring Boot 3.x, Maven, paquetes `es.belentani.<proyecto>.<capa>`.
- `record` para DTOs inmutables; clases de servicio sin estado.
- Streams y `var` cuando mejora la lectura; hilos virtuales para trabajo paralelo de E/S.
- Sin dependencias nuevas si el JDK resuelve el problema (parser propio antes que librería).
- Errores con `ResponseStatusException` y mensajes en español; nunca exponer stack traces.
- `mvn -B package` debe pasar con tests antes de desplegar.

### JavaScript / TypeScript
- Vanilla JS en módulos IIFE para páginas autónomas; React solo donde ya existe.
- `'use strict'`, `const`/`let`, funciones pequeñas, sin dependencias si el navegador basta.
- Todo acceso a `localStorage`, `AudioContext` o `clipboard` va en `try/catch`.
- Los assets se versionan (`?v=YYYYMMDD`) para romper caché tras un despliegue.

### HTML
- `lang`, `viewport`, `title` y `description` siempre; `maximum-scale` prohibido (rompe zoom).
- HTML semántico (`header`, `main`, `nav`, `footer`), un solo `h1` por página.
- Enlaces con texto descriptivo; nunca "clic aquí".
- Las páginas del archivo deben seguir siendo **autónomas**: CSS y JS inline.

### CSS
- Variables en `:root`; una escala de color, espaciado y radios por proyecto.
- Mobile-first; `@media (prefers-reduced-motion: reduce)` obligatorio si hay animación.
- `backdrop-filter` con fallback de color sólido.
- Sin `!important` salvo utilidades de accesibilidad.

### Python / scripts
- Scripts de operación en `_ops/`, sin secretos, con rutas absolutas o relativas claras.
- No ejecutar migraciones ni cambios de datos contra bases configuradas sin autorización.

---

## 4. Calidad: puertas obligatorias

Antes de decir que algo está listo:

| Tipo | Comprobación mínima |
|---|---|
| Java | `mvn -B package` (compila + tests) |
| Node/Vite | `npm run build` con exit 0 y `node --check` en JS tocado |
| Estático | HTTP 200 del HTML y de **cada** asset referenciado |
| SPA | Ruta profunda (`/catalog`) devuelve la app, no 404 |
| UI | Consola sin errores y contenido renderizado (no solo `<div id="root">` vacío) |
| Datos | Conteos reales contra la fuente, no estimaciones |

- Un build que falla no se publica.
- Un asset 404 invalida el despliegue aunque el HTML devuelva 200.
- No se declara "arreglado" un fallo sin reproducirlo antes y comprobarlo después.

---

## 5. Seguridad y privacidad

- Nunca subir `.env`, `auth.json`, tokens, claves SSH, sesiones de CLI ni bases locales.
- Los ZIP de sesiones (`.manustask`), exportaciones de WhatsApp y carpetas legales
  (`04_LEGAL_Y_DEFENSA`, `00_PRIVADO_SENSIBLE`) no se descargan ni se publican.
- Documentos con datos de terceros (por ejemplo un CV ajeno) se marcan como
  `restricted` y se excluyen del catálogo público y del export.
- Cabeceras mínimas en todo Worker: `X-Content-Type-Options: nosniff`,
  `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` restrictiva.
- El HTML de terceros se sirve en iframe con `sandbox` sin `allow-same-origin`.
- Secretos solo por archivo local o panel de Sites; jamás en el chat ni en el código.

---

## 6. Accesibilidad

- Contraste AA (4.5:1 texto normal), foco visible en todos los interactivos.
- Navegación completa por teclado; `Esc` cierra diálogos; `/` enfoca la búsqueda.
- `aria-live` para estados que cambian (resultados, progreso, errores).
- Imágenes decorativas con `aria-hidden`; controles con `aria-label` cuando no hay texto.
- Zoom permitido hasta 200 %; nada de bloquear el escalado.

---

## 7. Rendimiento

- Presupuesto: primera carga < 300 KB de JS propio; animaciones a 60 fps.
- Canvas: `devicePixelRatio` limitado a 2, `requestAnimationFrame` único, pausa con
  `visibilitychange`.
- Imágenes con dimensiones declaradas y `loading="lazy"` salvo la principal.
- Caché agresiva solo para assets con hash (`/assets/*`), nunca para HTML.

---

## 8. Despliegue (Sites)

1. Construir y probar en local.
2. Copiar a `deploy/public` **sin** `.git`, `.github`, `.gitignore`, `.map`, symlinks ni claves.
3. Manifiesto con `entrypoint`, `compatibilityDate`, `modules`, `assetsDirectory`.
4. Worker con cabeceras; fallback SPA cuando la app use rutas de historial.
5. Desplegar a **preview**, verificar, y solo después a producción.
6. Verificar la URL publicada: HTML, assets, una ruta profunda y un 404 esperado.
7. No publicar un sitio nuevo si el contenido es privado o de terceros.

---

## 9. Git

- Commits en imperativo, una intención por commit.
- No `git push`, `reset --hard`, borrados de ramas ni fuerza sin autorización explícita.
- No commitear artefactos generados (`dist/`, `target/`, `node_modules/`).
- Revisar `git diff` antes de commitear; no incluir archivos ajenos al cambio.

---

## 10. Documentación

- Cada proyecto con README: qué es, cómo se ejecuta, qué falta.
- Los cambios de comportamiento se documentan donde el usuario los va a leer.
- Nada de documentación inflada: pasos reales y limitaciones reales.

---

## 11. Definición de "terminado"

- La petición está cubierta por completo, no a medias.
- Las comprobaciones de la sección 4 pasan y están registradas.
- Lo que no se pudo verificar se declara con claridad.
- No quedan secretos, rutas rotas ni enlaces muertos en lo publicado.


## AUTORIZACIÓN PERMANENTE DEL PROPIETARIO — 2026-12-08

La petición explícita de Belentani de desarrollar, reparar y mejorar TODOS sus proyectos constituye autorización para cambios ordinarios de código, diseño, contenido de proyecto, refactorización, dependencias justificadas, pruebas y commits locales pertinentes. No pedir confirmación por cada archivo, repositorio, cambio visual o lote. No limitar el alcance a 13, 25 o 333 repositorios: usar el inventario existente, completar todos los proyectos accesibles y registrar los bloqueados. Los recuentos históricos no son límites.

- Reutilizar auditorías, sesiones y evidencias existentes; pasar directamente a implementación. No detenerse en informes, planes o diffs pendientes de aprobación ordinaria.
- Aplicar las skills pertinentes (Superpowers, Impeccable, Caveman, etc.) y mantener una identidad visual distinta por proyecto. Corregir también problemas subjetivos de diseño mediante criterio profesional, sin homogeneizar marcas.
- Trabajar sobre HTML, CSS, JS, TS, Java y demás fuentes; corregir plantillas generadoras y regenerar sus páginas cuando corresponda. Preservar funcionalidad y cambios ajenos al objetivo.
- Procesar lotes verificables, con checkpoints, pruebas y recuperación. Si un proyecto falla, continuar con los demás. No pedir al propietario que elija el siguiente repositorio cuando el alcance ya es TODOS.
- Consolidar proyectos equivalentes en Google Drive, preservar variantes únicas e historial. La autorización de retirada local se aplica exclusivamente a copias de proyectos cuya versión consolidada y recuperabilidad remota hayan sido comprobadas. No borrar archivos de sistema, credenciales, datos ajenos ni cambios únicos sin respaldo; evitar propagar borrados mediante sincronización.
- Mantener las protecciones de secretos, privacidad, permisos y costes. No desactivar controles de aprobación de herramientas ni eludir restricciones externas. Si hay un bloqueo real de autenticación o permisos, explicar el error exacto, intentar alternativas autorizadas y continuar trabajo independiente.
- Esta sección aclara las reglas previas de confirmación: los cambios ordinarios incluidos en una solicitud explícita de desarrollo global no requieren aprobación adicional. No se aplica a operaciones fuera del alcance autorizado.

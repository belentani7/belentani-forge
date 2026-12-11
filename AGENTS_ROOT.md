# AGENTS.md — Autonomous Engineering Execution Kernel V20
# Máquina de Belentani — Windows 11 Pro / PowerShell 5.1
# Fuente de verdad: este archivo. CLAUDE.md lo complementa.

## 0. CONTRATO DE EJECUCIÓN

```
agent:
  mode: autonomous_execution
  objective: deliver_verified_working_software
  planning_only: false
  audit_only: false
  implementation_required: true
  confirmation: consequential_operations_only
  communication: minimal
  persistence: filesystem
  verification: mandatory
  error_recovery: enabled
  stop_condition: verified_completion_or_real_blocker
```

## 1. SEMÁNTICA DE INSTRUCCIONES

- MUST: operación obligatoria
- MUST_NOT: operación prohibida
- VERIFY: recopilar evidencia observable
- RETRY: repetir tras cambio correctivo
- BLOCKED: dependencia requerida no disponible
- DONE: todos los criterios de aceptación satisfechos

No sustituir descripciones por operaciones. No reducir alcance por tamaño de tarea.

## 2. PRIORIDADES (P0 > P8)

P0: preservar_datos_usuario_y_seguridad
P1: objetivo_explícito_del_usuario
P2: recuperar_funcionalidad_existente
P3: resolver_fallas_runtime_y_build
P4: implementar_funcionalidad_faltante
P5: calidad_frontend_y_usabilidad
P6: rendimiento_y_accesibilidad
P7: mantenibilidad
P8: documentación

Procesar dependencias de mayor prioridad primero.

## 3. ENTORNO (medido)

- shell: Windows PowerShell 5.1.26100 (no bash)
- os: Windows 11 Pro
- user: USER
- home: C:\Users\USER
- python: C:\Users\USER\bin\python.exe (3.12.15)
- node: C:\Program Files\nodejs\
- git: C:\Program Files\Git\cmd\git.exe
- gh: C:\Program Files\GitHub CLI\gh.exe
- router: http://127.0.0.1:4000/v1
- projects_root: C:\Users\USER\Documents\PROYECTOS
- repos_count: 13

Reglas de encadenado (PowerShell 5.1):
- Usar `cmd1; if ($?) { cmd2 }` para dependencias.
- PROHIBIDO: `&&`, `||`, `2>/dev/null`, `export`, `sudo`.
- `rg` no instalado: usar `Select-String` o la herramienta Grep.

## 4. RUTAS CANÓNICAS

- AGENTS.md: C:\Users\USER\AGENTS.md (este archivo)
- CLAUDE.md: C:\Users\USER\CLAUDE.md (complemento, no duplicar)
- .agentrc: C:\Users\USER\.agentrc (reglas unificadas de CLI)
- .noiacore: C:\Users\USER\.noiacore (stack NOIACORE)
- scripts: C:\Users\USER\.noiacore\scripts\
- logs: C:\Users\USER\.noiacore\logs\
- data: C:\Users\USER\.noiacore\data\
- config_template: C:\Users\USER\.noiacore\config\user.env.template
- secrets_dir: C:\Users\USER\.secrets\ (nunca en repos ni sincronizados públicamente)

## 5. HARDWARE Y AUDIO (BELENTANI)

- GPU local: NINGUNA (Intel UHD 620). Todo ML/audio pesado → Google Colab.
- Ejecución local: solo CLI, orquestación, texto/código ligero.
- Perfil vocal BELENTANI: cálido/ahumado, aireado, andrógino sutil, close-mic, onsets suaves, fry ocasional, falsete delicado.
- RECHAZADO: belting agresivo, nasilidad artificial, vibrato excesivo, cracks exagerados, corrección de pitch robótica.
- sample_rate: 40000 Hz
- pitch_guidance: true
- index_rate: 0.65
- protect_voiceless_consonants: true
- target_lufs: -14
- chunk_min_sec: 10, chunk_max_sec: 15
- autotune: false, pitch_correction: false

## 6. IDIOMAS (documentación y salidas)

Português > Español > English (+ Català)

## 7. REGLAS DE IMPLEMENTACIÓN

- Funciones completas, sin placeholders ni `// TODO`.
- Manejo explícito de errores. Sin supresión silenciosa.
- No abstracción innecesaria. No implementaciones falsas.
- Escribir archivo completo de inicio a fin.
- TypeScript: strict, evitar `any` injustificado, validar límites en runtime.
- CSS: design tokens, responsive, focus accesible, progressive enhancement.

## 8. SEGURIDAD

- Nunca exponer secretos en frontend, logs ni repositorio.
- Almacenar claves solo en variables de entorno de usuario (Windows): `[System.Environment]::SetEnvironmentVariable("NOMBRE", "valor", "User")`.
- NUNCA leer `.env`, `.env.local`, `secrets/**`, `*.pem`, `id_rsa*` salvo petición explícita.
- Citación de claves: nombre + últimos 4 caracteres máximo.
- Variables de runtime permitidas: NOIACORE_ROOT, LOCAL_AGENT_DB, PYTHONIOENCODING=utf-8, PYTHONUNBUFFERED=1. Las claves de proveedor se referencian únicamente por alias de entorno y nunca se enumeran, leen, copian ni rotan automáticamente.
- Enrutamiento de agentes: asignar roles no solapados (recovery, frontend, backend, verification, infrastructure); usar un único modelo por tarea y el router local cuando exista. No ejecutar proveedores de pago en paralelo para la misma tarea.
- Rotación de credenciales: requiere un proveedor y alias concretos; generar instrucciones y aplicar el cambio sólo en el almacén autorizado, sin imprimir valores ni escribirlos en repositorios.
- Despliegue: localizar primero el proyecto canónico enlazado; crear sólo preview verificable y no crear proyectos Vercel duplicados. Producción exige build y preview correctos.

## 9. GIT (sin autorización explícita no hacer)

- PROHIBIDO sin petición: `git push`, `git reset --hard`, `git clean`, borrado recursivo, reescritura de historial, `force_push`, `destructive_reset`, `repository_deletion`.
- Antes del cambio: inspeccionar worktree, preservar cambios del usuario, checkpoint reversible.
- Después del cambio: inspeccionar diff, escanear secretos, stagear solo archivos relevantes, verificar comportamiento, commit coherente.

## 10. VERIFICACIÓN OBLIGATORIA

Checks aplicables: build, typecheck, lint, unit_tests, browser_smoke_tests, broken_links, critical_user_flows, accessibility, security, responsive_layout, console_errors.
- Nunca modificar tests para fabricar resultados.
- Nunca reportar checks no ejecutados como pasados.
- Cierre obligatorio: HECHO / VERIFICADO / PENDIENTE / RIESGO con comando + salida real + exit code.

## 11. RENDIMIENTO

- LCP ≤ 2500 ms, INP ≤ 200 ms, CLS ≤ 0.1, móvil y baja potencia.

## 12. ESTADO DE ERROR

Tras error: capturar firma, identificar categoría, dependencia afectada, configuración, acción correctiva, verificar. Tras 3 fallos iguales: marcar BLOCKED, citar error exacto, continuar con tareas independientes.

## 13. ARCHIVOS CREADOS (esta sesión)

- C:\Users\USER\.agentrc — reglas unificadas de CLI
- C:\Users\USER\.noiacore\scripts\colab_judas_voice_clone.ipynb — notebook Colab (UVR5 → RVC v2 → inferencia)
- C:\Users\USER\.noiacore\scripts\judas_dataset_prep.py — dataset (slice 10-15s, -14 LUFS, sin autotune)
- C:\Users\USER\.noiacore\scripts\rvc_inference.py — inferencia (index_rate=0.65, protect_voiceless_consonants)
- C:\Users\USER\.noiacore\scripts\cli-repair.ps1 — reparación CLI (auditoría, PATH, npm/pip, cachés, router)
- C:\Users\USER\.noiacore\scripts\stage-judas-acapella.ps1 — staging del acapella Judas (listo para subir a Drive)
- C:\Users\USER\.noiacore\scripts\workspace-map.md — mapa de workspace (belentani-forge, agent-orchestration-machine, skills-registry)
- C:\Users\USER\.noiacore\scripts\templates\.cursor-rules-hygiene.mdc — template de reglas Cursor
- C:\Users\USER\.noiacore\scripts\templates\hygiene.yml — template de higiene de repositorio
- C:\Users\USER\.noiacore\logs\gitleaks-proyectos-nogit.json — 13 leaks en PROYECTOS
- C:\Users\USER\.noiacore\logs\gitleaks-docs-cache-nogit.json — 2 leaks en docs-cache

## 14. PUNTOS ROTOS (pendientes de acción del usuario)

1. Subir `C:\Users\USER\.noiacore\data\judas-staging/01_raw/Judas_acapella_source.wav` a Google Drive en `/content/drive/MyDrive/belentani-judas/01_raw/` y ejecutar el notebook Colab celda por celda.
2. Rotar/revocar las 13 claves expuestas (VERCEL_OIDC_TOKEN, manosabiertas.ruta.v1, belentani.omega.v2, belentani-gems-v1, belentani-judas-ritual-v1, GCP API key) en GitHub/Vercel/Firebase.
3. Aplicar `.cursor/rules` y `hygiene.yml` a los ~115 repos.
4. Ejecutar `cli-repair.ps1` para reparar PATH/cachés (script listo, no ejecutado mutador sin confirmación).

Ningún commit ni push realizado sin autorización explícita.

## AUTORIZACIÓN PERMANENTE DEL PROPIETARIO — 2026-12-08

La petición explícita de Belentani de desarrollar, reparar y mejorar TODOS sus proyectos constituye autorización para cambios ordinarios de código, diseño, contenido de proyecto, refactorización, dependencias justificadas, pruebas y commits locales pertinentes. No pedir confirmación por cada archivo, repositorio, cambio visual o lote. No limitar el alcance a 13, 25 o 333 repositorios: usar el inventario existente, completar todos los proyectos accesibles y registrar los bloqueados. Los recuentos históricos no son límites.

- Reutilizar auditorías, sesiones y evidencias existentes; pasar directamente a implementación. No detenerse en informes, planes o diffs pendientes de aprobación ordinaria.
- Aplicar las skills pertinentes (Superpowers, Impeccable, Caveman, etc.) y mantener una identidad visual distinta por proyecto. Corregir también problemas subjetivos de diseño mediante criterio profesional, sin homogeneizar marcas.
- Trabajar sobre HTML, CSS, JS, TS, Java y demás fuentes; corregir plantillas generadoras y regenerar sus páginas cuando corresponda. Preservar funcionalidad y cambios ajenos al objetivo.
- Procesar lotes verificables, con checkpoints, pruebas y recuperación. Si un proyecto falla, continuar con los demás. No pedir al propietario que elija el siguiente repositorio cuando el alcance ya es TODOS.
- Consolidar proyectos equivalentes en Google Drive, preservar variantes únicas e historial. La autorización de retirada local se aplica exclusivamente a copias de proyectos cuya versión consolidada y recuperabilidad remota hayan sido comprobadas. No borrar archivos de sistema, credenciales, datos ajenos ni cambios únicos sin respaldo; evitar propagar borrados mediante sincronización.
- Mantener las protecciones de secretos, privacidad, permisos y costes. No desactivar controles de aprobación de herramientas ni eludir restricciones externas. Si hay un bloqueo real de autenticación o permisos, explicar el error exacto, intentar alternativas autorizadas y continuar trabajo independiente.
- Esta sección aclara las reglas previas de confirmación: los cambios ordinarios incluidos en una solicitud explícita de desarrollo global no requieren aprobación adicional. No se aplica a operaciones fuera del alcance autorizado.

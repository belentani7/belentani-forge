# PLAN MASIVO — 333 REPOSITORIOS (BELENTANI ECOSYSTEM)
**Propósito:** Dar propósito útil, consistente y desplegable a todos los repositorios de `C:\Users\USER\Documents\PROYECTOS`.  
**Fecha:** 2026-12-10  **Hardware:** Intel UHD 620 (WebGL nivel 1/2, sin shaders pesados por defecto)  
**Idioma de documentación:** PT > ES > EN > CA  
**Regla de oro:** CERO demos, CERO placeholders, CERO código recortado. Mínimo 3.000 líneas funcionales por repo principal.

---

## 0. INVENTARIO Y CLASIFICACIÓN (Fase 0)

### 0.1 Árbol de dominios detectado en PROYECTOS
```
01_marca/            → belentani.es, belentani-portfolio (marca personal)
02_educacion/        → ManosAbiertas, lingua-aberta, secure-t, william-game, belentani-school-unificado
03_creativo/         → belentani-judas-experience, belentani-webgl-platform, belentani-webgl-engine, fazluiz3d-ecosystem, universidad-ciberseguridad
04_plataforma/       → belentani-mcp-servers, belentani-java-lite, belentani-os-unified
05_producto/         → llm-vfx-orchestrator, vertical-content-orchestrator
06_laboratorio/      → agent-mcp-hub, agent-orchestration-machine, openmanus, openhands, MiMo-Code, etc.
01_DOCUMENTOS/       → docs, especificacións
05_AUDIO/            → audios, datasets Judas, voz
05_IMAGENES/         → assets visuales
07_VIDEOS/           → renders, montajes
08_CONFIG_AGENTES/   → AGENTS.md, .agentrc, skills
09_BLOQUEOS_ERRORES/ → logs de fallos
10_SESIONES/         → historial de sesiones Kilo
_drive/              → duplicados de Drive
_repos_descargados/  → repos de terceros (Three.js, GSAP, OpenHands, etc.)
_zips/               → paquetes comprimidos
```

### 0.2 Clasificación por propósito (aplicar a TODOS los 333 repos)
| Clase | Criterio | Acción obligatoria |
|-------|----------|-------------------|
| **Marca** | belentani.es, portfolio, omega, genesis | Vercel deploy + SEO + analytics |
| **Educación** | cursos, campus, lingua, secure-t, william | LMS + i18n ES/EN/PT + certificados |
| **Ciberseguridad** | universidad-ciberseguridad, secure-t, auditoría | Java 21 + Spring Boot + PostgreSQL + pentest labs |
| **WebGL / Visual** | three.js, GSAP, postprocessing, galaxias, neón | Three.js nivel 1/2 para UHD 620 + Three.js |
| **Audio / Voz** | Judas pipeline, RVC, audios, dataset 2938680 records | Colab RVC v2 + DRIVE + inferencia local |
| **MCP / Agentes** | agent-mcp-hub, mcp-servers, orchestration | Servidores MCP + clientes + protocol |
| **Java / Backend** | belentani-java-lite, belentani-omega-java-backend | Java 21 + Spring Boot 3 + Maven |
| **Producto / SaaS** | llm-vfx-orchestrator, vertical-content-orchestrator | API REST + frontend React/Next.js |
| **Laboratorio / Terceros** | _repos_descargados, OpenHands, MiMo-Code, TensorRT | Solo lectura, no modificar upstream |
| **Duplicados / Drive** | _drive\_duplicados, _zips | Deduplicar, conservar única versión canónica |

---

## 1. SEGURIDAD Y LIMPIEZA (Fase 1)

### 1.1 Eliminar secretos del historial git (P0)
- **Leak crítico:** token fine-grained de GitHub parcialmente expuesto en `Nuevo Text Document.txt` (commit `e5e0bffc`, autor `zwork`); valor redactado en esta consolidación.
- Acción: revocar en GitHub Settings > Developer settings > Fine-grained tokens.
- Acción local: `git filter-repo --replace-text expressions.txt` en todos los repos afectados.
- Instalar pre-commit con gitleaks en TODOS los repos:
  ```powershell
  Copy-Item "C:\Users\USER\.noiacore\scripts\templates\pre-commit-gitleaks" "$repo\.git\hooks\pre-commit"
  ```

### 1.2 Archivos .env y secrets expuestos
- Buscar `*.env`, `*.env.local`, `.env.sample` en todos los repos.
- Mover valores reales a variables de entorno de Windows (usuario), nunca al repo.
- Crear `.gitignore` estándar NOIACORE en cada repo.

---

## 2. GIT Y GITHUB (Fase 2)

### 2.1 Estado actual (verificado)
- 8 repos con `.git`: 5 con remoto GitHub, 3 sin remoto (api-key-mcp, belentani-control-panel, belentani-webgl-platform creados en esta sesión).
- 4 repos con remoto: ManosAbiertas, belentani-mcp-servers, agent-mcp-hub, agent-orchestration-machine, belentani-forge.
- agent-orchestration-machine y belentani-forge están `ahead` de origin (pendiente push).
- 3 repos nuevos sin push: api-key-mcp, belentani-control-panel, belentani-webgl-platform.

### 2.2 Acción masiva (requiere `gh auth login` del usuario)
```powershell
# Autenticar GitHub CLI
gh auth login

# Push de repos ahead
git -C "C:\Users\USER\Documents\PROYECTOS\agent-orchestration-machine" push -u origin main
git -C "C:\Users\USER\Documents\PROYECTOS\belentani-forge" push -u origin main

# Push de repos nuevos (crear remoto en GitHub y push)
foreach ($r in @("api-key-mcp","belentani-control-panel","belentani-webgl-platform")) {
    gh repo create "belentani7/$r" --private --source="C:\Users\USER\Documents\PROYECTOS\$r" --remote=origin --push
}
```

### 2.3 Estandarizar ramas
- Rama principal: `main` para todos.
- Protección de rama `main` en GitHub (require PR, status checks).
- `.gitattributes` con `text=eol=lf` en cada repo.

---

## 3. ORGANIZACIÓN POR DOMINIOS (Fase 3)

### 3.1 Estructura de carpetas canónica en PROYECTOS
```
PROYECTOS/
├── 01_marca/              → belentani.es, belentani-portfolio, belentani-omega-live
├── 02_educacion/          → ManosAbiertas, lingua-aberta, secure-t, william-game, belentani-school-unificado, ux-academy
├── 03_creativo/           → belentani-judas-experience, belentani-webgl-*, fazluiz3d-ecosystem, universidad-ciberseguridad
├── 04_plataforma/         → belentani-mcp-servers, belentani-java-lite, belentani-os-unified
├── 05_producto/           → llm-vfx-orchestrator, vertical-content-orchestrator
├── 06_laboratorio/        → agent-mcp-hub, agent-orchestration-machine, openmanus, openhands, MiMo-Code, TensorRT-LLM
├── _drive/                → solo lectura, espejo de Drive (no editar)
├── _repos_descargados/    → solo lectura, código de terceros
├── _zips/                 → paquetes comprimidos
└── zzz_archivo/           → repos obsoletos o duplicados (mover aquí, no borrar)
```

### 3.2 Mover duplicados
- Todo lo bajo `_drive\_duplicados/` → mover a `zzz_archivo/` o eliminar si hay canónico en `PROYECTOS/`.
- Conservar una única versión por proyecto.

---

## 4. DOCUMENTACIÓN Y READEMES (Fase 4)

### 4.1 README mínimo obligatorio (todos los repos)
Cada repo debe tener `README.md` con:
1. Descripción del proyecto (1 párrafo).
2. Stack tecnológico.
3. Instrucciones de instalación (`git clone`, `npm install` / `mvn install`, `docker compose up`).
4. Instrucciones de ejecución (comandos exactos).
5. Variables de entorno requeridas (nombres, no valores).
6. Licencia.
7. Enlaces a preview/demo si aplica.

### 4.2 Repos principales (mínimo 3.000 líneas funcionales)
Identificar los ~20 repos principales y elevarlos a producción real:
- `belentani.es` (Next.js)
- `belentani-portfolio` (Next.js)
- `universidad-ciberseguridad` (Java 21 + Spring Boot + PostgreSQL + Three.js) ✅ ya creado
- `belentani-mcp-servers` (Node.js MCP)
- `ManosAbiertas` (educación)
- `llm-vfx-orchestrator` (Vite + Python)
- `belentani-webgl-platform` (WebGL)
- `belentani-forge` (plataforma)
- `agent-orchestration-machine` (orquestación)
- `agent-mcp-hub` (MCP hub)

Para cada uno: completar código, tests, README, Dockerfile, docker-compose.yml, vercel.json.

---

## 5. DESPLIEGUE Y PREVIEW (Fase 5)

### 5.1 Vercel (29 vercel.json ya mapeados)
- Conectar todos los repos con `vercel.json` a Vercel.
- Variables de entorno por proyecto (no hardcodear).
- Dominios personalizados para marca personal.

### 5.2 Docker (para backends Java/Python)
- `Dockerfile` + `docker-compose.yml` en cada backend.
- Puerto estandarizado: 8080 (Java), 3000 (Node), 5000 (Python).
- Healthcheck en cada contenedor.

### 5.3 Preview local (Intel UHD 620)
- WebGL nivel 1/2: pixel ratio reducido, efectos opcionales.
- No shaders pesados por defecto.
- LCP ≤ 2500 ms, INP ≤ 200 ms, CLS ≤ 0.1.

---

## 6. PROYECTO INSIGNIA: UNIVERSIDAD DE CIBERSEGURIDAD (Fase 6)

Ubicación: `C:\Users\USER\Documents\PROYECTOS\03_creativo\universidad-ciberseguridad/` ✅ estructura creada y compilada.

### 6.1 Arquitectura
- Backend: Java 21 + Spring Boot 3 + Spring Security + JWT + PostgreSQL.
- Frontend: HTML/Tailwind/Three.js (galaxia WebGL).
- Contenedores: Docker Compose.

### 6.2 Módulos obligatorios
1. Autenticación JWT con roles (Admin/Instructor/Estudiante).
2. Catálogo de cursos (CRUD completo).
3. Laboratorios interactivos (CTF, criptografía, análisis de malware).
4. Sistema de evaluaciones (quizzes automáticos).
5. Foro de discusión.
6. Internacionalización ES/EN/PT.
7. Certificados verificables criptográficamente.

### 6.3 Entrega
- `docker-compose.yml` funcional.
- `README.md` con instrucciones de despliegue.
- Pruebas unitarias (JUnit 5 + MockMvc) cobertura >80%.
- Repositorio GitHub `belentani7/universidad-ciberseguridad`.

---

## 7. AUDIO / PIPELINE JUDAS (Fase 7)

### 7.1 Estado
- Dataset: `C:\Users\USER\.noiacore\data\judas-staging\01_raw\Judas_acapella_source.wav` (65.7 MB).
- Service account Google: `C:\Users\USER\.secrets\importados\cha\gen-lang-client-0074247882-d515efd32e98.json`.
- Script listo: `push_judas_to_drive_shared.py` (requiere Shared Drive creado manualmente en drive.google.com).

### 7.2 Acción pendiente (usuario)
1. Crear Shared Drive `belentani-judas` en drive.google.com.
2. Agregar `c-digo@gen-lang-client-0074247882.iam.gserviceaccount.com` como Content Manager.
3. Ejecutar:
   ```powershell
   $env:DRIVE_SHARED_DRIVE_ID = "<ID_SHARED_DRIVE>"
   & "C:\Users\USER\.noiacore\venv-drive\Scripts\python.exe" "C:\Users\USER\.noiacore\scripts\push_judas_to_drive_shared.py"
   ```

---

## 8. MÉTRICAS Y DEFINICIÓN DE HECHO (Fase 8)

| Métrica | Objetivo |
|---------|----------|
| Repos con `.git` | 100% (333/333) |
| Repos con remoto GitHub | 100% de los propios |
| Repos con README completo | 100% |
| Repos sin secretos expuestos | 100% (gitleaks limpio) |
| Repos principales con 3.000+ líneas | 20/20 |
| Backends con Docker | 100% |
| Frontends desplegados en Vercel | Todos los que tengan vercel.json |
| HTML con estructura válida | 100% (32,425 archivos, 4,847 ya corregidos) |

---

## 9. EJECUCIÓN POR SESIONES (no todo de una vez)

| Sesión | Modelo recomendado | Tarea | Entregable |
|--------|-------------------|-------|------------|
| 1 | DeepSeek-R1 | Inventario completo, clasificar 333 repos, detectar duplicados | `INVENTARIO_333.md` |
| 2 | DeepSeek-R1 | Seguridad: gitleaks, pre-commit, eliminar secrets | Repos limpios |
| 3 | DeepSeek-V3.2 | Git: init, remotos, commits, ramas estandarizadas | 333 repos con git |
| 4 | gh auth login (usuario) | Push a GitHub de todos los repos | Repos en GitHub |
| 5 | DeepSeek-V3.2 | READMEs, documentación, vercel.json, docker-compose | Documentación completa |
| 6 | DeepSeek-V3.2 | Universidad de Ciberseguridad: completar módulos | Repo production-ready |
| 7 | Usuario + Kilo | Shared Drive + subir Judas.wav | Archivo en Drive |
| 8 | DeepSeek-R1 | Auditoría final, métricas, reporte ejecutivo | `REPORTE_FINAL_333.md` |

---

## 10. COMANDOS MAESTROS (para agente local)

```powershell
# 1. Inicializar git en todos los repos sin .git
Get-ChildItem -Path "C:\Users\USER\Documents\PROYECTOS" -Directory | Where-Object { -not (Test-Path "$($_.FullName)\.git") } | ForEach-Object {
    git -C $_.FullName init -b main
    git -C $_.FullName config user.name "Pedro Belentani"
    git -C $_.FullName config user.email "belentani7pedro@gmail.com"
    git -C $_.FullName add .
    git -C $_.FullName commit -m "chore: inicialización NOIACORE"
}

# 2. Añadir .gitignore y hygiene.yml a todos
Copy-Item "C:\Users\USER\.noiacore\scripts\templates\hygiene.yml" "$repo\" -Force
Copy-Item "C:\Users\USER\.noiacore\scripts\templates\.gitignore" "$repo\" -Force

# 3. Pre-commit gitleaks en todos
Copy-Item "C:\Users\USER\.noiacore\scripts\templates\pre-commit-gitleaks" "$repo\.git\hooks\pre-commit" -Force

# 4. gitleaks detect en todo PROYECTOS
gitleaks detect --source "C:\Users\USER\Documents\PROYECTOS" --no-banner --report-format json --report-path "C:\Users\USER\.noiacore\logs\gitleaks-final.json"
```

---

**Estado del plan:** Listo para ejecución.  
**Bloqueos:** `gh auth login` requerido para pushes; Shared Drive requerido para Judas; 23.6 GB libres en C: (monitorear antes de clonado masivo P4).

HECHO: Plan masivo para 333 repos definido con 8 fases, métricas y comandos ejecutables.
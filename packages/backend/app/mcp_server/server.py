"""
MCP (Model Context Protocol) Server for BELENTANI University.
Exposes tools for AI agents (Cline, Claude Code, etc.) to interact with the platform.
Transport: stdio (for local CLI agents) or SSE (for remote).
"""

from mcp.server.fastmcp import FastMCP
from sqlalchemy import select, func
from sqlalchemy.orm import selectinload

from app.core.config import get_settings
from app.db.session import AsyncSessionLocal
from app.db.models import Course, Module, Resource, User, UserProgress, Credential


settings = get_settings()

# Initialize MCP server
mcp = FastMCP(settings.MCP_SERVER_NAME)


# ===================== RESOURCE TOOLS =====================

@mcp.tool()
async def buscar_curso(slug: str) -> str:
    """
    Busca un curso por su slug y devuelve información completa incluyendo módulos.
    Útil para que el agente obtenga la estructura curricular antes de generar contenido.
    """
    async with AsyncSessionLocal() as session:
        result = await session.execute(
            select(Course)
            .options(selectinload(Course.modules))
            .where(Course.slug == slug)
        )
        course = result.scalar_one_or_none()

        if not course:
            return f"No se encontró curso con slug: {slug}"

        modules_info = []
        for module in sorted(course.modules, key=lambda m: m.order):
            modules_info.append(
                f"  Módulo {module.order}: {module.title} ({module.slug}) - "
                f"{module.estimated_hours}h - {'Publicado' if module.is_published else 'Borrador'}"
            )

        return (
            f"CURSO: {course.title}\n"
            f"Slug: {course.slug}\n"
            f"Categoría: {course.category}\n"
            f"Nivel: {course.level}\n"
            f"Duración: {course.duration_weeks} semanas\n"
            f"Descripción: {course.description}\n"
            f"Módulos ({len(course.modules)}):\n" + "\n".join(modules_info)
        )


@mcp.tool()
async def buscar_modulo(course_slug: str, module_slug: str) -> str:
    """
    Busca un módulo específico dentro de un curso y devuelve su contenido Markdown completo.
    """
    async with AsyncSessionLocal() as session:
        result = await session.execute(
            select(Module)
            .join(Course)
            .options(selectinload(Module.resources))
            .where(Course.slug == course_slug, Module.slug == module_slug)
        )
        module = result.scalar_one_or_none()

        if not module:
            return f"No se encontró módulo {module_slug} en curso {course_slug}"

        resources_info = []
        for resource in sorted(module.resources, key=lambda r: r.order):
            resources_info.append(
                f"  [{resource.order}] {resource.title} ({resource.type}) - "
                f"{'Público' if resource.is_public else 'Privado'}"
            )

        return (
            f"MÓDULO: {module.title}\n"
            f"Curso: {course_slug}\n"
            f"Orden: {module.order}\n"
            f"Horas estimadas: {module.estimated_hours}\n"
            f"Publicado: {'Sí' if module.is_published else 'No'}\n\n"
            f"CONTENIDO (Markdown):\n{module.content_md}\n\n"
            f"RECURSOS ({len(module.resources)}):\n" + "\n".join(resources_info)
        )


@mcp.tool()
async def buscar_recurso_por_termino(termino: str, categoria: str = None, limite: int = 5) -> str:
    """
    Busca recursos educativos por término en título o contenido (búsqueda textual simple).
    Para búsqueda semántica usa buscar_recurso_semantico.
    """
    async with AsyncSessionLocal() as session:
        query = select(Resource).where(
            Resource.is_public == True
        ).where(
            Resource.title.ilike(f"%{termino}%") | Resource.content_md.ilike(f"%{termino}%")
        )

        if categoria:
            query = query.join(Module).join(Course).where(Course.category == categoria)

        query = query.limit(limite)
        result = await session.execute(query)
        resources = result.scalars().all()

        if not resources:
            return f"No se encontraron recursos con término: {termino}"

        output = []
        for r in resources:
            content_preview = (r.content_md or "")[:300] + "..." if r.content_md else "Sin contenido interno"
            output.append(
                f"RECURSO: {r.title}\n"
                f"  Tipo: {r.type}\n"
                f"  URL: {r.url or 'Interno'}\n"
                f"  Contenido: {content_preview}\n"
            )

        return f"RESULTADOS PARA '{termino}' ({len(resources)} encontrados):\n\n" + "\n".join(output)


@mcp.tool()
async def listar_cursos(categoria: str = None, solo_publicos: bool = True) -> str:
    """
    Lista todos los cursos disponibles, opcionalmente filtrados por categoría.
    """
    async with AsyncSessionLocal() as session:
        query = select(Course)
        if solo_publicos:
            query = query.where(Course.is_public == True)
        if categoria:
            query = query.where(Course.category == categoria)
        query = query.order_by(Course.category, Course.order)

        result = await session.execute(query)
        courses = result.scalars().all()

        if not courses:
            return "No se encontraron cursos."

        output = []
        for c in courses:
            output.append(
                f"- {c.title} ({c.slug}) | {c.category} | {c.level} | {c.duration_weeks} sem | "
                f"{'Público' if c.is_public else 'Privado'}"
            )

        return f"CURSOS DISPONIBLES ({len(courses)}):\n" + "\n".join(output)


# ===================== VALIDATION TOOLS =====================

@mcp.tool()
async def validar_estructura_curso(course_slug: str) -> str:
    """
    Valida la estructura de un curso: verifica que todos los módulos tengan contenido,
    recursos, orden correcto, etc. Devuelve reporte de problemas.
    """
    async with AsyncSessionLocal() as session:
        result = await session.execute(
            select(Course)
            .options(selectinload(Course.modules).selectinload(Module.resources))
            .where(Course.slug == course_slug)
        )
        course = result.scalar_one_or_none()

        if not course:
            return f"Curso no encontrado: {course_slug}"

        issues = []
        warnings = []

        if not course.modules:
            issues.append("Curso sin módulos")
        else:
            for i, module in enumerate(sorted(course.modules, key=lambda m: m.order)):
                if module.order != i:
                    warnings.append(f"Módulo '{module.title}' tiene orden {module.order}, esperado {i}")

                if not module.content_md or len(module.content_md.strip()) < 100:
                    issues.append(f"Módulo '{module.title}': contenido muy corto o vacío")

                if not module.resources:
                    warnings.append(f"Módulo '{module.title}': sin recursos asociados")
                else:
                    for resource in module.resources:
                        if resource.type == "article" and (not resource.content_md or len(resource.content_md) < 50):
                            warnings.append(f"  Recurso '{resource.title}': artículo sin contenido sustancial")

        report = [f"VALIDACIÓN DE CURSO: {course.title} ({course_slug})", ""]

        if issues:
            report.append("❌ ERRORES CRÍTICOS:")
            report.extend([f"  - {issue}" for issue in issues])
            report.append("")

        if warnings:
            report.append("⚠️ ADVERTENCIAS:")
            report.extend([f"  - {warning}" for warning in warnings])
            report.append("")

        if not issues and not warnings:
            report.append("✅ Estructura válida sin problemas detectados.")

        return "\n".join(report)


@mcp.tool()
async def validar_higiene_repo(ruta_repo: str) -> str:
    """
    Verifica si un repositorio cumple con los estándares NOIACORE:
    - Presencia de .gitignore, gitleaks.toml, NOIACORE_STANDARDS.md
    - Ausencia de CDNs en HTML/JS
    - Sin secretos en código
    """
    import os
    import subprocess

    report = [f"REPORTE DE HIGIENE NOIACORE: {ruta_repo}", ""]

    if not os.path.exists(ruta_repo):
        return f"❌ Ruta no existe: {ruta_repo}"

    # Check required files
    required = [".gitignore", "gitleaks.toml", "NOIACORE_STANDARDS.md"]
    for req in required:
        path = os.path.join(ruta_repo, req)
        if os.path.exists(path):
            report.append(f"✅ {req} presente")
        else:
            report.append(f"❌ {req} FALTANTE")

    # Check for CDNs
    cdn_patterns = [
        "cdn.jsdelivr.net",
        "cdnjs.cloudflare.com",
        "unpkg.com",
        "fonts.googleapis.com",
        "cdn.tailwindcss.com"
    ]
    cdn_found = []
    for root, dirs, files in os.walk(ruta_repo):
        dirs[:] = [d for d in dirs if d not in {'.git', 'node_modules', 'dist', 'build', '__pycache__', '.venv', 'venv'}]
        for file in files:
            if file.endswith(('.html', '.js', '.ts', '.tsx', '.jsx', '.vue', '.svelte')):
                filepath = os.path.join(root, file)
                try:
                    with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
                        content = f.read()
                        for pattern in cdn_patterns:
                            if pattern in content:
                                cdn_found.append(f"{file}: {pattern}")
                except Exception:
                    pass

    if cdn_found:
        report.append("\n❌ CDNs DETECTADOS (prohibido en NOIACORE):")
        for cdn in cdn_found[:10]:  # Limit output
            report.append(f"  - {cdn}")
        if len(cdn_found) > 10:
            report.append(f"  ... y {len(cdn_found) - 10} más")
    else:
        report.append("\n✅ Sin CDNs detectados")

    # Run gitleaks if available
    try:
        result = subprocess.run(
            ["gitleaks", "detect", "--source", ruta_repo, "--config", os.path.join(ruta_repo, "gitleaks.toml"), "--no-banner", "--verbose"],
            capture_output=True, text=True, timeout=30
        )
        if result.returncode == 0:
            report.append("\n✅ gitleaks: Sin secretos detectados")
        else:
            report.append("\n❌ gitleaks: SECRETOS DETECTADOS")
            report.append(result.stdout[:500])
    except FileNotFoundError:
        report.append("\n⚠️ gitleaks no instalado, saltando escaneo de secretos")
    except subprocess.TimeoutExpired:
        report.append("\n⚠️ gitleaks timeout")

    return "\n".join(report)


# ===================== USER/PROGRESS TOOLS =====================

@mcp.tool()
async def obtener_progreso_usuario(user_id: int, course_slug: str = None) -> str:
    """
    Obtiene el progreso de un usuario, opcionalmente filtrado por curso.
    """
    async with AsyncSessionLocal() as session:
        query = select(UserProgress).options(selectinload(UserProgress.module).selectinload(Module.course))
        query = query.where(UserProgress.user_id == user_id)

        if course_slug:
            query = query.join(Module).join(Course).where(Course.slug == course_slug)

        result = await session.execute(query)
        progress = result.scalars().all()

        if not progress:
            return f"Sin progreso para usuario {user_id}" + (f" en curso {course_slug}" if course_slug else "")

        output = [f"PROGRESO USUARIO {user_id}:"]
        for p in progress:
            module = p.module
            course = module.course
            output.append(
                f"  [{course.slug}] {module.title} - "
                f"{'✅ Completado' if p.completed else '⏳ En progreso'} "
                f"- Score: {p.score or 'N/A'} - Tiempo: {p.time_spent_seconds // 60} min"
            )

        return "\n".join(output)


@mcp.tool()
async def emitir_credencial(user_id: int, course_slug: str, credential_type: str = "certificate") -> str:
    """
    Emite una credencial (certificado/badge) para un usuario al completar un curso.
    Verifica que el usuario haya completado todos los módulos.
    """
    import uuid
    from datetime import datetime, timedelta

    async with AsyncSessionLocal() as session:
        # Verify user
        user = await session.get(User, user_id)
        if not user:
            return f"Usuario no encontrado: {user_id}"

        # Verify course
        course_result = await session.execute(select(Course).where(Course.slug == course_slug))
        course = course_result.scalar_one_or_none()
        if not course:
            return f"Curso no encontrado: {course_slug}"

        # Verify all modules completed
        modules_result = await session.execute(
            select(Module).where(Module.course_id == course.id)
        )
        modules = modules_result.scalars().all()

        progress_result = await session.execute(
            select(UserProgress).where(
                UserProgress.user_id == user_id,
                UserProgress.module_id.in_([m.id for m in modules])
            )
        )
        progress = {p.module_id: p for p in progress_result.scalars().all()}

        incomplete = [m for m in modules if m.id not in progress or not progress[m.id].completed]
        if incomplete:
            return f"Usuario no ha completado todos los módulos. Faltantes: {[m.title for m in incomplete]}"

        # Create credential
        credential_id = f"BEL-{course_slug.upper()}-{uuid.uuid4().hex[:8].upper()}"
        expires_at = datetime.utcnow() + timedelta(days=365 * 2)  # 2 years

        credential = Credential(
            user_id=user_id,
            course_id=course.id,
            credential_type=credential_type,
            credential_id=credential_id,
            expires_at=expires_at,
            verification_url=f"https://belentani.es/verify/{credential_id}"
        )
        session.add(credential)
        await session.commit()

        return (
            f"✅ CREDENCIAL EMITIDA\n"
            f"ID: {credential_id}\n"
            f"Usuario: {user.username} ({user.email})\n"
            f"Curso: {course.title}\n"
            f"Tipo: {credential_type}\n"
            f"Expira: {expires_at.strftime('%Y-%m-%d')}\n"
            f"Verificación: https://belentani.es/verify/{credential_id}"
        )


# ===================== ENTRY POINT =====================

def main():
    """Entry point for stdio transport."""
    mcp.run(transport="stdio")


if __name__ == "__main__":
    main()
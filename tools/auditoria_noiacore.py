#!/usr/bin/env python3
r"""
Auditoría Masiva NOIACORE — Escanea todos los repos Git en PROYECTOS
Genera: AUDITORIA_MAESTRA_NOIACORE.json + reporte Markdown
Ubicación canónica: C:\Users\USER\Documents\PROYECTOS\tools\auditoria_noiacore.py
"""

import os
import subprocess
import json
from pathlib import Path
from datetime import datetime
from concurrent.futures import ThreadPoolExecutor, as_completed

# ===================== CONFIGURACIÓN NOIACORE =====================
MIN_LINEAS_CODIGO = 3000
DIRECTORIO_RAIZ = Path.home() / "Documents" / "PROYECTOS"
EXTENSIONES_VALIDAS = {'.py', '.js', '.ts', '.tsx', '.jsx', '.java', '.html', '.css', '.md', '.json', '.yml', '.yaml', '.go', '.rs', '.cpp', '.c', '.h'}
IGNORE_DIRS = {'.git', 'node_modules', '__pycache__', 'venv', '.venv', 'dist', 'build', 'target', '.next', '.vercel', 'coverage', '.turbo'}
MAX_WORKERS = 4
# =================================================================

def ejecutar_git(ruta, comando):
    try:
        resultado = subprocess.run(comando, cwd=ruta, capture_output=True, text=True, check=True, timeout=10)
        return resultado.stdout.strip()
    except Exception:
        return None

def contar_lineas_codigo(ruta):
    total_lineas = 0
    archivos_analizados = 0
    try:
        for root, dirs, files in os.walk(ruta):
            dirs[:] = [d for d in dirs if d not in IGNORE_DIRS]
            for file in files:
                if Path(file).suffix in EXTENSIONES_VALIDAS:
                    file_path = Path(root) / file
                    try:
                        with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
                            lineas = [linea for linea in f if linea.strip() and not linea.strip().startswith(('#', '//', '/*', '*'))]
                            total_lineas += len(lineas)
                            archivos_analizados += 1
                    except Exception:
                        pass
    except Exception:
        pass
    return total_lineas, archivos_analizados

def analizar_readme(ruta):
    readme_path = Path(ruta) / "README.md"
    if not readme_path.exists():
        return {"has_readme": False, "promise": "", "coherent": False}
    try:
        contenido = readme_path.read_text(encoding='utf-8', errors='ignore')
        keywords_backend = ['api', 'backend', 'fastapi', 'django', 'spring', 'express', 'server', 'database', 'db', 'sql']
        keywords_frontend = ['react', 'vue', 'svelte', 'next', 'frontend', 'ui', 'component', 'webgl', 'three.js']
        menciona_backend = any(k in contenido.lower() for k in keywords_backend)
        menciona_frontend = any(k in contenido.lower() for k in keywords_frontend)
        tiene_backend = any(Path(ruta).rglob(f"*{ext}") for ext in ['.py', '.java', '.go', '.rs'])
        tiene_frontend = any(Path(ruta).rglob(f"*{ext}") for ext in ['.tsx', '.jsx', '.vue', '.svelte'])
        coherente = True
        if menciona_backend and not tiene_backend:
            coherente = False
        if menciona_frontend and not tiene_frontend:
            coherente = False
        promise = contenido[:500].replace('\n', ' ')
        return {"has_readme": True, "promise": promise, "coherent": coherente}
    except Exception:
        return {"has_readme": True, "promise": "Error leyendo README", "coherent": False}

def detectar_lenguaje(ruta):
    ext_count = {}
    try:
        for root, dirs, files in os.walk(ruta):
            dirs[:] = [d for d in dirs if d not in IGNORE_DIRS]
            for file in files:
                ext = Path(file).suffix
                if ext in EXTENSIONES_VALIDAS:
                    ext_count[ext] = ext_count.get(ext, 0) + 1
    except Exception:
        pass
    if not ext_count:
        return "unknown"
    top = max(ext_count.items(), key=lambda x: x[1])
    lang_map = {'.py': 'Python', '.js': 'JavaScript', '.ts': 'TypeScript', '.tsx': 'TypeScript/React', '.jsx': 'React', '.java': 'Java', '.go': 'Go', '.rs': 'Rust', '.html': 'HTML', '.css': 'CSS'}
    return lang_map.get(top[0], top[0])

def auditar_repositorio(ruta_git):
    ruta = Path(ruta_git).parent
    nombre_repo = ruta.name

    commits_totales = ejecutar_git(ruta, ['git', 'rev-list', '--all', '--count'])
    ultimo_commit = ejecutar_git(ruta, ['git', 'log', '-1', '--format=%cd', '--date=short'])
    contribuyentes = ejecutar_git(ruta, ['git', 'shortlog', '-sn'])

    lineas_codigo, archivos = contar_lineas_codigo(ruta)
    readme_info = analizar_readme(ruta)
    lenguaje = detectar_lenguaje(ruta)

    es_produccion = lineas_codigo >= MIN_LINEAS_CODIGO and (commits_totales and int(commits_totales) > 10)
    clasificacion = "PRODUCCIÓN" if es_produccion else "CANDIDATO_A_FUSION_O_DEPRECACION"
    if int(commits_totales or 0) > 1000:
        clasificacion = "FORK_EXTERNO"

    return {
        "nombre": nombre_repo,
        "ruta": str(ruta),
        "categoria": ruta.parent.name if ruta.parent != DIRECTORIO_RAIZ else "raiz",
        "commits_totales": int(commits_totales) if commits_totales else 0,
        "ultimo_commit": ultimo_commit,
        "contribuyentes": contribuyentes.split('\n')[:5] if contribuyentes else [],
        "lineas_codigo_real": lineas_codigo,
        "archivos_logica": archivos,
        "lenguaje_predominante": lenguaje,
        "readme": readme_info,
        "clasificacion": clasificacion
    }

def encontrar_repos_git(raiz):
    repos = []
    for item in raiz.iterdir():
        if item.is_dir() and (item / ".git").exists():
            repos.append(str(item / ".git"))
    for cat_dir in raiz.iterdir():
        if cat_dir.is_dir() and not cat_dir.name.startswith('.'):
            for item in cat_dir.iterdir():
                if item.is_dir() and (item / ".git").exists():
                    repos.append(str(item / ".git"))
    return repos

def main():
    print(f"🔍 Iniciando auditoría NOIACORE en: {DIRECTORIO_RAIZ}")
    repos_git = encontrar_repos_git(DIRECTORIO_RAIZ)
    print(f"📦 Encontrados {len(repos_git)} repositorios Git")

    resultados = []
    with ThreadPoolExecutor(max_workers=MAX_WORKERS) as executor:
        future_to_repo = {executor.submit(auditar_repositorio, rg): rg for rg in repos_git}
        for future in as_completed(future_to_repo):
            rg = future_to_repo[future]
            try:
                datos = future.result()
                resultados.append(datos)
                status = "🟢" if datos['clasificacion'] == "PRODUCCIÓN" else "🟡" if datos['clasificacion'] == "CANDIDATO_A_FUSION_O_DEPRECACION" else "🔵"
                print(f"  {status} {datos['nombre']}: {datos['lineas_codigo_real']:,} LOC, {datos['commits_totales']} commits, {datos['lenguaje_predominante']}")
            except Exception as e:
                print(f"  ❌ Error en {rg}: {e}")

    resultados.sort(key=lambda x: x['lineas_codigo_real'], reverse=True)

    produccion = [r for r in resultados if r['clasificacion'] == 'PRODUCCIÓN']
    candidatos = [r for r in resultados if r['clasificacion'] == 'CANDIDATO_A_FUSION_O_DEPRECACION']
    forks = [r for r in resultados if r['clasificacion'] == 'FORK_EXTERNO']

    informe = {
        "fecha": datetime.now().isoformat(),
        "directorio_raiz": str(DIRECTORIO_RAIZ),
        "total_repositorios": len(resultados),
        "repos_produccion": len(produccion),
        "repos_candidatos_fusion": len(candidatos),
        "repos_forks_externos": len(forks),
        "total_lineas_codigo": sum(r['lineas_codigo_real'] for r in resultados),
        "total_commits": sum(r['commits_totales'] for r in resultados),
        "detalle": resultados
    }

    json_path = DIRECTORIO_RAIZ / "AUDITORIA_MAESTRA_NOIACORE.json"
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(informe, f, indent=2, ensure_ascii=False)
    print(f"\n✅ JSON guardado en: {json_path}")

    md_path = DIRECTORIO_RAIZ / "AUDITORIA_RESUMEN.md"
    with open(md_path, 'w', encoding='utf-8') as f:
        f.write(f"# Resumen Auditoría NOIACORE - {datetime.now().strftime('%Y-%m-%d')}\n\n")
        f.write(f"- **Total repos:** {len(resultados)}\n")
        f.write(f"- **Producción:** {len(produccion)}\n")
        f.write(f"- **Candidatos fusión:** {len(candidatos)}\n")
        f.write(f"- **Forks externos:** {len(forks)}\n")
        f.write(f"- **Total LOC:** {sum(r['lineas_codigo_real'] for r in resultados):,}\n\n")

        f.write("## 🟢 PRODUCCIÓN\n\n")
        for r in produccion:
            f.write(f"- **{r['nombre']}** ({r['categoria']}): {r['lineas_codigo_real']:,} LOC, {r['commits_totales']} commits, {r['lenguaje_predominante']}, último: {r['ultimo_commit']}\n")

        f.write("\n## 🟡 CANDIDATOS FUSIÓN/DEPRECACIÓN\n\n")
        for r in candidatos:
            f.write(f"- **{r['nombre']}** ({r['categoria']}): {r['lineas_codigo_real']:,} LOC, {r['commits_totales']} commits, {r['lenguaje_predominante']}\n")

        f.write("\n## 🔵 FORKS EXTERNOS (no tocar)\n\n")
        for r in forks:
            f.write(f"- **{r['nombre']}**: {r['commits_totales']} commits\n")

    print(f"✅ Markdown guardado en: {md_path}")
    print("\n🎯 ACCIÓN REQUERIDA: Revisar AUDITORIA_RESUMEN.md y ejecutar plan de 3 pasos en AUDITORIA_MAESTRA_NOIACORE.md")

if __name__ == "__main__":
    main()
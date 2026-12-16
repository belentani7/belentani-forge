import os
import shutil
from pathlib import Path

PROYECTOS_ROOT = Path(r"C:\Users\USER\Documents\PROYECTOS")
STANDARDS_SOURCE = PROYECTOS_ROOT / "04_plataforma" / "belentani-forge"

FILES_TO_PROPAGATE = [
    ".gitleaks.toml",
    "hygiene.yml",
    "AGENTS.md",
    ".cursorrules"
]

def propagate_standards():
    count = 0
    # Listar todos los subdirectorios en las áreas
    for area in ["01_marca", "02_educacion", "03_creativo", "04_plataforma", "05_producto", "06_laboratorio"]:
        area_path = PROYECTOS_ROOT / area
        if not area_path.exists(): continue
        
        for repo in area_path.iterdir():
            if repo.is_dir() and (repo / ".git").exists():
                print(f"[*] Aplicando higiene a: {repo.name}")
                for file_name in FILES_TO_PROPAGATE:
                    src = STANDARDS_SOURCE / file_name
                    dst = repo / file_name
                    if src.exists():
                        shutil.copy2(src, dst)
                
                # Crear estructura .cursor/rules si no existe
                cursor_rules_dir = repo / ".cursor" / "rules"
                cursor_rules_dir.mkdir(parents=True, exist_ok=True)
                src_rule = STANDARDS_SOURCE / ".cursor" / "rules" / "hygiene.mdc"
                if src_rule.exists():
                    shutil.copy2(src_rule, cursor_rules_dir / "hygiene.mdc")
                
                count += 1
    print(f"\n[DONE] Higiene aplicada a {count} repositorios.")

if __name__ == "__main__":
    propagate_standards()

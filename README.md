# belentani-forge

Estándar de higiene y configuración base para repositorios del ecosistema **BELENTANI / NOIACORE / PVC-U**.

## ¿Qué es

Este repositorio contiene los archivos de configuración compartidos que se aplican a la raíz de cada repositorio del ecosistema:

- `hygiene.yml` — Estándar de higiene de repositorio (versión 1).
- `.gitleaks.toml` — Reglas de detección de secretos (gitleaks).
- `.gitignore` — Exclusión de metadatos del SO, bytecode Python y reportes.
- `.cursor/rules/hygiene.mdc` — Reglas de Cursor para higiene.

## Idioma de documentación

Português > Español > English > Català

## Uso

Copiar los archivos de este repositorio a la raíz de cualquier repositorio del ecosistema BELENTANI:

```
hygiene.yml
.gitleaks.toml
.gitignore
.cursor/rules/hygiene.mdc
```

## Seguridad

Este repositorio no contiene secretos. Todas las reglas de gitleaks están diseñadas para detectar claves expuestas en otros repositorios del ecosistema y bloquearlas antes del commit.

## Licencia

MIT (código de configuración © Pedro Marcos Santos Belentani).

Uso permitido: copie, adapte y aplique en sus propios repositorios.  
No se autoriza la reventa de estos archivos de configuración como obra propia.

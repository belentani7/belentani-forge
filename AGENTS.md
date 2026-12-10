# AGENTS.md

## ¿Qué es este repositorio

`belentani-forge` contiene el estándar de higiene y configuración base para repositorios del ecosistema BELENTANI / NOIACORE / PVC-U.

## Stack

- HTML estático, Node.js (generador de plataformas)
- Despliegue: Vercel

## Cómo ejecutar

1. Clonar o abrir la carpeta en el editor.
2. `node platforma/new-platform.mjs <directorio-destino> --brand "Nombre" --course "Curso completo"`

## Despliegue

No hay configuración de despliegue activa. Verificar antes de publicar:
- HTML: `validate-html.ps1` (reglas de accesibilidad y semántica).

## Seguridad

- No commitear `.env`, claves ni secretos. Usar variables de entorno de usuario.
- Escaneo de secretos: `.gitleaks.toml` (gitleaks).

## Licencia

MIT (código del ecosistema © Pedro Marcos Santos Belentani).

## Idioma de documentación

Português > Español > English + Català

---
Generado automáticamente por NOIACORE forge. Revisar y completar antes de publicar.

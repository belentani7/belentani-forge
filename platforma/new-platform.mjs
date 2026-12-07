/**
 * Kit de plataforma BELENTANI — crea una plataforma completa a partir del
 * template de referencia (lingua-aberta/platforma-ingles).
 *
 * Uso:
 *   node platforma/new-platform.mjs <directorio-destino> --brand "Nombre" --course "Curso"
 *
 * Copia el sitio, sustituye la marca y regenera el curso con el generador.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const template = path.resolve(__dirname, '..', '..', '02_educacion', 'lingua-aberta', 'platforma-ingles');

const args = process.argv.slice(2);
const target = args[0];
if (!target) {
  console.error('Falta el directorio destino. Ej: node platforma/new-platform.mjs ./mi-plataforma --brand "Mi Marca"');
  process.exit(2);
}
const getArg = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const brand = getArg('--brand', 'Mi Plataforma');
const course = getArg('--course', 'Curso completo');

if (!fs.existsSync(template)) {
  console.error('No encuentro el template en', template);
  process.exit(2);
}

fs.cpSync(template, target, { recursive: true, filter: (src) => !src.includes('node_modules') });

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else {
      const ext = path.extname(p);
      if (['.html', '.json', '.js', '.css', '.svg', '.md'].includes(ext)) {
        let s = fs.readFileSync(p, 'utf8');
        s = s.replaceAll('Lingua Aberta', brand).replaceAll('Curso completo de inglés', course);
        fs.writeFileSync(p, s, 'utf8');
      }
    }
  }
}
walk(target);

// Regenerar páginas con el generador del propio template copiado.
try {
  execFileSync(process.execPath, ['scripts/generate.mjs'], { cwd: target, stdio: 'inherit' });
} catch (e) {
  console.error('No se pudo regenerar:', e.message);
}

console.log(`Plataforma creada en ${target}`);
console.log(`Marca: ${brand} · Curso: ${course}`);
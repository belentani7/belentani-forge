/** BELENTANI platform kit. Run with an existing reviewed template directory. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
const here = path.dirname(fileURLToPath(import.meta.url));
const [destination, ...options] = process.argv.slice(2);
function option(name, fallback) {
  const i = options.indexOf(name);
  if (i < 0) return fallback;
  if (!options[i + 1] || options[i + 1].startsWith('--')) throw new Error(`Missing value: ${name}`);
  return options[i + 1];
}
function inside(parent, child) {
  const relative = path.relative(parent, child);
  return relative === '' || (!relative.startsWith('..' + path.sep) && relative !== '..' && !path.isAbsolute(relative));
}
let staging;
try {
  if (!destination || destination.startsWith('--')) throw new Error('Usage: node platforma/new-platform.mjs <destination> --template <directory> --brand <name> --course <name>');
  const template = fs.realpathSync(option('--template', process.env.BELENTANI_PLATFORM_TEMPLATE || path.resolve(here, '..', '..', '02_educacion', 'lingua-aberta', 'platforma-ingles')));
  const target = path.resolve(destination);
  const parent = fs.realpathSync(path.dirname(target));
  const resolvedTarget = path.join(parent, path.basename(target));
  if (inside(template, resolvedTarget) || inside(resolvedTarget, template)) throw new Error('Template and destination must not overlap');
  if (fs.existsSync(resolvedTarget)) throw new Error('Destination already exists; refusing to overwrite');
  if (!fs.statSync(path.join(template, 'scripts', 'generate.mjs')).isFile()) throw new Error('Template generator missing');
  const brand = option('--brand', 'Mi Plataforma');
  const course = option('--course', 'Curso completo');
  staging = fs.mkdtempSync(path.join(parent, '.forge-stage-'));
  const blocked = new Set(['.git', 'node_modules', '.env']);
  fs.cpSync(template, staging, { recursive: true, filter: source => !blocked.has(path.basename(source)) && !path.basename(source).startsWith('.env.') && !fs.lstatSync(source).isSymbolicLink() });
  function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.isFile() && ['.html', '.json', '.js', '.css', '.svg', '.md'].includes(path.extname(p))) {
        fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replaceAll('Lingua Aberta', () => brand).replaceAll('Curso completo de inglés', () => course), 'utf8');
      }
    }
  }
  walk(staging);
  execFileSync(process.execPath, ['scripts/generate.mjs'], { cwd: staging, stdio: 'inherit' });
  if (fs.existsSync(resolvedTarget)) throw new Error('Destination appeared during generation; refusing to overwrite');
  fs.renameSync(staging, resolvedTarget);
  staging = undefined;
  console.log(`Plataforma creada en ${resolvedTarget}`);
} catch (error) {
  console.error(`Forge: ${error.message}`);
  process.exitCode = !destination || destination.startsWith('--') ? 2 : 1;
} finally {
  if (staging) fs.rmSync(staging, { recursive: true, force: true });
}

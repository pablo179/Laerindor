import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.join(__dirname, '..');
const jsonPath = path.join(pkgRoot, 'src/colors/colors.json');

function isColorPalette(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }
  const vals = Object.values(value);
  if (vals.length === 0) {
    return false;
  }
  return vals.every(v => typeof v === 'string' && v.length > 0);
}

function normalizeHex(hex) {
  const s = String(hex).trim();
  if (/^#[0-9a-fA-F]{3,8}$/.test(s)) {
    return `#${s.slice(1).toUpperCase()}`;
  }
  return s;
}

function emitTs(name, palette) {
  const lines = Object.entries(palette).map(
    ([key, raw]) => `  ${key}${name.replace(/^./, name[0].toUpperCase())}: '${normalizeHex(raw)}',`
  );
  return `// Generated from src/colors/colors.json - do not edit by hand.

export const ${name} = {
${lines.join('\n')}
};

export default ${name};
`;
}

function emitCss(name, palette) {
  const lines = Object.entries(palette).map(
    ([key, raw]) => `  --${name}-color-${key}: ${normalizeHex(raw).toLowerCase()};`
  );
  return `/* Generated from src/colors/colors.json - do not edit by hand. */

:root {
${lines.join('\n')}
}
`;
}

function main() {
  const raw = fs.readFileSync(jsonPath, 'utf8');
  const data = JSON.parse(raw);
  for (const [name, palette] of Object.entries(data)) {
    if (!isColorPalette(palette)) {
      continue;
    }
    const base = path.join(pkgRoot, 'src/colors', name);
    fs.writeFileSync(`${base}.ts`, emitTs(name, palette));
    fs.writeFileSync(`${base}.css`, emitCss(name, palette));
    process.stdout.write(`generated src/colors/${name}.ts and ${name}.css\n`);
  }
}

main();

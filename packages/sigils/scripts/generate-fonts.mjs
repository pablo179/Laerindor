import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.join(__dirname, '..');
const jsonPath = path.join(pkgRoot, 'src/fonts/fonts.json');

function isStringRecord(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }
  const vals = Object.values(value);
  if (vals.length === 0) {
    return false;
  }
  return vals.every(v => typeof v === 'string' && v.length > 0);
}

function emitConstObject(name, obj, valueFormatter) {
  const lines = Object.entries(obj).map(
    ([k, v]) => `  ${k}: ${valueFormatter(v)},`
  );
  return `export const ${name} = {\n${lines.join('\n')}\n} as const;`;
}

function emitFontTs(themeName, themeRoles, weights, styles) {
  const families = emitConstObject(
    'fontFamilies',
    themeRoles,
    v => `'${String(v).replace(/'/g, "\\'")}'`
  );
  const w = emitConstObject('fontWeights', weights, v => String(v));
  const s = emitConstObject(
    'fontStyles',
    styles,
    v => `'${String(v).replace(/'/g, "\\'")}'`
  );
  return `// Generated from src/fonts/fonts.json - do not edit by hand.

${families}

${w}

${s}

export type FontFamily = keyof typeof fontFamilies;
export type FontWeight = keyof typeof fontWeights;
export type FontStyle = keyof typeof fontStyles;

export interface Font {
  family: FontFamily;
  weight: FontWeight;
  style: FontStyle;
}
`;
}

function emitFontCss(themeName, themeRoles, fontSources) {
  const usedFamilies = [...new Set(Object.values(themeRoles))].sort();
  const blocks = [];
  for (const fam of usedFamilies) {
    const faces = fontSources[fam];
    if (!Array.isArray(faces) || faces.length === 0) {
      throw new Error(
        `fonts.json: fontSources["${fam}"] must be a non-empty array (theme "${themeName}")`
      );
    }
    for (const face of faces) {
      const weightIsNumber = typeof face.weight === 'number';
      const weightIsRange = Array.isArray(face.weight) && face.weight.length === 2 &&
        face.weight.every(w => typeof w === 'number');
      if (!face.path || (!weightIsNumber && !weightIsRange)) {
        throw new Error(
          `fonts.json: each face needs "path" and a numeric weight or [min, max] range (${fam} in theme "${themeName}")`
        );
      }
      const weightValue = weightIsRange ? face.weight.join(' ') : face.weight;
      const style = face.style ?? 'normal';
      const format = face.format ?? 'truetype';
      blocks.push(`@font-face {
  font-family: '${fam.replace(/'/g, "\\'")}';
  font-weight: ${weightValue};
  font-style: ${style};
  font-display: swap;
  src: url('${face.path}') format('${format}');
}`);
    }
  }
  return `/* Generated from src/fonts/fonts.json - do not edit by hand. */

${blocks.join('\n\n')}
`;
}

function main() {
  const raw = fs.readFileSync(jsonPath, 'utf8');
  const data = JSON.parse(raw);

  if (!data.families || !data.fontSources || !data.weights || !data.styles) {
    throw new Error(
      'fonts.json must include families, fontSources, weights, and styles'
    );
  }

  for (const [themeName, themeRoles] of Object.entries(data.families)) {
    if (!isStringRecord(themeRoles)) {
      continue;
    }
    const ts = emitFontTs(themeName, themeRoles, data.weights, data.styles);
    const css = emitFontCss(themeName, themeRoles, data.fontSources);
    const base = path.join(pkgRoot, 'src/fonts', themeName);
    fs.writeFileSync(`${base}.ts`, ts);
    fs.writeFileSync(`${base}.css`, css);
    process.stdout.write(
      `generated src/fonts/${themeName}.ts and ${themeName}.css\n`
    );
  }
}

main();

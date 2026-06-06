import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.join(__dirname, '..');
const codegenScript = path.join(__dirname, 'run-codegen.mjs');
const watchScript = path.join(__dirname, 'watch-codegen.mjs');

const require = createRequire(import.meta.url);
const tscJs = path.join(
  path.dirname(require.resolve('typescript/package.json')),
  'lib',
  'tsc.js'
);

const codegen = spawnSync(process.execPath, [codegenScript], {
  cwd: pkgRoot,
  stdio: 'inherit',
});

if (codegen.status !== 0) {
  process.exit(codegen.status ?? 1);
}

process.stdout.write('[dev] Starting codegen watch + tsc -w\n\n');

const watch = spawn(process.execPath, [watchScript], {
  cwd: pkgRoot,
  stdio: 'inherit',
  env: { ...process.env, SIGILS_WATCH_SKIP_INITIAL: '1' },
});

const tsc = spawn(
  process.execPath,
  [tscJs, '-w', '-p', path.join(pkgRoot, 'tsconfig.json')],
  { cwd: pkgRoot, stdio: 'inherit' }
);

let intentionalStop = false;

function shutdown() {
  intentionalStop = true;
  try {
    watch.kill('SIGINT');
  } catch {
    //ignore
  }
  try {
    tsc.kill('SIGINT');
  } catch {
    //ignore
  }
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

watch.on('exit', code => {
  if (!intentionalStop) {
    process.exit(0);
  }
  try {
    tsc.kill('SIGTERM');
  } catch {
    //ignore
  }
  process.exit(code ?? 0);
});

tsc.on('exit', code => {
  if (intentionalStop) {
    process.exit(0);
  }
  try {
    watch.kill('SIGTERM');
  } catch {
    //ignore
  }
  process.exit(code ?? 0);
});

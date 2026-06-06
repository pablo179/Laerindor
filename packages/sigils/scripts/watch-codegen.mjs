import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.join(__dirname, '..');
const srcDir = path.join(pkgRoot, 'src');
const codegenScript = path.join(__dirname, 'run-codegen.mjs');

function* walkJsonFiles(dir) {
  if (!fs.existsSync(dir)) {
    return;
  }
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      yield* walkJsonFiles(full);
    } else if (entry.isFile() && entry.name.endsWith('.json')) {
      yield full;
    }
  }
}
function runCodeGen() {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [codegenScript], {
      cwd: pkgRoot,
      stdio: 'inherit',
    });
    child.on('error', reject);
    child.on('close', code => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`codegen exited with ${code}`));
      }
    });
  });
}

let debounceTimer;
function scheduleCodegen(reason) {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    process.stdout.write(`\n[watch:codegen] ${reason} - running codegen...\n`);
    runCodeGen().catch(err => {
      process.stderr.write(`[watch:codegen] ${err.message}\n`);
    });
  }, 150);
}

function jsonParentDirs() {
    const dirs = new Set();
    for(const file of walkJsonFiles(srcDir)) {
        dirs.add(path.dirname(file));
    }
    return [...dirs];
}

async function main() {
    // eslint-disable-next-line turbo/no-undeclared-env-vars
    const skipInitial = process.env.SIGILS_WATCH_SKIP_INITIAL === '1';
    if(!skipInitial) {
        process.stdout.write(`[watch:codegen] Running initial codegen...`);
        await runCodeGen();
    }

    const dirs = jsonParentDirs();
    if(dirs.length === 0) {
        process.stderr.write(`[watch:codegen] No JSON files under ${srcDir}`);
        process.exit(1);
    }
    for(const dir of dirs) {
        fs.watch(dir, (event, filename) => {
            if (!filename || !String(filename).endsWith('.json')) {
                return;
            }
            scheduleCodegen(`change in ${path.relative(pkgRoot, path.join(dir, filename))}`);
        });
        process.stdout.write(
            `[watch:codegen] Watching ${path.relative(pkgRoot, dir)}/*.json\n`,
        );
    }

    process.stdout.write('[watch:codegen] Ready.\n');
}

main().catch((err) => {
    process.stderr.write(`${err.stack || err}\n`);
    process.exit();
})

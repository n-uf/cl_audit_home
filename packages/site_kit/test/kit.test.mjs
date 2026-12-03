// The kit's own tests: look/ must not import content/, and same-as.sh must tell equal kits from different ones.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve, sep } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const kit = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? (e.name === 'node_modules' ? [] : files(join(dir, e.name))) : [join(dir, e.name)],
  );
}

// Every import specifier in a file: static and dynamic imports, re-exports, require, CSS @import.
function specifiers(text) {
  const found = [];
  const patterns = [
    /\bimport\s+(?:[^'";]*?\sfrom\s*)?['"]([^'"]+)['"]/g,
    /\bexport\s+[^'";]*?\sfrom\s*['"]([^'"]+)['"]/g,
    /\bimport\s*\(\s*['"]([^'"]+)['"]/g,
    /\brequire\s*\(\s*['"]([^'"]+)['"]/g,
    /@import\s+(?:url\()?\s*['"]([^'"]+)['"]/g,
  ];
  for (const re of patterns) for (const m of text.matchAll(re)) found.push(m[1]);
  return found;
}

// The files under `lookDir` that import something from `contentDir` (relative path or the package's own name).
function lookImportsContent(lookDir, contentDir) {
  const bad = [];
  for (const file of files(lookDir)) {
    for (const spec of specifiers(readFileSync(file, 'utf8'))) {
      const target = spec.startsWith('.') ? resolve(dirname(file), spec) : null;
      const intoContent = target !== null && (target === contentDir || target.startsWith(contentDir + sep));
      if (intoContent || /site_kit\/content(\/|$)/.test(spec)) bad.push(`${file}: ${spec}`);
    }
  }
  return bad;
}

test('look/ imports nothing from content/', () => {
  assert.deepEqual(lookImportsContent(join(kit, 'look'), join(kit, 'content')), []);
});

test('the lint catches a look/ file that imports content/', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'kit-lint-'));
  try {
    mkdirSync(join(tmp, 'look', 'sub'), { recursive: true });
    mkdirSync(join(tmp, 'content'));
    writeFileSync(join(tmp, 'look', 'ok.mjs'), "import x from './sub/y.mjs';\nexport { x };\n");
    writeFileSync(join(tmp, 'look', 'sub', 'y.mjs'), 'export default 1;\n');
    assert.deepEqual(lookImportsContent(join(tmp, 'look'), join(tmp, 'content')), []);
    writeFileSync(join(tmp, 'look', 'sub', 'bad.astro'), "---\nimport { a } from '../../content/a.mjs';\n---\n");
    writeFileSync(join(tmp, 'look', 'bad2.mjs'), "const m = await import('site_kit/content/b.mjs');\n");
    assert.equal(lookImportsContent(join(tmp, 'look'), join(tmp, 'content')).length, 2);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

test('same-as.sh passes on equal kits and names the differences', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'kit-same-as-'));
  try {
    const mk = (repo) => {
      mkdirSync(join(tmp, repo, 'packages', 'site_kit', 'look'), { recursive: true });
      writeFileSync(join(tmp, repo, 'packages', 'site_kit', 'package.json'), '{}\n');
      writeFileSync(join(tmp, repo, 'packages', 'site_kit', 'look', 'a.css'), 'a {}\n');
    };
    mk('here');
    mk('there');
    // run the real script against a copy of the kit layout: here/ is the "this repo", there/ the other one
    mkdirSync(join(tmp, 'here', 'packages', 'site_kit', 'tools'));
    writeFileSync(join(tmp, 'here', 'packages', 'site_kit', 'tools', 'same-as.sh'), readFileSync(join(kit, 'tools', 'same-as.sh')));
    mkdirSync(join(tmp, 'there', 'packages', 'site_kit', 'tools'));
    writeFileSync(join(tmp, 'there', 'packages', 'site_kit', 'tools', 'same-as.sh'), readFileSync(join(kit, 'tools', 'same-as.sh')));
    const script = join(tmp, 'here', 'packages', 'site_kit', 'tools', 'same-as.sh');
    const run = () => spawnSync('bash', [script, join(tmp, 'there')], { encoding: 'utf8' });

    assert.equal(run().status, 0);

    writeFileSync(join(tmp, 'there', 'packages', 'site_kit', 'look', 'a.css'), 'a { color: red }\n');
    writeFileSync(join(tmp, 'there', 'packages', 'site_kit', 'look', 'extra.css'), 'b {}\n');
    const r = run();
    assert.equal(r.status, 1);
    assert.match(r.stdout, /a\.css/);
    assert.match(r.stdout, /Only in .*extra\.css|extra\.css/);

    assert.equal(spawnSync('bash', [script, join(tmp, 'nowhere')], { encoding: 'utf8' }).status, 2);
    assert.equal(spawnSync('bash', [script], { encoding: 'utf8' }).status, 2);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

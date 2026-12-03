// The kit's own tests: look/ must not import content/, the kit imports no site file, and same-as.sh must tell equal kits from different ones.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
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

// The kit imports only kit files and npm packages, never a site file. Problems found under `dir` (test/ is skipped:
// its fixtures hold sample imports): a relative import that leaves the package or names no file, a `site_kit/...`
// import of a missing kit file, an absolute or site-alias path (/src/..., src/..., @/..., ~/...), and astro:content
// (it reads the site's collections).
const SCANNED = /\.(?:[cm]?js|ts|astro|css)$/;
function kitImportProblems(dir) {
  const problems = [];
  const exists = (p) => [p, `${p}.ts`, `${p}.mjs`, `${p}.js`, join(p, 'index.ts'), join(p, 'index.mjs')].some((c) => {
    try { return statSync(c).isFile(); } catch { return false; }
  });
  for (const file of files(dir)) {
    if (!SCANNED.test(file) || file.startsWith(join(dir, 'test') + sep)) continue;
    const shown = file.slice(dir.length + 1);
    for (const raw of specifiers(readFileSync(file, 'utf8'))) {
      const spec = raw.split(/[?#]/)[0];
      if (spec.startsWith('.')) {
        const target = resolve(dirname(file), spec);
        if (target !== dir && !target.startsWith(dir + sep)) problems.push(`${shown}: ${raw} leaves the kit`);
        else if (!exists(target)) problems.push(`${shown}: ${raw} names no file in the kit`);
      } else if (spec === 'site_kit' || spec.startsWith('site_kit/')) {
        if (spec !== 'site_kit' && !exists(join(dir, spec.slice('site_kit/'.length)))) problems.push(`${shown}: ${raw} names no file in the kit`);
      } else if (/^(?:\/|src\/|@\/|~\/)/.test(spec) || spec === 'astro:content') {
        problems.push(`${shown}: ${raw} is a site path`);
      }
    }
  }
  return problems;
}

test('every import under the kit is a kit file or an npm package, never a site file', () => {
  assert.deepEqual(kitImportProblems(kit), []);
});

test('the kit import check catches imports of site files', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'kit-imports-'));
  try {
    const dir = join(tmp, 'site_kit');
    mkdirSync(join(dir, 'content'), { recursive: true });
    mkdirSync(join(tmp, 'src'));
    writeFileSync(join(tmp, 'src', 'site.ts'), 'export const x = 1;\n');
    writeFileSync(join(dir, 'content', 'dates.ts'), 'export const d = 1;\n');
    writeFileSync(join(dir, 'content', 'ok.ts'), "import { d } from './dates';\nimport s from 'site_kit/content/dates.ts';\nimport fs from 'node:fs';\nimport a from 'astro';\nexport { d, s, fs, a };\n");
    assert.deepEqual(kitImportProblems(dir), []);
    writeFileSync(join(dir, 'content', 'bad.astro'), "---\nimport { x } from '../../src/site';\nimport { y } from './missing';\nimport z from 'site_kit/content/gone.ts';\nimport { getCollection } from 'astro:content';\nimport w from '/src/data/w.ts';\n---\n");
    assert.equal(kitImportProblems(dir).length, 5);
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

// House rule: no coloured stripe on an element's left edge (a quote gets a light background instead).
test('the kit stylesheets draw no left accent stripe', () => {
  const found = files(join(kit, 'look'))
    .filter((f) => f.endsWith('.css'))
    .flatMap((f) => readFileSync(f, 'utf8').split('\n').filter((l) => /border-left\s*:\s*[^;]*\b\d+px\s+solid\b/.test(l)).map((l) => `${f.slice(kit.length + 1)}: ${l.trim()}`));
  assert.deepEqual(found, []);
});

// tokens.css is one :root block of custom properties and nothing else, and it leaves --bg to the sites (their
// backgrounds differ); parts.css draws with the tokens but never defines one, and neither file imports anything, so a
// site's own CSS imported after them can always override.
const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');

test('look/tokens.css holds only custom properties in one :root block, and no --bg', () => {
  const css = stripComments(readFileSync(join(kit, 'look', 'tokens.css'), 'utf8'));
  const blocks = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)];
  assert.equal(blocks.length, 1);
  assert.equal(blocks[0][1].trim(), ':root');
  const decls = blocks[0][2].split(';').map((d) => d.trim()).filter(Boolean);
  assert.ok(decls.length > 0);
  assert.deepEqual(decls.filter((d) => !d.startsWith('--')), []);
  assert.deepEqual(decls.filter((d) => /^--bg\s*:/.test(d)), []);
  assert.ok(!/@import/.test(css));
});

test('look/parts.css defines no custom property and no :root rule, and imports nothing', () => {
  const css = stripComments(readFileSync(join(kit, 'look', 'parts.css'), 'utf8'));
  assert.ok(!/(^|[;{\s])--[\w-]+\s*:/.test(css), 'a custom property is defined in parts.css');
  assert.ok(!/:root/.test(css));
  assert.ok(!/@import/.test(css));
});

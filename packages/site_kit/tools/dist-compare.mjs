#!/usr/bin/env node
// Acceptance tool: build a base ref and the current branch back to back, then compare the two dist/ trees.
//
//   node packages/site_kit/tools/dist-compare.mjs [--base <ref>] [--head <ref>] [--keep]
//
// Each side is checked out into its own temporary git worktree, then `npm ci` and `npm run build` run there.
// The report lists every file that is missing on one side or differs, with a short unified diff for text files,
// and the exit code is 1 on any difference (2 when a build or the setup fails, 0 when identical).
//   --base <ref>  what to compare against (default origin/main; not fetched, so fetch first if it may be stale)
//   --head <ref>  what to build as "the branch" (default HEAD: the committed state, not uncommitted edits)
//   --keep        keep the temporary worktrees (their paths are printed) instead of removing them
// Plain Node and git only.

import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, lstatSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIFF_LINES = 12; // diff lines shown per differing text file
const MAX_DETAILED = 25; // differing files that get a diff; the rest are only listed

function parseArgs(argv) {
  const opts = { base: 'origin/main', head: 'HEAD', keep: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--keep') opts.keep = true;
    else if (a === '--base' || a === '--head') {
      const v = argv[++i];
      if (!v) usage(`${a} needs a ref`);
      opts[a.slice(2)] = v;
    } else if (a === '-h' || a === '--help') usage();
    else usage(`unknown argument: ${a}`);
  }
  return opts;
}

function usage(err) {
  if (err) console.error(`dist-compare: ${err}`);
  console.error('usage: dist-compare.mjs [--base <ref>] [--head <ref>] [--keep]');
  process.exit(err ? 2 : 0);
}

function git(cwd, ...args) {
  return execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
}

function walk(root) {
  const out = [];
  const visit = (dir) => {
    for (const name of readdirSync(dir).sort()) {
      const p = join(dir, name);
      const st = lstatSync(p);
      if (st.isDirectory()) visit(p);
      else out.push(relative(root, p));
    }
  };
  visit(root);
  return out;
}

function isText(buf) {
  return !buf.subarray(0, 8000).includes(0);
}

function build(dir, label) {
  for (const args of [['ci'], ['run', 'build']]) {
    console.log(`[${label}] npm ${args.join(' ')}`);
    const r = spawnSync('npm', args, { cwd: dir, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
    if (r.status !== 0) {
      const tail = `${r.stdout ?? ''}${r.stderr ?? ''}`.split('\n').slice(-40).join('\n');
      throw new Error(`[${label}] npm ${args.join(' ')} failed (exit ${r.status})\n${tail}`);
    }
  }
}

const opts = parseArgs(process.argv.slice(2));
const repo = git(dirname(fileURLToPath(import.meta.url)), 'rev-parse', '--show-toplevel');
const resolve = (ref) => git(repo, 'rev-parse', '--verify', `${ref}^{commit}`);

let baseSha;
let headSha;
try {
  baseSha = resolve(opts.base);
  headSha = resolve(opts.head);
} catch {
  console.error(`dist-compare: cannot resolve --base ${opts.base} or --head ${opts.head}`);
  process.exit(2);
}
if (git(repo, 'status', '--porcelain', '--untracked-files=no')) {
  console.log('note: the working tree has uncommitted changes; only the committed --head is built');
}

const tmp = mkdtempSync(join(tmpdir(), 'dist-compare-'));
const sides = [
  { label: 'base', ref: opts.base, sha: baseSha, dir: join(tmp, 'base') },
  { label: 'head', ref: opts.head, sha: headSha, dir: join(tmp, 'head') },
];

function cleanup() {
  if (opts.keep) {
    console.log(`kept: ${sides.map((s) => `${s.label}=${s.dir}`).join('  ')}`);
    return;
  }
  for (const s of sides) {
    if (existsSync(s.dir)) {
      try {
        git(repo, 'worktree', 'remove', '--force', s.dir);
      } catch {
        rmSync(s.dir, { recursive: true, force: true });
      }
    }
  }
  try {
    git(repo, 'worktree', 'prune');
  } catch {}
  rmSync(tmp, { recursive: true, force: true });
}
for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => {
    cleanup();
    process.exit(130);
  });
}

let exitCode = 0;
try {
  for (const s of sides) {
    console.log(`${s.label}: ${s.ref} (${s.sha.slice(0, 7)})`);
    git(repo, 'worktree', 'add', '--detach', '--quiet', s.dir, s.sha);
  }
  for (const s of sides) build(s.dir, s.label);

  const dist = (s) => join(s.dir, 'dist');
  for (const s of sides) {
    if (!existsSync(dist(s))) {
      throw new Error(`[${s.label}] the build left no dist/`);
    }
  }
  const [base, head] = sides;
  const baseFiles = new Set(walk(dist(base)));
  const headFiles = new Set(walk(dist(head)));
  const missing = [...baseFiles].filter((f) => !headFiles.has(f)); // in base, gone in head
  const added = [...headFiles].filter((f) => !baseFiles.has(f)); // new in head
  const differing = [];
  for (const f of [...baseFiles].filter((f) => headFiles.has(f))) {
    const a = readFileSync(join(dist(base), f));
    const b = readFileSync(join(dist(head), f));
    if (!a.equals(b)) differing.push({ f, text: isText(a) && isText(b), sizes: [a.length, b.length] });
  }

  console.log(`\nfiles: base ${baseFiles.size}, head ${headFiles.size}`);
  if (!missing.length && !added.length && !differing.length) {
    console.log(`IDENTICAL: all ${baseFiles.size} files are byte-identical`);
  } else {
    exitCode = 1;
    console.log(`DIFFERENT: ${missing.length} missing in head, ${added.length} new in head, ${differing.length} differing`);
    for (const f of missing) console.log(`  missing in head: ${f}`);
    for (const f of added) console.log(`  new in head:     ${f}`);
    differing.forEach(({ f, text, sizes }, i) => {
      console.log(`\n  differs: ${f} (${sizes[0]} -> ${sizes[1]} bytes${text ? '' : ', binary'})`);
      if (!text || i >= MAX_DETAILED) return;
      const d = spawnSync('diff', ['-u', join(dist(base), f), join(dist(head), f)], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
      const lines = (d.stdout ?? '').split('\n').slice(2); // drop the two temp-path header lines
      for (const l of lines.slice(0, DIFF_LINES)) console.log(`    ${l.length > 200 ? `${l.slice(0, 200)}...` : l}`);
      if (lines.length > DIFF_LINES) console.log(`    ... (${lines.length - DIFF_LINES} more diff lines)`);
    });
    if (differing.length > MAX_DETAILED) console.log(`\n  (diffs shown for the first ${MAX_DETAILED} differing files only)`);
  }
} catch (err) {
  console.error(`dist-compare: ${err.message}`);
  exitCode = 2;
} finally {
  cleanup();
}
process.exit(exitCode);

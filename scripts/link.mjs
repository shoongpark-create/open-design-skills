#!/usr/bin/env node
import { readFile, symlink, rm, stat, mkdir } from 'node:fs/promises';
import { join, dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = join(ROOT, 'skills.manifest.json');

const args = new Set(process.argv.slice(2));
const DRY = args.has('--dry-run') || args.has('-n');
const FORCE = args.has('--force') || args.has('-f');

const log = (...a) => console.log(...a);
const warn = (...a) => console.warn('⚠ ', ...a);
const die = (msg) => { console.error('✗', msg); process.exit(1); };

const manifest = JSON.parse(await readFile(MANIFEST_PATH, 'utf8'));
const systemSkillsRoot = process.env.OD_SYSTEM_SKILLS || manifest.systemSkillsRoot;

const skillsDir = join(ROOT, 'skills');
await mkdir(skillsDir, { recursive: true });

let created = 0, skipped = 0, replaced = 0, broken = 0;

for (const { name, target } of manifest.links) {
  const linkPath = join(skillsDir, name);
  // systemSkillsRoot is interpreted relative to ROOT (the repo root), not skillsDir
  const absTarget = resolve(ROOT, systemSkillsRoot, target);
  const relTarget = relative(skillsDir, absTarget);

  let existing;
  try { existing = await stat(linkPath); } catch {}

  try { await stat(absTarget); }
  catch {
    warn(`target missing for "${name}": ${absTarget}`);
    broken++;
    continue;
  }

  if (existing) {
    if (!FORCE) {
      log(`skip   ${name} (already exists; use --force to replace)`);
      skipped++;
      continue;
    }
    if (DRY) { log(`replace ${name} -> ${relTarget} [dry]`); replaced++; continue; }
    await rm(linkPath, { recursive: true, force: true });
    await symlink(relTarget, linkPath);
    log(`replace ${name} -> ${relTarget}`);
    replaced++;
    continue;
  }

  if (DRY) { log(`create ${name} -> ${relTarget} [dry]`); created++; continue; }
  await symlink(relTarget, linkPath);
  log(`create ${name} -> ${relTarget}`);
  created++;
}

log('');
log(`done: created=${created} replaced=${replaced} skipped=${skipped} broken=${broken}`);
if (broken > 0) {
  log('');
  log(`Hint: set OD_SYSTEM_SKILLS to the path of your system/skills directory.`);
  log(`  e.g. OD_SYSTEM_SKILLS=../system/skills node scripts/link.mjs`);
  process.exit(1);
}

# open-design-skills

Claude Code skills mounted into a project-level `.claude/` directory.

This repo holds two kinds of skills:

1. **Vendored skills** — full skill content checked in under `skills/` (e.g. `canvas-design`, `docx`, `frontend-slides`, `pdf`, `pptx`, `xlsx`, …).
2. **Linked skills** — symlinks into a sibling `system/skills/` checkout (the [`shoongpark-create/open-design`](https://github.com/shoongpark-create/open-design) repo). The symlinks themselves are **not** committed; they are described in [`skills.manifest.json`](./skills.manifest.json) and regenerated on each clone by `scripts/link.mjs`.

## Layout

```
.claude/
├── skills.manifest.json     # which symlinks to create and where they point
├── scripts/link.mjs         # symlink generator
├── skills/
│   ├── canvas-design/       # vendored: real folder, checked in
│   ├── docx/                # vendored
│   ├── …                    # other vendored skills
│   ├── fashion-*  →         # linked: regenerated from manifest (gitignored)
│   ├── impeccable →         # linked
│   └── <marketing>* →       # linked (blog-post, dashboard, …)
└── .gitignore
```

## Setup on a fresh clone

The linked skills assume a sibling checkout of `open-design`:

```
<parent>/
├── .claude/      ← this repo
└── system/       ← shoongpark-create/open-design
    └── skills/
```

```bash
git clone https://github.com/shoongpark-create/open-design-skills.git .claude
cd .claude
node scripts/link.mjs
```

If `system/skills/` lives somewhere else, point at it explicitly:

```bash
OD_SYSTEM_SKILLS="/abs/or/relative/path/to/system/skills" node scripts/link.mjs
```

`OD_SYSTEM_SKILLS` is interpreted relative to the `.claude/` directory (the repo root). It overrides `systemSkillsRoot` from the manifest for one run — no file changes.

## Useful flags

```bash
node scripts/link.mjs --dry-run    # preview, no filesystem changes
node scripts/link.mjs --force      # replace existing symlinks/folders
```

The script checks every target exists. If any link is broken (target missing), it exits non-zero and tells you to set `OD_SYSTEM_SKILLS`.

## Adding a new linked skill

1. Add an entry to `skills.manifest.json`:
   ```json
   { "name": "fashion-new-thing", "target": "fashion/fashion-new-thing" }
   ```
2. Add the same name to `.gitignore` under the symlinks block.
3. Run `node scripts/link.mjs` to materialize the symlink locally.
4. Commit the manifest + `.gitignore` change.

## Adding a new vendored skill

Drop the folder under `skills/<name>/` with its `SKILL.md`. Avoid committing `node_modules/`, `.venv/`, `.marknative/` — those are already covered by `.gitignore`.

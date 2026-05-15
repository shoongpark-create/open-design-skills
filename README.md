# open-design-skills

Claude Code skills mounted into a project-level `.claude/` directory.

This repo holds two kinds of skills:

1. **Vendored skills** — full skill content checked in under `skills/` (e.g. `canvas-design`, `docx`, `frontend-slides`, `pdf`, `pptx`, `xlsx`, …).
2. **Linked skills** — symlinks into a sibling `system/skills/` checkout (the [`shoongpark-create/open-design`](https://github.com/shoongpark-create/open-design) repo). The symlinks themselves are **not** committed; they are described in [`skills.manifest.json`](./skills.manifest.json) and regenerated on each clone by `scripts/link.mjs`.

## K-fashion migration (2026-05)

All 46 linked skills (15 fashion + 31 marketing) have been upgraded to a K-fashion business register. Each linked skill ships with the same 4-file layout, so the `link.mjs`-generated symlink resolves to a complete working seed:

```
<skill>/
├── SKILL.md                       # Korean-first instruction with optional <artifact> + data-od-id annotations
├── assets/template.html           # Pretendard Variable seed, K-fashion sample data, --font-display-{romance,play,street,report} tokens
└── references/
    ├── layouts.md                 # 2–4 layout variants
    └── checklist.md               # P0/P1/P2 self-validation
```

The upgrade is **LLM-agnostic**: each `SKILL.md` describes both the Claude `<artifact>` envelope and the plain HTML code-block fallback for GPT / Gemini / Grok / OpenDesign environments. `data-od-id` is offered as an OpenDesign-only accessory and gracefully degrades to a plain `id` attribute elsewhere.

K-fashion context baked in: BTA (Basic / Trend / Accent), S1–S4 selling periods, QR / SPOT reorder cycles, real brand-tone references (WACKYWILLY · 마뗑킴 · 마르디 메크르디 · 아더에러 · 키르시 · 무신사 스탠다드), Korean apparel-studio org chart (MD실 · 디자인실 · 생산실 · 영업기획실 · 마케팅실 · 이커머스팀), and Korean channel mix (무신사 / 29CM / W컨셉 / 지그재그 / 카페24 자사몰 / 카카오톡 채널).

The English originals are preserved under `system/skills/_archive/2026-05-en-original/` for rollback.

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

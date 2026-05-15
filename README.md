# open-design-skills — archived

> **이 리포는 2026-05 모노레포 통합으로 archive 상태입니다.**
>
> 모든 스킬은 [`shoongpark-create/open-design`](https://github.com/shoongpark-create/open-design)으로 이전됐습니다. 이 리포가 보유하던 20개 vendored 스킬은 `open-design`의 `skills/vendored/` 아래에 있습니다.

## Migration

| 이전 위치 | 새 위치 |
|---|---|
| `open-design-skills/skills/<vendored>/` | `open-design/skills/vendored/<vendored>/` |
| `open-design-skills/skills.manifest.json` | (제거됨 — `open-design/setup.sh`가 대체) |
| `open-design-skills/scripts/link.mjs` | (제거됨 — `open-design/setup.sh`가 대체) |

20개 vendored 스킬: `canvas-design`, `docx`, `excalidraw-diagram`, `executive-summary`, `frontend-slides`, `image-prompt-builder`, `interview-analyzer`, `json-canvas`, `md-to-image`, `notebooklm`, `pdf`, `pptx`, `quality-gate`, `simple-ds-design`, `skill-creator`, `supanova`, `supanova-redesign`, `theme-factory`, `web-artifacts-builder`, `xlsx`.

## 팀 사용

```bash
git clone https://github.com/shoongpark-create/open-design.git
cd open-design
./setup.sh
```

이 한 번이면 Claude Code와 Codex CLI 양쪽에 74개 스킬이 모두 마운트됩니다.

## 히스토리

이 리포의 git history는 그대로 보존됩니다. 과거 커밋·이슈·PR을 참조할 수 있고, 다만 새 커밋은 받지 않습니다. 모든 신규 기여는 [`open-design`](https://github.com/shoongpark-create/open-design)에 해주세요.

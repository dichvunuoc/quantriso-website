# Git history rebuild plan (Mar–May 2026)

This document describes how **quantriso-website** git history was recreated to reflect an organic development timeline from **3 March 2026** through **20 May 2026**, aligned with [TECHNICAL_DOCUMENTATION.md](./TECHNICAL_DOCUMENTATION.md).

## Goals

- Replace the legacy history (~19 commits from mid-2025) with **19 logical commits** in Vietnam timezone (`+0700`).
- Preserve the **current file tree** from `master` (plus documentation under `docs/`).
- Keep the original tip on **`backup/pre-rebuild-YYYYMMDD`** before rebuilding.

## Approach: orphan branch

1. `git branch backup/pre-rebuild-$(date +%Y%m%d) master`
2. `git checkout --orphan master-rebuilt`
3. Clear the index and working tree (except `.git`).
4. For each planned commit: `git checkout master -- <paths>`, `git add`, commit with `GIT_AUTHOR_DATE` / `GIT_COMMITTER_DATE`.
5. Verify every path tracked on `master` exists on `master-rebuilt`.

Run:

```bash
./scripts/rebuild-git-history.sh
```

Optional env vars: `SOURCE_REF`, `TARGET_BRANCH`, `BACKUP_BRANCH`.

Manifest: `scripts/rebuild-commits.tsv` (commit dates, messages, file lists).

## Commit timeline

| Date | Message | Modules / scope | Files |
|------|---------|-----------------|-------|
| 2026-03-03 | `chore: bootstrap Next.js 15 with TypeScript and Tailwind` | Project scaffold, package.json, TS/Tailwind/ESLint config | 9 |
| 2026-03-05 | `feat(layout): add root layout, globals, and design tokens` | layout.tsx, globals.css, design-tokens.ts | 5 |
| 2026-03-07 | `feat(ui): add Radix-based UI primitives and hooks` | src/components/ui/*, hooks | 15 |
| 2026-03-10 | `feat(nav): add Header, Footer, and site chrome` | Header, Footer, Logo, StagewiseWrapper | 5 |
| 2026-03-13 | `feat(marketing): add homepage sections and hero assets` | Home page sections, public marketing assets | 28 |
| 2026-03-17 | `feat(pages): add about, contact, and news modules` | /ve-chung-toi, /contact, /news, newsData | 5 |
| 2026-03-21 | `feat(giai-phap): add industry solution landing pages` | src/app/giai-phap/*, giai-phap components | 35 |
| 2026-03-25 | `feat(ecosystem): add he-sinh-thai marketing pages` | Ecosystem routes, tu-van/dao-tao sections | 24 |
| 2026-03-28 | `feat(app-store): add cho ung dung catalog and app detail` | appsData.ts, gallery, [id] detail (enterprise ids 20–25) | 7 |
| 2026-04-02 | `feat(shared): add AppToolShell and mini-app UI building blocks` | AppToolShell, FormField, SectionCard | 4 |
| 2026-04-06 | `feat(assessment): add scoring engine and assessment data` | lib/assessment scoring, questions, benchmarks | 9 |
| 2026-04-09 | `feat(assessment): add wizard UI, API routes, and PDF email` | AssessmentWizard, /api/assessment/*, app id **22** | 11 |
| 2026-04-13 | `feat(tax-calculator): add client-side Vietnam tax calculator` | tax-calculator lib/components, app id **23** | 23 |
| 2026-04-17 | `feat(patent): add patent assistant chat and analysis API` | patent module, app id **24** | 11 |
| 2026-04-21 | `feat(onboarding): add HR onboarding chat with streaming API` | onboarding module, app id **25** | 12 |
| 2026-04-25 | `feat(qts-ai): add AI content demo and DeepSeek proxy` | demo page app id **20**, /api/deepseek-content | 3 |
| 2026-04-29 | `chore(docker): add Docker Compose deployment and lead storage volume` | Dockerfile, docker-compose.yml, deploy.sh, data/leads | 5 |
| 2026-05-08 | `chore: refresh lockfiles, tooling, and build configuration` | pnpm/bun locks, extensions.json, page | 7 |
| 2026-05-20 | `docs: add technical architecture documentation` | TECHNICAL_DOCUMENTATION.md, this plan, rebuild scripts | 2+ |

## Mini-app IDs (enterprise)

| ID | Route suffix | Commit phase |
|----|--------------|--------------|
| 20 | `/demo` | QTS AI (2026-04-25) |
| 22 | `/assessment` | Assessment (2026-04-06–09) |
| 23 | `/tax-calculator` | Tax calculator (2026-04-13) |
| 24 | `/patent` | Patent (2026-04-17) |
| 25 | `/onboarding` | Onboarding (2026-04-21) |

## Replace `master` locally (after review)

```bash
git branch -M master master-old
git branch -M master-rebuilt master
git log --format="%h %ai %s" master
```

**Remote:** replacing published history requires `git push --force-with-lease origin master`. Only do this after team agreement; do not force-push unless explicitly approved.

## Restore original history

```bash
git checkout master-old
git branch -D master
git branch -M master-old master
```

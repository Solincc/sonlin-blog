---
title: 'When Team AGENTS.md Gets Bloated: Restructuring a Personal Multi-Agent Workflow Without Touching the Company Repo'
description: 'How to build a zero-intrusion, cross-agent (Claude Code / Codex / Antigravity) engineering workflow that prevents context rot and patch-style code in large team repositories.'
pubDate: '2026-12-12'
tags: ['AI Engineering', 'Multi-Agent', 'Flutter']
lang: 'en'
---

> In collaborative company repositories, you rarely have the freedom to rewrite a bloated, ever-growing `AGENTS.md`, while simultaneously using multiple AI coding tools like **Claude Code, Codex, and Antigravity**. This article outlines a **zero-intrusion, cross-agent workflow that prevents both Context Rot and patch-style code**.

---

## 1. Three Real Pain Points: Why AI Agents Lose Focus and Write Patches

1. **Cross-stack bloat in global instructions**: Stuffing native Android/iOS, Flutter, backend, and personal preferences into a single global rule file forces the model to digest irrelevant platform rules on every Flutter task, severely diluting attention.
2. **Oversized team `AGENTS.md`**: Shared `AGENTS.md` files accumulate legacy architecture notes, workflow tiers, and historical workarounds. **Anthropic** recommends keeping root instructions under **200 lines** (Claude Code warns past ~40k characters); **OpenAI Codex** caps project instruction reads at **32 KiB** (`project_doc_max_bytes`); and teams like **HumanLayer** target under **60 lines**. When bloated global and team rules stay resident in context, critical constraints get skipped.
3. **Mixing coding and review in the same long context**: Asking an agent to "self-review" inside the same session where it just wrote code causes it to inherit its own flawed assumptions and miss race conditions, lifecycle leaks, or payment edge cases.

---

## 2. The Solution: A 4-Layer Orthogonal Architecture

One core principle: **Keep the always-on base minimal, make technical specs on-demand, and keep project guardrails local.**

| Layer | Carrier | Responsibility | Target Size |
| :--- | :--- | :--- | :--- |
| **1. Global Meta-Rules** | `~/.agents/AGENTS.md` (symlinked to each agent) | Cross-language collaboration principles only (e.g., Karpathy's 4 principles) | **< 2 KB (~20–50 lines)** |
| **2. Prevent-Before-Coding Skill** | [`flutter-coding-kit`](https://github.com/Solincc/flutter-coding-kit) (`flutter-safe-coding`) | Loaded on demand before writing Flutter code: `Explore → Plan → Code → Verify` + core domain guardrails | **~120 lines + `references/`** |
| **3. Pre-Commit Gatekeeper Skill** | [`flutter-review-kit`](https://github.com/Solincc/flutter-review-kit) (`flr-review` + `flutter-pre-commit-review`) | Triggered in a **clean context** before commit: 1s deterministic script + P0/P1 semantic audit | **< 50 lines + zero-dep script** |
| **4. Other Platform Kits** | Separate stack-specific repos (e.g., [`ios-coding-kit`](https://github.com/Solincc/ios-coding-kit)) | Native iOS/Android/backend rules kept out of Flutter context | **On-demand** |
| **5. Local Project Delta** | `~/.config/flr-projects/<repo>/` | **< 1 KB** distilled CI hard rules (`coding_rules.md` / `extra_rules.md`) & `extra_checks.sh` | **< 1 KB (10–20 lines)** |

### Single Source of Truth Across Agents

Different agents read different global paths: **Claude Code** reads `~/.claude/CLAUDE.md`, **Codex** reads `~/.codex/AGENTS.md`, and **Antigravity** reads `~/.gemini/GEMINI.md`. Keeping `~/.agents/AGENTS.md` as the single source of truth via symlinks avoids drift:

```bash
mkdir -p ~/.agents ~/.claude ~/.codex ~/.gemini
ln -sf "$HOME/.agents/AGENTS.md" "$HOME/.claude/CLAUDE.md"
ln -sf "$HOME/.agents/AGENTS.md" "$HOME/.codex/AGENTS.md"
ln -sf "$HOME/.agents/AGENTS.md" "$HOME/.gemini/GEMINI.md"
```

### Why Splitting Doesn't Weaken Atomicity

- Modern Agent Harnesses use **Progressive Disclosure** for Skills (`SKILL.md`): only a few lines of YAML metadata stay loaded, pulling in full instructions only when relevant. Coding loads `flutter-safe-coding`, while pre-commit review runs in a fresh session with `flutter-pre-commit-review`.
- What truly degrades skill adherence is never having other on-demand skills—it's exceeding recommended context limits with bloated, always-on `CLAUDE.md` / `AGENTS.md` files.

---

## 3. Bypassing Bloated Team `AGENTS.md` Without Modifying the Repo

### 1. Claude Code (Ignores `AGENTS.md` by Default)

Claude Code reads `CLAUDE.md` and `.claude/` and does **not** automatically load `AGENTS.md`. Keep `~/.claude/CLAUDE.md` at 20–50 lines and invoke skills on demand.

### 2. Codex (Local `AGENTS.override.md` + `.git/info/exclude`)

Codex automatically reads `AGENTS.md`, but gives precedence to a sibling `AGENTS.override.md`:

```bash
# Ignore locally without touching .gitignore or creating PR diffs
echo "AGENTS.override.md" >> /path/to/your-team-repo/.git/info/exclude
```

Add a concise `AGENTS.override.md` in the repo root:

```markdown
Follow `flutter-safe-coding` Skill and `~/.config/flr-projects/<your-repo>/coding_rules.md`.
Auto-load `flutter-safe-coding` before writing or refactoring Flutter code (skip for pure Q&A or single-line copy edits).
Run `flr-review` / `flutter-pre-commit-review` before committing.
```

### 3. Antigravity (Explicit Directive Override)

Antigravity injects the workspace `AGENTS.md`, but explicit user instructions take precedence over general workflow boilerplate. State the override concisely in your global rules or task prompt:

> Follow `flutter-safe-coding` for coding workflow and local `coding_rules.md` for hard guardrails; skip verbose tiering and proposal steps.

---

## 4. Bridging the Gap: Distilled CI Hard Rules

After bypassing verbose team process docs, **never drop hard CI / PR gate rules** (e.g., never edit generated `*.g.dart` files, ban `print()`, ban unlocalized strings, enforce module boundaries, and preserve design tokens).

Distill these zero-tolerance rules into **8–15 lines (< 1 KB)** locally:

- `~/.config/flr-projects/<repo>/coding_rules.md` (for the coding skill)
- `~/.config/flr-projects/<repo>/extra_rules.md` (for the review skill)

This keeps context lean while ensuring generated code passes team CI on the first try.

---

## 5. Why Coding & Review Are Not Unconditional Blocking Hooks

- **Coding rules (`flutter-coding-kit`) work best with conditional triggers**: load on feature/refactor/bugfix tasks, skip on pure Q&A or typo fixes.
- **Pre-commit review (`flutter-review-kit`) intentionally avoids forced git hooks**:
  1. Zero intrusion into team `.husky` or `.git/hooks`.
  2. AI semantic review takes 10–30+ seconds and would break flow if forced on every WIP commit.
  3. **Clean context matters**: run the <1s `flr-review` CLI script anytime, and trigger the AI review (`/flutter-review`) in a **fresh session** right before a formal commit or PR.

---

## References & Further Reading

- **Anthropic Engineering** — [Claude Code: Best practices for agentic coding](https://www.anthropic.com/engineering/claude-code-best-practices) & [How the Claude Code team does code review](https://claude.dev/blog/solving-code-review-at-anthropic/)
- **Anthropic** — [anthropics/skills](https://github.com/anthropics/skills)
- **Lauren Tan (`@poteto`)** — [poteto/pstack](https://github.com/poteto/pstack) & [Unstructured text is a liability](https://x.com/poteto/status/2128593148456898836)
- **HumanLayer** — Writing a good `CLAUDE.md`
- **OpenAI Codex** — [Codex `AGENTS.md` / `AGENTS.override.md` Discovery](https://developers.openai.com/codex/guides/agents-md) & [Code Review Guide](https://developers.openai.com/codex/guides/code-review)
- **Andrej Karpathy** — LLM Coding Principles

# CLAUDE.md — docs

AI context for the MATESTAIN `docs` repository. Read the org-level `.github/CLAUDE.md` first.

---

## Purpose

Public cross-product documentation. This is where documentation lives that spans multiple MATESTAIN products or belongs to no single product repo.

## Audience

**Engineers and operators.** Write for someone who understands industrial systems, software, or both. Do not oversimplify. Do not use marketing language. Precision matters more than accessibility.

## Format Rules

- **Markdown only.** No code, no scripts, no build tooling.
- No `package.json`, no `mkdocs.yml`, no static site generator configs unless explicitly decided.
- Every document is a `.md` file. Nothing else belongs here.
- Use standard CommonMark. Avoid non-portable Markdown extensions.
- **Exception:** a same-named `.jsx` companion visualization is permitted for a `.md` file (e.g. `empresa-roadmap.md` / `empresa-roadmap.jsx`) — it renders the same data interactively and must be kept in sync with its source document. No other executable code belongs here.

## Writing Standards

- Use clear headings (`##`, `###`) to structure documents
- Write in present tense where possible
- Avoid filler — if a sentence doesn't add information, cut it
- Prefer tables over prose for structured comparisons
- Code blocks use fenced triple-backtick with language hints (` ```bash `, ` ```yaml `, etc.)
- Acronyms: define on first use, then use freely

## What Not to Do

- Do not add executable code — no Python scripts, no shell scripts, no compiled assets
- Do not add build tooling or dependencies just to generate a static site
- Do not write for a general public audience — this is a technical reference, not a blog
- Do not leave stale documentation without dating or marking it `[DRAFT]` / `[OUTDATED]`

## Commit Conventions

Follow org-level Conventional Commits. Scope: `docs`.
```
docs(docs): add OPC-UA integration guide
docs(docs): update architecture overview for Plantwise v2
fix(docs): correct Modbus register table
```

---

_Part of the MATESTAIN organization — see `.github/CLAUDE.md` for org-wide context._

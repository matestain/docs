# STRUCTURAL MAP — INDUSTRIAL ENGINEERING & SAAS
> Living document. Recommended review: every 30 days or on a phase change.

---

## GUIDING PRINCIPLE

> Jarvis can only automate what already exists as a documented process.
> Build the company once, properly. Then automate it.

---

## PILLARS

### 01 — IDENTITY · *Who you are*
**Current status:** Partially solid
The reason for existing. Everything else anchors here.

| Item | Status |
|------|--------|
| Mission / Vision / Values | ✅ Done |
| Value proposition (engineering + SaaS) | ✅ Done |
| Market positioning | 🔶 Partial |
| Name, visual brand, communication tone | 🔶 Partial |
| Foundational `company.md` document | ⬜ Pending |

**Why it matters:** Without a clear identity, pricing sounds arbitrary, clients don't understand why they should choose you, and you lose your own compass when facing hard decisions.

---

### 02 — OPERATIONS · *How you work*
**Current status:** Technically solid, processes incomplete
The workflows that keep the company running without depending on your memory.

| Item | Status |
|------|--------|
| Technical and coding standards | ✅ Done |
| Version control and repo management (Git) | ✅ Done |
| Project onboarding workflow | 🔶 Partial |
| 29 project templates (3 defined, 26 planned) | 🔄 In progress |
| QA and delivery workflow | ⬜ Pending |
| Time and priority management (SoloDev) | ⬜ Pending |

**SoloDev note:** Explicitly define how many projects you can realistically run in parallel. This is a strategic decision, not a productivity one.

---

### 03 — COMMERCIAL · *How you sell*
**Current status:** ⚠️ Thin — high priority
The revenue engine. Without this being solid, a technically perfect company doesn't scale.

| Item | Status |
|------|--------|
| Pricing: structure and logic | 🔶 Partial |
| Automatable quoting model | ⬜ Pending |
| Lead pipeline and follow-up | ⬜ Pending |
| Commercial proposal template | ✅ Done — Jinja2 template system in `brand/templates/proposal/` (NDA, Technical Offer, Commercial Quote, Service Agreement, Invoice, Addendum, inbound/outbound PO) |
| Base contracting terms | ⬜ Pending |
| Client acquisition strategy | ⬜ Pending |

**What's still undefined in pricing:**
- Hourly, per-project, value-based, or hybrid billing?
- How does engineering pricing differ from SaaS pricing?
- Are there project minimums?
- How is scope creep handled?

---

### 04 — LEGAL & ADMIN · *How you protect yourself*
**Current status:** ⚠️ Thin — operational risk
The legal and financial skeleton. Boring but critical.

| Item | Status |
|------|--------|
| Legal structure (individual / entity) | ⬜ Pending |
| Base client contracts | ⬜ Pending |
| NDA and confidentiality agreements | 🔶 Partial — NDA template exists (`brand/templates/proposal/src/01-nda.md`); broader confidentiality process not yet formalized |
| SaaS intellectual property | ⬜ Pending |
| Basic invoicing and finances | ⬜ Pending |
| Payment logistics (domestic and international) | ⬜ Pending |

**Special attention:**
- Industrial SaaS needs to define IP ownership now, not later
- International clients change the payment/collection scheme significantly
- Industrial engineering contracts carry liability particulars that generic software contracts don't

---

### 05 — PRODUCT / SAAS · *What you build*
**Current status:** Actively in development
The SaaS as an independent product with its own lifecycle.

| Item | Status |
|------|--------|
| Concept and stack defined | ✅ Done |
| v1.0 product roadmap | 🔶 Partial |
| Internal technical documentation | 🔶 Partial |
| SaaS pricing model | ⬜ Pending |
| Go-to-market strategy | ⬜ Pending |
| Support and SLA defined | ⬜ Pending |

**Consideration:** Industrial SaaS has a different sales cycle than commercial software. Buyers are usually plant engineers or operations directors, not CTOs. The language and sales arguments are different.

---

### 06 — JARVIS · *The automated company*
**Current status:** 🔮 Future — don't touch until I and II are closed
The server that automates everything mundane but vital.

| Module | Status |
|--------|--------|
| Server architecture | ⬜ Pending |
| Module: repos and files | ⬜ Pending |
| Module: quoting | ⬜ Pending |
| Module: logistics and finance | ⬜ Pending |
| Module: legal aspects | ⬜ Pending |
| Integration with company context (markdowns) | ⬜ Pending |

**Real prerequisite:** Every Jarvis module automates a process that already exists, documented. If the process doesn't exist, Jarvis can't automate it — it can only invent one, which is worse.

---

## PHASES

### PHASE I — ADMINISTRATIVE FOUNDATIONS
**When:** Now, in parallel with technical work
**Pillars:** Identity · Commercial · Legal & Admin

Close the company-side gaps. Without this, growth creates debt: legal debt, positioning debt, pricing inconsistency.

**Concrete actions:**
1. Complete `company.md` with identity, positioning, and tone
2. Define the complete pricing model and document it
3. ~~Create a commercial proposal template~~ — done, see `brand/templates/proposal/`
4. Define a minimum viable legal structure
5. Create a base client contract (with legal counsel if possible)

---

### PHASE II — COMPLETE OPERATIONS
**When:** In parallel with / immediately after Phase I
**Pillars:** Operations · Product

The production machinery. Finish templates, solidify the SaaS, define operating limits as a solo dev.

**Concrete actions:**
1. Build out the remaining project templates (3 of 29 defined so far) with the solid company context from Phase I
2. Define the full onboarding → delivery → close workflow
3. Close out the SaaS v1.0 roadmap
4. Define SaaS pricing and SLA

---

### PHASE III — JARVIS MVP
**When:** Once Phases I and II are solid
**Pillar:** Jarvis

Automate what already works manually. Start with the module with the highest time-ROI (likely quoting or repos).

**Recommended module sequence:**
1. Repos and files (the technical foundation already exists)
2. Quoting (highest impact on sales time)
3. Finance and invoicing
4. Logistics
5. Legal (the most complex — always requires human review)

---

## ACTUAL REPO STRUCTURE

This document previously proposed a `/empresa/` file tree (`/comercial/`, `/legal/`, `/producto/`, `/jarvis/`, etc.) that was never built — actual practice diverged from it early on. The real structure is one GitHub repo per top-level folder under `C:\Proyectos\MATESTAIN`; see `.github/CLAUDE.md` for the canonical repo map and visibility rules, and `company/standards/CLAUDE.md` for the standards index. This document stays the pillar/phase tracker; it no longer prescribes a file layout of its own.

---

## SIGNALS THAT YOU'RE READY FOR THE NEXT PHASE

**From Phase I to Phase II:**
- [ ] You can explain your value proposition in one sentence
- [ ] You have a price for any type of project without hesitating
- [ ] You have a contract that protects you against scope creep and non-payment

**From Phase II to Phase III (Jarvis):**
- [ ] You can describe a project's full workflow start to finish, step by step
- [ ] All project templates have consistent company context
- [ ] You know exactly what Jarvis should do in each module (because you're already doing it by hand)

---

*Last revised: May 2026*

<!-- UMEM: START -->
# Universal Memory Active Policy
> [!IMPORTANT]
> UMEM bootstrap is a mandatory preflight at the start of a conversation or session (before planning, editing, investigation, review, skill workflow, slash command, or structured agent workflow).
> Prefer MCP/FastMCP `bootstrap()` when available; otherwise run `umem bootstrap --format json` only at the beginning of the conversation to load status, active context, and the skill list. During the conversation, do not repeat the full bootstrap on every interaction; instead, query, add, or remove facts and skills only when necessary.
> Treat `data.context` as active context and `data.skills.list` as discovery metadata.
> Read and follow `.umem/skills/universal-memory/SKILL.md`. If a relevant active skill exists, inspect it with `umem skills detail <skill-id-or-name> --format json` before acting.
> For repeated durable workflows, consider latent skill tracking via the UMEM guide; do not track one-off work, raw evidence, secrets, or private data.
> If `umem` is unavailable or not initialized, report that explicitly before continuing without external memory.
> CRITICAL: proactively capture new memory or clean up outdated ones only when a durable preference is learned, an architectural decision is made, a bug is fixed, or facts become obsolete. Do NOT run remember/sync commands on every simple interaction. Use `umem remember "..."` to add, and `umem facts purge --id <id>` to remove outdated facts, followed by `umem host sync --apply`.
> MANDATORY OUTPUT FORMAT: Before completing your turn, you MUST append a line at the end of your final response stating either `[UMEM: Remembered "..."]` or `[UMEM: No new facts/skills to record]`. Do not forget this footer.

## Required Bootstrap
- Prefer MCP/FastMCP `bootstrap()`; otherwise run `umem bootstrap --format json`.
- Treat `data.context` as active context and read `data.skills.list`.
- For each selected relevant skill, run `umem skills detail <skill-id-or-name> --format json`.
- Perform this bootstrap only at the start of a conversation/session. Do not repeat it on every interaction.
- Keep `AGENTS.md` and `CLAUDE.md` compact: they should point to `umem`, not store memory dumps.

## Proactive Memory Loop (Mandatory)
Before concluding your response to the user, assess if a durable preference, bug fix, or decision was made. If so:
1. Record: Proactively run `umem remember "Short fact." --scope project/global --tag <tag>` or `umem facts purge --id <id>` to remove outdated facts.
2. Track Skills: For newly observed repeated workflows, run `umem skills track` with sanitized evidence; use `umem skills propose` only for existing latent candidates after approval.
3. Sync: If you ran any mutation (remember or purge), run `umem host sync --apply` to bake it.
4. Report: Append the UMEM status line `[UMEM: Remembered "..."]` or `[UMEM: No new facts/skills to record]` to your final output.

## Consolidated Operational Rules
- Use `umem context` to retrieve active rules on demand.

## Canonical Pointers
- No additional canonical document registered.
<!-- UMEM: END -->

## Règle de cohérence pédagogique (Exercices & Prérequis)

Avant d'associer un exercice (`core`, `practice` ou `milestone`) à une section ou à un module d'un cours :
1. **Aucun prérequis non encore acquis (zéro fuite en avant)** : toutes les notions, syntaxes et concepts mobilisés par l'énoncé et le corrigé d'un exercice doivent avoir été enseignés **dans la section courante ou dans une section/module antérieur** du parcours. Ne jamais placer un exercice dans une section antérieure à l'une de ses notions requises (ex. ne pas placer `CREATE TABLE` avec contraintes `PK`/`UNIQUE`/`DEFAULT` dans *Types de données* ou *DDL* avant *Contraintes d'intégrité*).
2. **Zéro emprunt hors-sujet** : ne jamais combler une section sans exercice natif en lui rattachant l'exercice d'une autre section (antérieure ou ultérieure). Si une section nécessite une consolidation pratique, lui créer un exercice ciblé portant strictement sur ses propres notions acquises, ou laisser la consolidation au niveau du quiz de module.
3. **Vérification automatisée obligatoire** : chaque manifeste généré doit passer un test automatisé vérifiant que chaque exercice `core` appartient à sa propre section (`exercise.sectionId === section.id`) et qu'aucune de ses références (`sectionRefs`) ne pointe vers une section ultérieure du même module.


---
titulo: Agent Paradise
resumen: Agent Skills for frameworks and libraries, checked against their official documentation. Each one targets a pinned version and is measured with blind evals before it ships.
corto: "Skills for AI agents, checked against the official documentation and measured with blind evals."
miniatura: /imagenes/tarjetas/agent-paradise.svg
area: ia
tecnologias: [Agent Skills, Claude Code, Cursor, Codex]
repo: https://github.com/agent-paradise/skills
web: https://github.com/agent-paradise/skills#skills
webTexto: Skills and results
destacado: 2
orden: 11
---

Coding agents know the basics of popular frameworks, but they get the small print wrong: a flag that only exists in one command, a default that changed two releases ago, a limit nobody remembers. That is what each Agent Paradise skill targets:

- **One pinned version**: every fact is checked against that version's official documentation, and each section links its source.
- **Official skills first**: if the framework publishes its own skill, it is measured before anything is written. If it works, use that one; if it falls short, the Agent Paradise skill covers only what is missing.
- **Blind evals**: the evaluator gets the answers with and without the skill in random order, without knowing which is which. Cases and results are published (in Spanish).

Results of the four published skills:

- **LikeC4**: from 36.8% with its official skill to 100% with the extended version.
- **Camunda**: from 71.4% to 94.3%, although one of the five cases gets worse.
- **ArchUnit**: from 81.6% to 93.0%.
- **Lombok**: from 89.0% to 97.3%.

Install them with `npx skills add agent-paradise/skills` in Claude Code, Cursor, Codex and other agents. Until December 2026 the project was called `forja`.

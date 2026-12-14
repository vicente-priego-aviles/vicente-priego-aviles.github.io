---
titulo: forja
resumen: Agent Skills for frameworks and libraries, forged from their official documentation. Each one targets a pinned version and is measured with blind evals before it ships.
area: ia
tecnologias: [Agent Skills, Claude Code, Cursor, Codex]
repo: https://github.com/java-cadabra/forja
web: https://github.com/java-cadabra/forja#skills
webTexto: Skills and results
destacado: 2
orden: 11
---

Coding agents know the basics of popular frameworks, but they get the small print wrong: a flag that only exists in one command, a default that changed two releases ago, a limit nobody remembers. That is what each forja skill targets:

- **One pinned version**: every fact is checked against that version's official documentation, and each section links its source.
- **Official skills first**: if the framework publishes its own skill, it is measured before anything is written. If it works, use that one; if it falls short, forja covers only what is missing.
- **Blind evals**: the evaluator gets the answers with and without the skill in random order, without knowing which is which. Cases and results are published (in Spanish).

Results of the four published skills:

- **LikeC4**: from 36.8% with its official skill to 100% with the forja layer.
- **Camunda**: from 71.4% to 94.3%, although one of the five cases gets worse.
- **ArchUnit**: from 81.6% to 93.0%.
- **Lombok**: from 89.0% to 97.3%.

Install them with `npx skills add java-cadabra/forja` in Claude Code, Cursor, Codex and other agents.

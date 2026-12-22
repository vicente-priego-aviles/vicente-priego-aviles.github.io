---
titulo: Agent Paradise
resumen: Skills en inglés para agentes de IA sobre frameworks y bibliotecas, contrastadas con su documentación oficial. Cada una es para una versión concreta y se mide con evaluaciones a ciegas antes de publicarse.
corto: "Skills para agentes de IA, contrastadas con la documentación oficial y medidas a ciegas."
miniatura: /imagenes/tarjetas/agent-paradise.svg
area: ia
tecnologias: [Agent Skills, Claude Code, Cursor, Codex]
repo: https://github.com/agent-paradise/skills
web: https://github.com/agent-paradise/skills/blob/main/docs/es/README.md
webTexto: Skills y resultados
destacado: 2
orden: 11
---

Los agentes de código conocen lo básico de los frameworks populares, pero se equivocan en la letra pequeña: una opción que solo existe en una orden, un valor por defecto que cambió hace dos versiones, un límite que nadie recuerda. Cada skill de Agent Paradise va a por eso:

- **Para una versión fija**: cada dato se comprueba en la documentación oficial de esa versión, y cada apartado enlaza su fuente.
- **Primero, la oficial**: si el framework publica su propia skill, se mide antes de escribir nada. Si ya funciona, se usa esa; si falla en algo, la de Agent Paradise cubre solo lo que falta.
- **Medidas a ciegas**: quien evalúa recibe las respuestas con y sin la skill en orden aleatorio, sin saber cuál es cuál. Los casos y los resultados están publicados.

Resultados de las cuatro skills publicadas:

- **LikeC4**: del 36,8 % con su skill oficial al 100 % con la versión ampliada.
- **Camunda**: del 71,4 % al 94,3 %, aunque uno de los cinco casos empeora.
- **ArchUnit**: del 81,6 % al 93,0 %.
- **Lombok**: del 89,0 % al 97,3 %.

Se instalan con `npx skills add agent-paradise/skills` en Claude Code, Cursor, Codex y otros agentes. Hasta diciembre de 2026, el proyecto se llamaba `forja`.

---
titulo: Guía de job workers de Camunda 8
resumen: Guía paso a paso de job workers en Camunda 8 Self-Managed con Spring Boot. Conceptos, entorno con Docker Compose y primeros workers.
corto: "Paso a paso: conceptos, entorno con Docker Compose y primeros workers con Spring Boot."
miniatura: /imagenes/tarjetas/camunda-job-workers-guide.webp
area: camunda
tecnologias: [Java 25, Spring Boot 3.5, Camunda 8.8, BPMN, Docker Compose]
repo: https://github.com/vicente-priego-aviles/camunda-job-workers-guide
destacado: 5
orden: 21
imagen:
  src: /imagenes/camunda-job-workers-guide.webp
  alt: "Operate, la interfaz de Camunda 8, con una instancia completada del proceso de saludo de la guía: inicio, tarea «Saludar» y fin. Entre las variables, el mensaje que generó el worker."
  ancho: 1280
  alto: 800
---

Una guía en capítulos, escrita en Markdown dentro del propio repositorio junto al proyecto de ejemplo.

- **01 · Introducción y setup**: qué es un job worker y un job (tipo, variables, cabeceras), cómo levantar Camunda con Docker Compose, comprobar los servicios, entrar en sus interfaces web y resolver problemas.
- **02 · Primeros pasos**: crear el proyecto con Spring Initializr, configurar la conexión a Camunda, un primer worker mínimo (`saludar`) y otros con más lógica (`calcular`, `validar-usuario`), desplegar procesos BPMN, tests y una lista de verificación.

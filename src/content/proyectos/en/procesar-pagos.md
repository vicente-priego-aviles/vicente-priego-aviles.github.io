---
titulo: Processing payments with Camunda 8
resumen: First steps with Camunda 8 and Spring Boot. Deploys a process model, starts an instance and handles a service task.
corto: "First steps: deploy a process, start an instance and handle a task."
icono: tarjeta
area: camunda
tecnologias: [Java 21, Spring Boot 3.4, Camunda 8.7, BPMN]
repo: https://github.com/vicente-priego-aviles/procesar-pagos
web: https://github.com/vicente-priego-aviles/camunda-job-workers-guide
webTexto: Job workers guide (Spanish)
orden: 22
---

Starter project: to learn how to build job workers step by step with Camunda 8.8, see my [job workers guide](https://github.com/vicente-priego-aviles/camunda-job-workers-guide) (in Spanish). This example uses the Camunda SDK for Spring Boot against a local Camunda installation and includes examples of the three basic interactions with Zeebe:

1. Deploying a process model (`procesar-pagos.bpmn`: payment request received → prepare transaction → charge credit card → payment executed).
2. Starting a process instance.
3. Handling a service task with a job worker (`CargarTarjetaCreditoWorker`).

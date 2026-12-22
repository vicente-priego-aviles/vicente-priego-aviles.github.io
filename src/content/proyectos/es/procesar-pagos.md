---
titulo: Procesar pagos con Camunda 8
resumen: Primeros pasos con Camunda 8 y Spring Boot. Despliega un modelo de proceso, inicia una instancia y atiende una tarea de servicio.
corto: "Primeros pasos: desplegar un proceso, iniciar una instancia y atender una tarea."
icono: tarjeta
area: camunda
tecnologias: [Java 21, Spring Boot 3.4, Camunda 8.7, BPMN]
repo: https://github.com/vicente-priego-aviles/procesar-pagos
web: https://github.com/vicente-priego-aviles/camunda-job-workers-guide
webTexto: Guía de job workers
orden: 22
---

Proyecto de iniciación: para aprender a crear job workers paso a paso, con Camunda 8.8, está mi [guía de job workers](https://github.com/vicente-priego-aviles/camunda-job-workers-guide). Este ejemplo usa el SDK de Camunda para Spring Boot contra una instalación local de Camunda e incluye ejemplos de las tres interacciones básicas con Zeebe:

1. Desplegar un modelo de proceso (`procesar-pagos.bpmn`: solicitud de pago recibida → preparar transacción → cargar tarjeta de crédito → pago ejecutado).
2. Iniciar una instancia de proceso.
3. Atender una tarea de servicio con un job worker (`CargarTarjetaCreditoWorker`).

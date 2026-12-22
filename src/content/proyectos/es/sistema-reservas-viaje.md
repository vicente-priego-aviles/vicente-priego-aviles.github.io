---
titulo: Sistema de reservas de viaje
resumen: Reservas de vuelo, hotel y coche orquestadas con Camunda 8. Seis microservicios con arquitectura hexagonal y DDD, reservas en paralelo y compensaciones con el patrón Saga.
corto: "Vuelo, hotel y coche en seis microservicios orquestados con Camunda 8 y el patrón Saga."
miniatura: /imagenes/tarjetas/sistema-reservas-viaje.webp
area: camunda
tecnologias: [Java 25, Spring Boot 4.1, Camunda 8.9, BPMN, jMolecules, Docker]
repo: https://github.com/java-cadabra/sistema-reservas-viaje
destacado: 4
orden: 20
imagen:
  src: /imagenes/sistema-reservas-viaje.webp
  alt: "Proceso BPMN principal: validar los datos de entrada, gestión del cliente, revisar los datos, proceso de reserva y proceso de pago, cada paso automático con su salida de error; si falla la reserva, se avisa al cliente."
  ancho: 2000
  alto: 654
diagrama:
  src: /diagramas/sistema-reservas-viaje.es.svg
  alt: "servicio-reservas inicia el proceso BPMN en Camunda 8, que reparte el trabajo en tres subprocesos (gestión del cliente, reserva y pago) atendidos por los workers de servicio-clientes, servicio-vuelos, servicio-hoteles, servicio-alquiler-coches y servicio-pagos."
---

Un sistema de reservas de viaje con Camunda 8 como orquestador BPMN. `servicio-reservas` coordina e inicia el proceso; el resto de microservicios atienden sus tareas como job workers.

**Características**
- Arquitectura hexagonal: separación entre dominio, aplicación e infraestructura.
- DDD con el modelado explícito de jMolecules; un agregado por servicio (`Cliente`, `ReservaVuelo`, `ReservaHotel`, `ReservaAlquilerCoche`, `Pago`, `ReservaViaje`).
- Reservas simultáneas de vuelo, hotel y coche, con compensaciones automáticas (patrón Saga) si algo falla.
- Observabilidad con health checks, métricas y logs estructurados; despliegue con Docker Compose.
- Primeros tests unitarios y de integración, en dos workers. Es un proyecto de aprendizaje en marcha y falta cubrir casi todo lo demás.

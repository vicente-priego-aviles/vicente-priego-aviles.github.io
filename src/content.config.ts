import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Una ficha por proyecto y por idioma: src/content/proyectos/<es|en>/<repo>.md
const proyectos = defineCollection({
  loader: glob({ base: "./src/content/proyectos", pattern: "**/*.md" }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    // Una frase, para la tarjeta de la portada
    corto: z.string().max(110),
    // Cabecera de la tarjeta: una imagen de 760 × 380 o, si no hay, un icono
    miniatura: z.string().optional(),
    icono: z.enum(["fabrica", "tarjeta", "avion"]).optional(),
    area: z.enum(["ia", "camunda", "spring", "divulgacion", "personal"]),
    tecnologias: z.array(z.string()),
    repo: z.url(),
    web: z.url().optional(),
    webTexto: z.string().optional(),
    // Posición en la portada (los fijados del perfil); sin valor, solo en /proyectos/
    destacado: z.number().int().positive().optional(),
    orden: z.number().int(),
    // Foto o captura del proyecto
    imagen: z
      .object({ src: z.string(), alt: z.string(), ancho: z.number().int(), alto: z.number().int() })
      .optional(),
    diagrama: z
      .object({ src: z.string(), alt: z.string() })
      .optional(),
  }),
});

// El CV, uno por idioma. Lo genera tools/generar-cv.mjs de escaparate-dev: no se edita a mano.
const cv = defineCollection({
  loader: glob({ base: "./src/content/cv", pattern: "*.md" }),
  schema: z.object({ nombre: z.string(), puesto: z.string(), lugar: z.string() }),
});

export const collections = { proyectos, cv };

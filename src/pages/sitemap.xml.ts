// Mapa del sitio para los buscadores: cada página con su equivalente en el otro idioma.
import type { APIRoute } from "astro";
import { idiomas, ruta, type ClaveRuta } from "../i18n/textos";
import { enOrden, slugDe } from "../lib/proyectos";

const claves: ClaveRuta[] = ["inicio", "proyectos", "cv", "contacto"];

export const GET: APIRoute = async ({ site }) => {
  const paginas: { clave: ClaveRuta; slug?: string }[] = [
    ...claves.map((clave) => ({ clave })),
    ...(await enOrden("es")).map((p) => ({ clave: "proyectos" as const, slug: slugDe(p) })),
  ];
  const url = (idioma: (typeof idiomas)[number], p: (typeof paginas)[number]) => new URL(ruta(idioma, p.clave, p.slug), site).href;
  const entradas = paginas.flatMap((p) => {
    const alternas = idiomas.map((i) => `<xhtml:link rel="alternate" hreflang="${i}" href="${url(i, p)}"/>`).join("");
    return idiomas.map((i) => `<url><loc>${url(i, p)}</loc>${alternas}</url>`);
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entradas.join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};

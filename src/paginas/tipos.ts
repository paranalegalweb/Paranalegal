export type AbogadoId = 'fowler' | 'harrington' | 'gareis';

/**
 * Los textos admiten dos marcas simples: **negrita** y [enlace](url).
 */
export type Bloque = {
  titulo: string;
  parrafos?: string[];
  lista?: string[];
  /** Pasos numerados. En las páginas de especialidad van en la franja negra. */
  pasos?: { titulo: string; texto: string }[];
  tabla?: { columnas: string[]; filas: string[][] };
  cierre?: string;
};

export type Pagina = {
  /** Con barra al principio y al final: /accidentes-de-transito/ */
  ruta: string;
  tipo: 'especialidad' | 'nota' | 'perfil' | 'blog';
  abogado?: AbogadoId;
  /** <title> */
  title: string;
  description: string;
  /** Nombre corto para menús, migas y tarjetas */
  nombre: string;
  eyebrow: string;
  h1: string;
  /** Parte final del H1, en dorado */
  h1Dorado: string;
  bajada: string;
  /** Respuesta directa a la búsqueda: es lo que citan los asistentes de IA */
  resumen?: string;
  bloques: Bloque[];
  faqs?: { q: string; a: string }[];
  fuentes?: { texto: string; url: string }[];
  /** Rutas de otras páginas */
  relacionadas?: string[];
  publicado: string;
  actualizado: string;
  waMensaje: string;
};

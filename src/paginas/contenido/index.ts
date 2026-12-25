import type { Pagina } from '../tipos';
import { fowler } from './fowler';
import { harrington } from './harrington';
import { gareis } from './gareis';

const blog: Pagina = {
  ruta: '/blog/',
  tipo: 'blog',
  title: 'Blog legal: ART, tránsito, familia y amparos | Paraná Legal',
  description: 'Respuestas claras a preguntas legales en Entre Ríos: ART, accidentes de tránsito, cuota alimentaria, divorcio y amparos. Escritas por el equipo de Paraná Legal.',
  nombre: 'Blog',
  eyebrow: 'Blog de Paraná Legal',
  h1: 'Respuestas claras a ',
  h1Dorado: 'preguntas legales',
  bajada: 'Qué hacer, en qué plazo y con qué documentación. Temas de trabajo, tránsito, familia y salud, explicados para quien vive en Entre Ríos.',
  bloques: [],
  publicado: '2026-12-23',
  actualizado: '2026-12-23',
  waMensaje: 'Hola, quiero hacer una consulta.',
};

export const PAGINAS: Pagina[] = [...fowler, ...harrington, ...gareis, blog];

export const porRuta = (ruta: string) => PAGINAS.find((p) => p.ruta === ruta);

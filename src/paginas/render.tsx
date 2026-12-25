import { renderToStaticMarkup } from 'react-dom/server';
import { ABOGADOS } from './abogados';
import { PAGINAS, porRuta } from './contenido';
import { PaginaEstatica } from './PaginaEstatica';
import type { AbogadoId, Pagina } from './tipos';

const SITIO = 'https://paranalegal.com';
const ESTUDIO = { '@id': `${SITIO}/#organization` };

const escapar = (t: string) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function persona(id: AbogadoId) {
  const a = ABOGADOS[id];
  return {
    '@type': 'Person',
    '@id': `${SITIO}${a.ruta}#persona`,
    name: a.nombre,
    jobTitle: a.titulo,
    url: `${SITIO}${a.ruta}`,
    identifier: `Colegio de la Abogacía de Entre Ríos, ${a.matricula}`,
    knowsAbout: a.temas,
    worksFor: ESTUDIO,
    workLocation: { '@type': 'Place', name: 'Paraná Legal', address: 'Santa Fe 53, Paraná, Entre Ríos, Argentina' },
    ...(id === 'gareis' && {
      subjectOf: {
        '@type': 'NewsArticle',
        url: 'https://www.unoentrerios.com.ar/la-provincia/nueva-ley-discapacidad-que-cambios-desafios-y-expectativas-presenta-su-implementacion-n10298129.html',
      },
    }),
  };
}

function datosEstructurados(p: Pagina) {
  const url = SITIO + p.ruta;
  const fechas = { datePublished: p.publicado, dateModified: p.actualizado, inLanguage: 'es-AR' };
  const migas = [
    { name: 'Inicio', item: `${SITIO}/` },
    ...(p.tipo === 'nota' ? [{ name: 'Blog', item: `${SITIO}/blog/` }] : []),
    { name: p.nombre, item: url },
  ];
  const grafo: object[] = [
    {
      '@type': 'LegalService',
      ...ESTUDIO,
      name: 'Paraná Legal',
      url: `${SITIO}/`,
      image: `${SITIO}/og-image.png`,
      telephone: '+54 343 470 6093',
      address: { '@type': 'PostalAddress', streetAddress: 'Santa Fe 53', addressLocality: 'Paraná', addressRegion: 'Entre Ríos', postalCode: '3100', addressCountry: 'AR' },
    },
    { '@type': 'BreadcrumbList', itemListElement: migas.map((m, i) => ({ '@type': 'ListItem', position: i + 1, ...m })) },
  ];

  if (p.abogado) grafo.push(persona(p.abogado));

  if (p.tipo === 'nota') {
    grafo.push({
      '@type': 'BlogPosting',
      '@id': `${url}#nota`,
      headline: p.nombre,
      description: p.description,
      url,
      mainEntityOfPage: url,
      image: `${SITIO}/og-image.png`,
      author: { '@id': `${SITIO}${ABOGADOS[p.abogado!].ruta}#persona` },
      publisher: ESTUDIO,
      citation: p.fuentes?.map((f) => f.url),
      ...fechas,
    });
  }
  if (p.tipo === 'especialidad') {
    grafo.push({
      '@type': 'Service',
      '@id': `${url}#servicio`,
      name: p.nombre,
      serviceType: p.nombre,
      description: p.description,
      url,
      provider: ESTUDIO,
      areaServed: [
        { '@type': 'City', name: 'Paraná' },
        { '@type': 'AdministrativeArea', name: 'Entre Ríos' },
      ],
    });
    grafo.push({ '@type': 'WebPage', '@id': url, url, name: p.title, author: { '@id': `${SITIO}${ABOGADOS[p.abogado!].ruta}#persona` }, ...fechas });
  }
  if (p.tipo === 'perfil') {
    grafo.push({ '@type': 'ProfilePage', '@id': url, url, name: p.title, mainEntity: { '@id': `${url}#persona` }, ...fechas });
  }
  if (p.tipo === 'blog') {
    grafo.push({
      '@type': 'Blog',
      '@id': url,
      url,
      name: 'Blog de Paraná Legal',
      publisher: ESTUDIO,
      blogPost: PAGINAS.filter((x) => x.tipo === 'nota').map((x) => ({ '@type': 'BlogPosting', headline: x.nombre, url: SITIO + x.ruta, datePublished: x.publicado })),
    });
  }
  if (p.faqs) {
    grafo.push({ '@type': 'FAQPage', '@id': `${url}#preguntas`, mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  }
  return { '@context': 'https://schema.org', '@graph': grafo };
}

function cabecera(p: Pagina) {
  const url = SITIO + p.ruta;
  const t = escapar(p.title);
  const d = escapar(p.description);
  return `<title>${t}</title>
    <meta name="description" content="${d}" />
    <link rel="canonical" href="${url}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <meta property="og:type" content="${p.tipo === 'nota' ? 'article' : 'website'}" />
    <meta property="og:title" content="${t}" />
    <meta property="og:description" content="${d}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${SITIO}/og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:locale" content="es_AR" />
    <meta property="og:site_name" content="Paraná Legal" />
    <meta name="twitter:card" content="summary_large_image" />${
      p.tipo === 'nota' ? `\n    <meta property="article:published_time" content="${p.publicado}" />\n    <meta property="article:modified_time" content="${p.actualizado}" />` : ''
    }
    <script type="application/ld+json">${JSON.stringify(datosEstructurados(p)).replace(/</g, '\\u003c')}</script>`;
}

export function renderPagina(ruta: string) {
  const p = porRuta(ruta);
  if (!p) throw new Error(`No hay contenido para ${ruta}. Agregalo en src/paginas/contenido/.`);
  return { cabecera: cabecera(p), cuerpo: renderToStaticMarkup(<PaginaEstatica p={p} />) };
}

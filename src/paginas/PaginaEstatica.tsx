import type { ReactNode } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MessageCircleQuestion,
  Phone,
  Video,
} from 'lucide-react';
import heroBg from '@/assets/7e73778ff2b7d283667d8af7e0d5912a02ee4fb2.webp';
import heroBgMobile from '@/assets/10c8f7353ea862478caf79a37795f22d1eaa6127.webp';
import logoImage from '@/assets/6748625df0920d908e397e95d9b2dd954daeb897.webp';
import logoPie from '@/assets/96541324be65db62bc366547e85317d16df43ad4.webp';
import { ABOGADOS, type Abogado } from './abogados';
import { PAGINAS, porRuta } from './contenido';
import type { Bloque, Pagina } from './tipos';

/*
 * Estas páginas se convierten en HTML al compilar (ver vite-paginas.ts), así Google y los
 * asistentes de IA leen todo el texto sin ejecutar JavaScript. No usar hooks ni eventos acá:
 * lo interactivo está en cliente.ts.
 */

const WHATSAPP_ESTUDIO = '5493434706093';

const MENU = [
  '/accidentes-de-trabajo-art/',
  '/accidentes-de-transito/',
  '/derecho-de-familia/',
  '/amparos/',
  '/blog/',
].map((ruta) => porRuta(ruta)!);

export const fechaLarga = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const waLink = (p: Pagina) =>
  `https://wa.me/${p.abogado ? ABOGADOS[p.abogado].whatsapp : WHATSAPP_ESTUDIO}?text=${encodeURIComponent(p.waMensaje)}`;

/** Convierte **negrita** y [texto](url) en elementos. */
function rico(texto: string): ReactNode[] {
  return texto
    .split(/(\*\*.+?\*\*(?!\*)|\[[^\]]+\]\([^\s]+?\)(?=[^)]|$))/g)
    .filter(Boolean)
    .map((parte, i) => {
      if (parte.startsWith('**')) {
        return <strong key={i} className="font-semibold text-black">{rico(parte.slice(2, -2))}</strong>;
      }
      const enlace = parte.match(/^\[([^\]]+)\]\((.+)\)$/);
      if (enlace) return <Enlace key={i} href={enlace[2]}>{enlace[1]}</Enlace>;
      return parte;
    });
}

function Enlace({ href, children }: { href: string; children: ReactNode }) {
  const externo = href.startsWith('http');
  return (
    <a
      href={href}
      {...(externo ? { target: '_blank', rel: 'noopener' } : {})}
      className="font-semibold text-black underline decoration-[#d8ac6d] decoration-2 underline-offset-4 hover:text-[#8b7355] transition-colors"
    >
      {children}
    </a>
  );
}

function BotonWhatsApp({ p, lugar, label = 'Consultar por WhatsApp' }: { p: Pagina; lugar: string; label?: string }) {
  return (
    <a
      href={waLink(p)}
      target="_blank"
      rel="noopener noreferrer"
      data-contacto={lugar}
      className="relative group overflow-hidden bg-[#d8ac6d] text-black w-full sm:w-auto px-5 sm:px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-[0_0_20px_rgba(216,172,109,0.3)] hover:shadow-[0_0_40px_rgba(216,172,109,0.5)] hover:-translate-y-0.5 inline-flex items-center justify-between sm:justify-center gap-3"
    >
      <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
      <span className="relative z-10 flex items-center gap-2 sm:gap-3">
        <MessageCircle className="w-5 h-5 flex-shrink-0" />
        <span className="text-[15px] sm:text-lg">{label}</span>
      </span>
      <span className="relative z-10 flex items-center justify-center w-8 h-8 sm:w-auto sm:h-auto rounded-full bg-black/15 sm:bg-transparent">
        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
      </span>
    </a>
  );
}

/* ---------- Encabezado: mismo comportamiento que el menú del sitio ---------- */
function Encabezado({ p }: { p: Pagina }) {
  return (
    <header data-encabezado className="group/nav fixed top-0 left-0 right-0 z-50 px-4 md:px-6 transition-[padding] duration-300 data-[fijo]:pt-3">
      <nav aria-label="Principal" className="transition-all duration-300 group-data-[fijo]/nav:bg-white group-data-[fijo]/nav:shadow-xl group-data-[fijo]/nav:rounded-2xl">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-4 group-data-[fijo]/nav:py-3 flex items-center justify-between gap-6 transition-all duration-300">
          <a href="/" aria-label="Paraná Legal, inicio" className="flex-shrink-0">
            <img
              src={logoImage}
              alt="Paraná Legal — Estudio Jurídico Integral en Paraná, Entre Ríos"
              className="w-auto brightness-0 invert h-[52px] sm:h-[72px] transition-all duration-300 group-data-[fijo]/nav:invert-0 group-data-[fijo]/nav:h-[44px] sm:group-data-[fijo]/nav:h-[56px]"
            />
          </a>

          <div className="hidden lg:flex items-center gap-7">
            {MENU.map((m) => (
              <a
                key={m.ruta}
                href={m.ruta}
                aria-current={m.ruta === p.ruta ? 'page' : undefined}
                className="text-sm font-medium text-white group-data-[fijo]/nav:text-black hover:text-[#d8ac6d] group-data-[fijo]/nav:hover:text-[#d8ac6d] aria-[current=page]:text-[#d8ac6d] group-data-[fijo]/nav:aria-[current=page]:text-[#d8ac6d] transition-colors"
              >
                {m.nombre}
              </a>
            ))}
            <a
              href={waLink(p)}
              target="_blank"
              rel="noopener noreferrer"
              data-contacto="menu"
              className="bg-[#d8ac6d] hover:bg-[#c99b5c] text-white px-6 py-2 rounded-lg transition-colors duration-300"
            >
              Contacto
            </a>
          </div>

          <details className="lg:hidden">
            <summary aria-label="Menú" className="list-none [&::-webkit-details-marker]:hidden cursor-pointer p-2 -mr-2 text-white group-data-[fijo]/nav:text-black">
              <Menu className="w-6 h-6" />
            </summary>
            <div className="absolute left-0 right-0 top-full mt-2 bg-black/95 rounded-2xl p-3 shadow-xl">
              {MENU.map((m) => (
                <a
                  key={m.ruta}
                  href={m.ruta}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-white hover:bg-[#d8ac6d]/10 hover:text-[#d8ac6d] transition-colors"
                >
                  <ChevronRight className="w-4 h-4 text-[#d8ac6d] flex-shrink-0" />
                  {m.nombre}
                </a>
              ))}
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}

function Migas({ p }: { p: Pagina }) {
  const enBlog = p.tipo === 'nota';
  return (
    <nav aria-label="Ruta de navegación" className="mb-6 text-xs sm:text-sm text-gray-400 flex flex-wrap items-center gap-x-2 gap-y-1">
      <a href="/" className="hover:text-[#d8ac6d] transition-colors">Inicio</a>
      <ChevronRight className="w-3.5 h-3.5" />
      {enBlog && (
        <>
          <a href="/blog/" className="hover:text-[#d8ac6d] transition-colors">Blog</a>
          <ChevronRight className="w-3.5 h-3.5" />
        </>
      )}
      <span aria-current="page" className="text-gray-300">{p.nombre}</span>
    </nav>
  );
}

function Portada({ p }: { p: Pagina }) {
  const abogado = p.abogado && ABOGADOS[p.abogado];
  const conFoto = abogado && (p.tipo === 'especialidad' || p.tipo === 'perfil');
  return (
    <section className={`relative flex items-center overflow-hidden bg-[#000000] ${conFoto ? 'lg:min-h-[86vh]' : ''}`}>
      <div className="absolute inset-0 bg-cover bg-center grayscale opacity-40 hidden sm:block" style={{ backgroundImage: `url('${heroBg}')` }} />
      <div className="absolute inset-0 bg-cover bg-center grayscale opacity-40 sm:hidden" style={{ backgroundImage: `url('${heroBgMobile}')` }} />
      <div className="absolute inset-0 bg-gradient-to-r from-[#000000] via-[#000000]/80 to-transparent" />
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#000000] to-transparent" />

      <div className={`relative z-10 max-w-7xl mx-auto px-5 sm:px-6 pt-32 sm:pt-40 pb-16 sm:pb-20 w-full ${conFoto ? 'grid lg:grid-cols-[1fr_380px] gap-12 items-center' : ''}`}>
        <div className="max-w-3xl" data-entrada>
          <Migas p={p} />
          <span className="text-[#d8ac6d] font-bold tracking-widest uppercase text-xs sm:text-sm block mb-4">{p.eyebrow}</span>
          <h1 className={`font-bold text-white mb-6 leading-[1.1] tracking-tight ${p.tipo === 'nota' ? 'text-3xl sm:text-4xl md:text-5xl' : 'text-4xl sm:text-5xl md:text-6xl'}`}>
            {p.h1}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d8ac6d] to-[#f3dca8]">{p.h1Dorado}</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 leading-relaxed font-light max-w-2xl">{p.bajada}</p>

          {p.tipo === 'nota' && abogado && (
            <div className="mt-8 flex items-center gap-3">
              <img src={abogado.foto} alt="" className={`w-12 h-12 rounded-xl object-cover ${abogado.fotoPos} ring-2 ring-[#d8ac6d]/60 flex-shrink-0`} />
              <p className="text-sm text-gray-400 leading-snug">
                <a href={abogado.ruta} rel="author" className="block font-semibold text-white hover:text-[#d8ac6d] transition-colors">
                  {abogado.titulo} {abogado.nombre}
                </a>
                {abogado.matricula} · <time dateTime={p.actualizado}>{fechaLarga(p.actualizado)}</time>
              </p>
            </div>
          )}

          {conFoto && (
            <div className="mt-8 sm:mt-10">
              <BotonWhatsApp p={p} lugar="portada" />
              <p className="text-gray-400 text-xs sm:text-sm mt-3 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#d8ac6d]" />
                Lunes a viernes de 9 a 17 · Presencial y por videollamada
              </p>
            </div>
          )}
        </div>

        {conFoto && (
          <div className="relative max-w-sm w-full" data-entrada>
            <div className="absolute -inset-6 bg-[#d8ac6d]/15 rounded-full blur-[80px] pointer-events-none" />
            <div className="relative bg-white rounded-3xl overflow-hidden shadow-[0_20px_50px_rgb(216,172,109,0.15)]">
              <div className="h-72 lg:h-80 overflow-hidden">
                <img
                  src={abogado.foto}
                  alt={`${abogado.titulo} ${abogado.nombre}, ${abogado.areas}, Paraná`}
                  className={`w-full h-full object-cover ${abogado.fotoPos} grayscale-[30%]`}
                />
              </div>
              <div className="p-6">
                <p className="text-[#d8ac6d] font-semibold text-xs uppercase tracking-wide mb-2">{p.tipo === 'perfil' ? abogado.cargo : 'Te asesora'}</p>
                <p className="text-xl font-bold text-black leading-tight mb-1">
                  {p.tipo === 'perfil' ? `${abogado.titulo} ${abogado.nombre}` : <a href={abogado.ruta} className="hover:text-[#d8ac6d] transition-colors">{abogado.titulo} {abogado.nombre}</a>}
                </p>
                <p className="text-[#524F4C] text-sm">{abogado.matricula}</p>
                <div className="w-12 h-1 bg-gradient-to-r from-[#d8ac6d] to-transparent mt-4" />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Tabla({ tabla }: { tabla: NonNullable<Bloque['tabla']> }) {
  return (
    <div className="mt-6 rounded-2xl border border-gray-200 overflow-hidden bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
      <table className="w-full text-left text-sm sm:text-base max-sm:block">
        <thead className="bg-[#000000] text-[#d8ac6d] max-sm:sr-only">
          <tr>
            {tabla.columnas.map((c, i) => <th key={i} scope="col" className="px-5 py-4 font-semibold text-sm">{c}</th>)}
          </tr>
        </thead>
        <tbody className="max-sm:block">
          {tabla.filas.map((fila, i) => (
            <tr key={i} className="border-t border-gray-100 align-top max-sm:block max-sm:py-3">
              {fila.map((celda, j) => (
                <td key={j} className={`px-5 py-4 leading-relaxed max-sm:block max-sm:py-1.5 ${j === 0 ? 'font-semibold text-black' : 'text-[#524F4C]'}`}>
                  {tabla.columnas[j] && <span className={`sm:hidden block text-xs font-semibold text-[#8b7355] ${j === 0 && !tabla.columnas[0] ? 'hidden' : ''}`}>{tabla.columnas[j]}</span>}
                  {celda}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Pasos({ pasos }: { pasos: NonNullable<Bloque['pasos']> }) {
  return (
    <ol className="mt-6 space-y-5">
      {pasos.map((paso, i) => (
        <li key={i} className="flex gap-4">
          <span className="w-9 h-9 rounded-xl bg-[#000000] text-[#d8ac6d] font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
          <div>
            <h3 className="font-bold text-black text-base sm:text-lg leading-snug">{paso.titulo}</h3>
            <p className="text-[#524F4C] leading-relaxed mt-1">{rico(paso.texto)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function BloqueTexto({ b }: { b: Bloque }) {
  return (
    <section className="mb-12 last:mb-0" data-aparece>
      <h2 className="text-2xl sm:text-3xl font-bold text-black tracking-tight leading-tight">{b.titulo}</h2>
      <div className="w-12 h-1 bg-gradient-to-r from-[#d8ac6d] to-transparent mt-4 mb-5" />
      {b.parrafos?.map((t, i) => <p key={i} className="text-[#524F4C] leading-relaxed text-base sm:text-lg mb-4">{rico(t)}</p>)}
      {b.lista && (
        <ul className="space-y-3 my-4">
          {b.lista.map((t, i) => (
            <li key={i} className="flex gap-3 text-[#524F4C] leading-relaxed text-base sm:text-lg">
              <Check className="w-5 h-5 text-[#d8ac6d] flex-shrink-0 mt-1" />
              <span>{rico(t)}</span>
            </li>
          ))}
        </ul>
      )}
      {b.tabla && <Tabla tabla={b.tabla} />}
      {b.pasos && <Pasos pasos={b.pasos} />}
      {b.cierre && <p className="text-[#524F4C] leading-relaxed text-base sm:text-lg mt-6">{rico(b.cierre)}</p>}
    </section>
  );
}

/** Pasos en franja negra, como la sección de pasos de las landings. */
function FranjaPasos({ b, p }: { b: Bloque; p: Pagina }) {
  return (
    <section className="py-16 sm:py-24 bg-[#000000] relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-[400px] bg-[#d8ac6d]/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="max-w-6xl mx-auto px-5 sm:px-6 relative z-10">
        <h2 data-aparece className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight text-center max-w-3xl mx-auto mb-10 sm:mb-14">{b.titulo}</h2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {b.pasos!.map((paso, i) => (
            <li key={i} data-aparece className="bg-[#0a0a0a]/95 border border-[#ffffff]/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 hover:border-[#d8ac6d]/40 transition-colors duration-500">
              <span className="w-12 h-12 bg-[#000000] text-[#d8ac6d] rounded-xl flex items-center justify-center border border-[#d8ac6d]/20 font-bold text-xl mb-5">{i + 1}</span>
              <h3 className="text-white font-bold text-lg sm:text-xl mb-2">{paso.titulo}</h3>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base">{paso.texto}</p>
            </li>
          ))}
        </ol>
        <div className="text-center mt-10 sm:mt-14"><BotonWhatsApp p={p} lugar="pasos" /></div>
      </div>
    </section>
  );
}

function TarjetaPagina({ p }: { p: Pagina }) {
  const abogado = p.abogado && ABOGADOS[p.abogado];
  return (
    <a
      href={p.ruta}
      data-aparece
      className="group bg-white rounded-3xl p-6 sm:p-7 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_20px_50px_rgb(216,172,109,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      <span className="text-[#8b7355] font-semibold text-xs uppercase tracking-wide mb-3">{p.eyebrow}</span>
      <h3 className="text-lg sm:text-xl font-bold text-black leading-snug mb-3 group-hover:text-[#d8ac6d] transition-colors">{p.nombre}</h3>
      <p className="text-[#524F4C] text-sm leading-relaxed mb-5">{p.bajada}</p>
      <span className="mt-auto flex items-center gap-3 text-sm text-[#524F4C]">
        {abogado && <img src={abogado.foto} alt="" loading="lazy" className={`w-9 h-9 rounded-lg object-cover ${abogado.fotoPos} flex-shrink-0`} />}
        {abogado && <span>{abogado.titulo} {abogado.nombre}</span>}
        <ArrowRight className="w-4 h-4 text-[#d8ac6d] ml-auto flex-shrink-0 group-hover:translate-x-1 transition-transform" />
      </span>
    </a>
  );
}

function Lateral({ p, abogado }: { p: Pagina; abogado: Abogado }) {
  return (
    <aside className="lg:sticky lg:top-28 self-start bg-white rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6">
      <p className="font-bold text-black text-lg leading-snug mb-1">¿Te pasó algo así?</p>
      <p className="text-[#524F4C] text-sm leading-relaxed mb-5">Contanos tu caso por WhatsApp. Lo lee {abogado.titulo.toLowerCase() === 'abogada' ? 'la abogada' : 'el abogado'} {abogado.nombre}.</p>
      <a
        href={waLink(p)}
        target="_blank"
        rel="noopener noreferrer"
        data-contacto="lateral"
        className="flex items-center justify-center gap-2 w-full bg-[#d8ac6d] hover:bg-[#c99b5c] text-black font-bold py-3.5 rounded-xl transition-colors"
      >
        <MessageCircle className="w-5 h-5" />
        Escribirle a {abogado.pila}
      </a>
      <ul className="mt-5 space-y-3 text-sm text-[#524F4C]">
        <li className="flex gap-2.5"><MapPin className="w-4 h-4 text-[#d8ac6d] mt-0.5 flex-shrink-0" />Santa Fe 53, Paraná</li>
        <li className="flex gap-2.5"><Video className="w-4 h-4 text-[#d8ac6d] mt-0.5 flex-shrink-0" />Videollamada para toda Entre Ríos</li>
        <li className="flex gap-2.5"><Clock className="w-4 h-4 text-[#d8ac6d] mt-0.5 flex-shrink-0" />Lunes a viernes de 9 a 17</li>
      </ul>
    </aside>
  );
}

function Cuerpo({ p, bloques, conResumen, conFuentes }: { p: Pagina; bloques: Bloque[]; conResumen?: boolean; conFuentes?: boolean }) {
  const abogado = ABOGADOS[p.abogado!];
  return (
    <div className="py-14 sm:py-20 bg-[#f9f9f9] relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="max-w-6xl mx-auto px-5 sm:px-6 relative z-10 grid lg:grid-cols-[minmax(0,1fr)_300px] gap-10 lg:gap-14">
        <div>
          {conResumen && p.resumen && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#d8ac6d]/40 shadow-[0_8px_30px_rgb(0,0,0,0.04)] mb-12">
              <p className="font-bold text-black text-lg mb-2">{p.tipo === 'perfil' ? 'Quién es' : 'En resumen'}</p>
              <p data-resumen className="text-[#524F4C] leading-relaxed text-base sm:text-lg">{rico(p.resumen)}</p>
            </div>
          )}
          {bloques.map((b) => <BloqueTexto key={b.titulo} b={b} />)}
          {conFuentes && p.fuentes && (
            <section className="mt-12 pt-8 border-t border-gray-200">
              <h2 className="text-lg font-bold text-black mb-4 flex items-center gap-2"><BookOpen className="w-5 h-5 text-[#d8ac6d]" />Fuentes</h2>
              <ul className="space-y-2.5">
                {p.fuentes.map((f) => (
                  <li key={f.url + f.texto}>
                    <a href={f.url} target="_blank" rel="noopener" className="inline-flex gap-2 text-sm text-[#524F4C] hover:text-black transition-colors">
                      <ExternalLink className="w-4 h-4 text-[#d8ac6d] flex-shrink-0 mt-0.5" />
                      <span className="underline underline-offset-2 decoration-gray-300">{f.texto}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
        <Lateral p={p} abogado={abogado} />
      </div>
    </div>
  );
}

function Preguntas({ faqs }: { faqs: NonNullable<Pagina['faqs']> }) {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex justify-center items-center w-16 h-16 rounded-2xl bg-[#d8ac6d]/10 mb-6 text-[#d8ac6d]"><MessageCircleQuestion className="w-8 h-8" /></div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black tracking-tight">Preguntas Frecuentes</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((f) => (
            <details key={f.q} className="group bg-white border border-gray-100 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] overflow-hidden open:border-[#d8ac6d]/30 transition-all duration-300">
              <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-4 hover:bg-[#fcfcfc] transition-colors">
                <h3 className="font-bold text-black text-base sm:text-lg group-open:text-[#d8ac6d] transition-colors">{f.q}</h3>
                <span className="w-10 h-10 rounded-full bg-[#f5f5f5] flex items-center justify-center flex-shrink-0 group-open:bg-[#d8ac6d]/10 transition-colors">
                  <ChevronDown className="w-5 h-5 text-[#524F4C] group-open:text-[#d8ac6d] group-open:rotate-180 transition-transform duration-500" />
                </span>
              </summary>
              <p className="px-6 sm:px-8 pb-6 pt-1 text-[#524F4C] leading-relaxed text-base sm:text-lg">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Relacionadas({ rutas }: { rutas: string[] }) {
  return (
    <section className="py-16 sm:py-20 bg-[#f9f9f9]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-black tracking-tight mb-8">Seguí leyendo</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rutas.map((r) => <TarjetaPagina key={r} p={porRuta(r)!} />)}
        </div>
      </div>
    </section>
  );
}

function ListadoBlog() {
  const secciones = [
    { titulo: 'Últimas notas', paginas: PAGINAS.filter((x) => x.tipo === 'nota').sort((a, b) => b.publicado.localeCompare(a.publicado)) },
    { titulo: 'Guías por especialidad', paginas: PAGINAS.filter((x) => x.tipo === 'especialidad') },
  ];
  return (
    <div className="py-14 sm:py-20 bg-[#f9f9f9]">
      <div className="max-w-6xl mx-auto px-6 space-y-16">
        {secciones.map((s, i) => (
          <section key={s.titulo}>
            <h2 className="text-2xl sm:text-3xl font-bold text-black tracking-tight mb-8">{s.titulo}</h2>
            <div className={`grid sm:grid-cols-2 gap-5 lg:gap-6 ${i === 0 ? 'lg:grid-cols-3' : ''}`}>
              {s.paginas.map((x) => <TarjetaPagina key={x.ruta} p={x} />)}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

/* ---------- Pie: mismo diseño que el pie del sitio ---------- */
function Pie({ p }: { p: Pagina }) {
  const columnas = [
    { titulo: 'Especialidades', paginas: PAGINAS.filter((x) => x.tipo === 'especialidad') },
    { titulo: 'Abogados', paginas: PAGINAS.filter((x) => x.tipo === 'perfil') },
  ];
  const abogado = p.abogado && ABOGADOS[p.abogado];
  return (
    <footer className="relative bg-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#d8ac6d] to-transparent" />
      <div className="max-w-7xl mx-auto px-6 pt-12 md:pt-16 pb-28 sm:pb-8">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 mb-12">
          <div>
            <img src={logoPie} alt="Paraná Legal" loading="lazy" className="h-14 md:h-16 w-auto object-contain object-left mb-5" />
            <p className="text-[#524F4C] text-sm leading-relaxed max-w-xs">Estudio jurídico de consulta integral con sede en Paraná, Entre Ríos.</p>
          </div>
          {columnas.map((c) => (
            <div key={c.titulo}>
              <p className="text-black text-xs font-semibold tracking-widest uppercase mb-4">{c.titulo}</p>
              <ul className="space-y-2.5">
                {c.paginas.map((x) => <li key={x.ruta}><a href={x.ruta} className="text-[#524F4C] text-sm hover:text-[#d8ac6d] transition-colors">{x.nombre}</a></li>)}
                {c.titulo === 'Especialidades' && <li><a href="/blog/" className="text-[#524F4C] text-sm hover:text-[#d8ac6d] transition-colors">Blog</a></li>}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-black text-xs font-semibold tracking-widest uppercase mb-4">Contacto</p>
            <ul className="space-y-3 text-sm text-[#524F4C]">
              <li className="flex gap-2.5"><MapPin className="w-4 h-4 text-[#d8ac6d] flex-shrink-0 mt-0.5" />Santa Fe 53, Paraná, Entre Ríos</li>
              <li className="flex gap-2.5"><Phone className="w-4 h-4 text-[#d8ac6d] flex-shrink-0 mt-0.5" /><a href="tel:+543434706093" className="hover:text-[#d8ac6d] transition-colors">+54 343 470 6093</a></li>
              <li className="flex gap-2.5"><Mail className="w-4 h-4 text-[#d8ac6d] flex-shrink-0 mt-0.5" /><a href="mailto:estudioparanalegal@gmail.com" className="hover:text-[#d8ac6d] transition-colors break-all">estudioparanalegal@gmail.com</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-100 pt-6 text-xs text-[#524F4C]/80 flex flex-col md:flex-row md:justify-between gap-2">
          <p>© 2026 Paraná Legal{abogado && ` · Abog. ${abogado.nombre} · ${abogado.matricula}`}</p>
          <p>La información es general y no reemplaza el asesoramiento sobre tu caso.</p>
        </div>
      </div>
    </footer>
  );
}

function BotonFijoCelular({ p }: { p: Pagina }) {
  return (
    <div data-boton-fijo className="sm:hidden fixed bottom-0 left-0 right-0 z-40 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] bg-gradient-to-t from-black/90 to-black/0 translate-y-full invisible data-[visible]:translate-y-0 data-[visible]:visible transition-all duration-300">
      <a href={waLink(p)} target="_blank" rel="noopener noreferrer" data-contacto="fijo" className="flex items-center justify-between w-full bg-[#d8ac6d] text-black font-bold px-5 py-3.5 rounded-xl shadow-[0_0_30px_rgba(216,172,109,0.4)]">
        <span className="flex items-center gap-2 text-[15px]"><MessageCircle className="w-5 h-5" />Consultar por WhatsApp</span>
        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black/15"><ArrowRight className="w-4 h-4" /></span>
      </a>
    </div>
  );
}

export function PaginaEstatica({ p }: { p: Pagina }) {
  // En las páginas de especialidad, los pasos parten el texto en dos con la franja negra.
  const corte = p.tipo === 'especialidad' ? p.bloques.findIndex((b) => b.pasos) : -1;
  return (
    <div className="min-h-screen bg-white">
      <Encabezado p={p} />
      <main>
        <article>
          <Portada p={p} />
          {p.tipo === 'blog' && <ListadoBlog />}
          {p.tipo !== 'blog' && corte < 0 && <Cuerpo p={p} bloques={p.bloques} conResumen conFuentes />}
          {corte >= 0 && (
            <>
              <Cuerpo p={p} bloques={p.bloques.slice(0, corte)} conResumen />
              <FranjaPasos b={p.bloques[corte]} p={p} />
              <Cuerpo p={p} bloques={p.bloques.slice(corte + 1)} conFuentes />
            </>
          )}
          {p.faqs && <Preguntas faqs={p.faqs} />}
        </article>
        {p.relacionadas && <Relacionadas rutas={p.relacionadas} />}
      </main>
      <Pie p={p} />
      <BotonFijoCelular p={p} />
    </div>
  );
}

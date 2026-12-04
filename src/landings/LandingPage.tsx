import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import * as Accordion from '@radix-ui/react-accordion';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  MessageCircleQuestion,
  MessageSquare,
  ShieldCheck,
  Video,
  Check,
  X,
} from 'lucide-react';
import heroBg from '@/assets/7e73778ff2b7d283667d8af7e0d5912a02ee4fb2.webp';
import heroBgMobile from '@/assets/10c8f7353ea862478caf79a37795f22d1eaa6127.webp';
import logoImage from '@/assets/6748625df0920d908e397e95d9b2dd954daeb897.webp';
import caroFoto from '@/assets/60de1ab3dd863e350d2c56b64d6db05cf9351f5e.webp';
import { CARO, type LandingContent } from './content';

const EASE = [0.16, 1, 0.3, 1] as const;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

function waLink(c: LandingContent) {
  return `https://wa.me/${CARO.whatsapp}?text=${encodeURIComponent(c.waMessage)}`;
}

/** Marca la conversión si hay Meta Pixel o Google tag instalados (si no, no hace nada). */
function trackContact(c: LandingContent, place: string) {
  try {
    window.fbq?.('track', 'Contact', { content_name: c.slug, content_category: place });
    window.gtag?.('event', 'contact_whatsapp', { landing: c.slug, placement: place });
  } catch {
    /* sin medición */
  }
}

/* ---------- Botón principal (mismo estilo que el Hero del sitio) ---------- */
function CTAButton({
  c,
  place,
  label = 'Consultar por WhatsApp',
  className = '',
}: {
  c: LandingContent;
  place: string;
  label?: string;
  className?: string;
}) {
  return (
    <motion.a
      href={waLink(c)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackContact(c, place)}
      className={`relative group overflow-hidden bg-[#d8ac6d] text-black w-full sm:w-auto px-5 sm:px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-[0_0_20px_rgba(216,172,109,0.3)] hover:shadow-[0_0_40px_rgba(216,172,109,0.5)] inline-flex items-center justify-center gap-3 ${className}`}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
      {/* Mobile layout (igual al Hero del sitio) */}
      <span className="sm:hidden relative z-10 flex items-center justify-between w-full px-1">
        <span className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5 flex-shrink-0" />
          <span className="text-[15px] whitespace-nowrap">{label}</span>
        </span>
        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black/15">
          <ArrowRight className="w-4 h-4" />
        </span>
      </span>
      {/* Desktop layout */}
      <MessageCircle className="hidden sm:block w-5 h-5 relative z-10 flex-shrink-0" />
      <span className="hidden sm:inline relative z-10">{label}</span>
      <ArrowRight className="hidden sm:block w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
    </motion.a>
  );
}

/* ---------- Encabezado mínimo: logo + WhatsApp, sin menú ---------- */
function Header({ c }: { c: LandingContent }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6"
      initial={{ y: -100 }}
      animate={{ y: 0, paddingTop: scrolled ? '12px' : '0px' }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <nav
        className={`transition-all duration-300 ${scrolled ? 'bg-white shadow-xl rounded-2xl' : 'bg-transparent'}`}
      >
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between transition-all duration-300 ${
            scrolled ? 'py-3' : 'py-4'
          }`}
        >
          <img
            src={logoImage}
            alt="Paraná Legal — Estudio Jurídico Integral en Paraná, Entre Ríos"
            className={`w-auto transition-all duration-300 ${
              scrolled ? 'brightness-0 h-[44px] sm:h-[56px]' : 'brightness-0 invert h-[52px] sm:h-[72px]'
            }`}
          />
          <a
            href={waLink(c)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackContact(c, 'header')}
            className="hidden sm:inline-flex items-center gap-2 bg-[#d8ac6d] hover:bg-[#c99b5c] text-white px-6 py-2 rounded-lg transition-colors duration-300 text-sm font-semibold"
          >
            <MessageCircle className="w-4 h-4" />
            Escribinos
          </a>
        </div>
      </nav>
    </motion.div>
  );
}

/* ---------- Tarjeta de la abogada (con matrícula, norma del Colegio) ---------- */
function CaroMini({ dark = true }: { dark?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <img
        src={caroFoto}
        alt={CARO.name}
        className="w-12 h-12 rounded-xl object-cover object-top ring-2 ring-[#d8ac6d]/60 flex-shrink-0"
      />
      <div className="min-w-0">
        <p className={`font-semibold text-sm leading-tight ${dark ? 'text-white' : 'text-black'}`}>
          {CARO.name}
        </p>
        <p className={`text-xs leading-tight mt-0.5 ${dark ? 'text-gray-400' : 'text-[#524F4C]'}`}>
          Mat. 7269, T° I, F° 197 · Derecho de Familia
        </p>
      </div>
    </div>
  );
}

/* ---------- Hero ---------- */
function Hero({ c }: { c: LandingContent }) {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden bg-[#000000]">
      <motion.div
        className="absolute inset-0 bg-cover bg-center grayscale hidden sm:block"
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1.05, opacity: 0.4 }}
        transition={{
          scale: { duration: 20, ease: 'linear', repeat: Infinity, repeatType: 'reverse' },
          opacity: { duration: 2, ease: 'easeOut' },
        }}
        style={{ backgroundImage: `url('${heroBg}')` }}
      />
      <motion.div
        className="absolute inset-0 bg-cover bg-center grayscale sm:hidden"
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1.05, opacity: 0.4 }}
        transition={{
          scale: { duration: 20, ease: 'linear', repeat: Infinity, repeatType: 'reverse' },
          opacity: { duration: 2, ease: 'easeOut' },
        }}
        style={{ backgroundImage: `url('${heroBgMobile}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#000000] via-[#000000]/80 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#000000] to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 pt-28 pb-16 sm:py-20 w-full sm:mt-16 grid lg:grid-cols-[1fr_380px] gap-12 items-center">
        <div className="max-w-3xl">
          <motion.span
            className="text-[#d8ac6d] font-bold tracking-widest uppercase text-xs sm:text-sm block mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          >
            {c.hero.eyebrow}
          </motion.span>

          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-[1.1] tracking-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          >
            {c.hero.lead}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d8ac6d] to-[#f3dca8]">
              {c.hero.highlight}
            </span>
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed font-light max-w-2xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
          >
            {c.hero.subtitle}
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-2 sm:gap-3 mb-8 sm:mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease: EASE }}
          >
            {c.hero.pills.map((p, i) => {
              const Icon = [Video, MessageSquare, MapPin][i % 3];
              return (
                <span
                  key={p}
                  className="inline-flex items-center gap-1.5 sm:gap-2 text-white/80 text-xs sm:text-sm font-medium bg-[#ffffff]/5 border border-[#ffffff]/10 px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-full sm:rounded-xl"
                >
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#d8ac6d] flex-shrink-0" />
                  {p}
                </span>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
          >
            <CTAButton c={c} place="hero" />
            <p className="text-gray-500 text-xs sm:text-sm mt-3 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#d8ac6d]" />
              Lunes a viernes de 9 a 17 · Respuesta por WhatsApp
            </p>
          </motion.div>

          {/* Abogada — mobile y tablet */}
          <motion.div
            className="lg:hidden mt-8 pt-6 border-t border-white/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <CaroMini />
          </motion.div>
        </div>

        {/* Abogada — desktop */}
        <motion.div
          className="hidden lg:block relative"
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: EASE }}
        >
          <div className="absolute -inset-6 bg-[#d8ac6d]/15 rounded-full blur-[80px] pointer-events-none" />
          <div className="relative bg-white rounded-3xl overflow-hidden shadow-[0_20px_50px_rgb(216,172,109,0.15)]">
            <div className="h-80 overflow-hidden">
              <img
                src={caroFoto}
                alt={`${CARO.name}, abogada de familia en Paraná`}
                className="w-full h-full object-cover object-center grayscale-[30%]"
              />
            </div>
            <div className="p-6">
              <p className="text-[#d8ac6d] font-semibold text-xs uppercase tracking-wide mb-2">Te asesora</p>
              <p className="text-xl font-bold text-black leading-tight mb-1">{CARO.name}</p>
              <p className="text-[#524F4C] text-sm">Mat. 7269, T° I, F° 197</p>
              <div className="w-12 h-1 bg-gradient-to-r from-[#d8ac6d] to-transparent mt-4" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Lo que tenés que saber ---------- */
function Info({ c }: { c: LandingContent }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <section className="py-16 sm:py-24 bg-[#f9f9f9] relative" ref={ref}>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-12 sm:mb-16 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span className="text-[#d8ac6d] font-bold tracking-widest uppercase text-sm block mb-3">{c.info.eyebrow}</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black tracking-tight mb-5">{c.info.title}</h2>
          <p className="text-[#524F4C] text-base sm:text-lg leading-relaxed">{c.info.intro}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5 lg:gap-8">
          {c.info.items.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className="group bg-white rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50 hover:shadow-[0_20px_50px_rgb(216,172,109,0.12)] transition-shadow duration-500 relative"
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.15 + i * 0.1, ease: EASE }}
              >
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#d8ac6d]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#d8ac6d] transition-colors duration-500">
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#d8ac6d] group-hover:text-white transition-colors duration-500" />
                  </div>
                  <div>
                    <span className="text-[#d8ac6d] font-bold text-xs tracking-widest">0{i + 1}</span>
                    <h3 className="text-lg sm:text-xl font-bold text-black mb-2 leading-snug">{item.title}</h3>
                    <p className="text-[#524F4C] leading-relaxed text-sm sm:text-base">{item.text}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Sección oscura: pasos o comparación ---------- */
function DarkSection({ c }: { c: LandingContent }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const d = c.dark;
  return (
    <section className="py-16 sm:py-24 bg-[#000000] relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-[400px] bg-[#d8ac6d]/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-5 sm:px-6 relative z-10">
        <motion.div
          className="text-center mb-10 sm:mb-14 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span className="text-[#d8ac6d] font-bold tracking-widest uppercase text-sm block mb-3">{d.eyebrow}</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-5">{d.title}</h2>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">{d.intro}</p>
        </motion.div>

        {d.steps && (
          <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
            {d.steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  className="bg-[#0a0a0a]/95 border border-[#ffffff]/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 hover:border-[#d8ac6d]/40 transition-colors duration-500"
                  initial={{ opacity: 0, y: 50 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.2 + i * 0.12, ease: EASE }}
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 bg-[#000000] text-[#d8ac6d] rounded-xl flex items-center justify-center border border-[#d8ac6d]/20">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[#d8ac6d]/40 font-bold text-3xl">0{i + 1}</span>
                  </div>
                  <h3 className="text-white font-bold text-lg sm:text-xl mb-2">{s.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-sm sm:text-base">{s.text}</p>
                </motion.div>
              );
            })}
          </div>
        )}

        {d.compare && (
          <motion.div
            className="bg-[#0a0a0a]/95 border border-[#ffffff]/10 rounded-2xl sm:rounded-3xl overflow-hidden"
            initial={{ opacity: 0, y: 50, scale: 0.97 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          >
            {/* Encabezados — desktop */}
            <div className="hidden md:grid grid-cols-[180px_1fr_1fr] border-b border-white/10">
              <div />
              <div className="px-6 py-5 text-gray-400 font-semibold text-sm uppercase tracking-wide">{d.compare.left}</div>
              <div className="px-6 py-5 text-[#d8ac6d] font-semibold text-sm uppercase tracking-wide bg-[#d8ac6d]/5">
                {d.compare.right}
              </div>
            </div>
            {d.compare.rows.map((r, i) => (
              <div
                key={r.label}
                className={`grid md:grid-cols-[180px_1fr_1fr] ${i > 0 ? 'border-t border-white/10' : ''}`}
              >
                <div className="px-5 sm:px-6 pt-5 md:py-6 text-white font-bold">{r.label}</div>
                <div className="px-5 sm:px-6 pt-3 md:py-6 flex gap-3 text-gray-400 text-sm sm:text-base leading-relaxed">
                  <X className="w-4 h-4 mt-1 text-gray-600 flex-shrink-0" />
                  <span>
                    <span className="md:hidden text-gray-500 text-xs uppercase tracking-wide block mb-0.5">{d.compare!.left}</span>
                    {r.left}
                  </span>
                </div>
                <div className="px-5 sm:px-6 pt-3 pb-5 md:py-6 flex gap-3 text-white text-sm sm:text-base leading-relaxed md:bg-[#d8ac6d]/5">
                  <Check className="w-4 h-4 mt-1 text-[#d8ac6d] flex-shrink-0" />
                  <span>
                    <span className="md:hidden text-[#d8ac6d] text-xs uppercase tracking-wide block mb-0.5">{d.compare!.right}</span>
                    {r.right}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {d.compare && (
          <motion.p
            className="text-gray-400 text-sm sm:text-base leading-relaxed mt-6 flex gap-3 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
          >
            <ShieldCheck className="w-5 h-5 text-[#d8ac6d] flex-shrink-0 mt-0.5" />
            {d.compare.note}
          </motion.p>
        )}

        <motion.div
          className="text-center mt-10 sm:mt-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6, ease: EASE }}
        >
          <CTAButton c={c} place="middle" />
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Quién te asesora ---------- */
function Lawyer({ c }: { c: LandingContent }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const facts = [
    { icon: MapPin, text: 'Santa Fe 53, Paraná' },
    { icon: Video, text: 'Consultas por videollamada' },
    { icon: Clock, text: 'Lunes a viernes de 9 a 17' },
  ];
  return (
    <section className="py-16 sm:py-24 bg-white relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-b from-[#f9f9f9] to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          className="grid md:grid-cols-[320px_1fr] gap-8 md:gap-12 items-center bg-white rounded-3xl md:p-4 md:pr-10 md:shadow-[0_8px_30px_rgb(0,0,0,0.04)] md:border md:border-gray-100/50"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <div className="rounded-3xl overflow-hidden h-80 sm:h-96 md:h-[400px] shadow-[0_8px_30px_rgb(0,0,0,0.06)] md:shadow-none">
            <img
              src={caroFoto}
              alt={`${CARO.name} — Derecho de Familia, Paraná Legal`}
              loading="lazy"
              className="w-full h-full object-cover object-center grayscale-[30%] hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div className="md:py-6">
            <span className="text-[#d8ac6d] font-bold tracking-widest uppercase text-sm block mb-3">Quién te asesora</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black tracking-tight mb-2">{CARO.name}</h2>
            <p className="text-[#d8ac6d] font-semibold text-sm uppercase tracking-wide mb-1">{CARO.role}</p>
            <p className="text-[#524F4C] text-sm mb-4">Matrícula 7269, Tomo I, Folio 197 · Colegio de la Abogacía de Entre Ríos</p>
            <div className="w-12 h-1 bg-gradient-to-r from-[#d8ac6d] to-transparent mb-5" />
            <p className="text-[#524F4C] leading-relaxed text-base sm:text-lg mb-6">{c.caroText}</p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mb-8">
              {facts.map(({ icon: Icon, text }) => (
                <span key={text} className="inline-flex items-center gap-2 text-sm text-black font-medium bg-[#f5f5f5] px-4 py-2.5 rounded-xl">
                  <Icon className="w-4 h-4 text-[#d8ac6d] flex-shrink-0" />
                  {text}
                </span>
              ))}
            </div>
            <CTAButton c={c} place="lawyer" label={`Escribirle a Carolina`} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Preguntas frecuentes (mismo acordeón del sitio) ---------- */
function Faq({ c }: { c: LandingContent }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  return (
    <section className="py-16 sm:py-24 bg-[#f9f9f9] relative overflow-hidden" ref={ref}>
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="inline-flex justify-center items-center w-16 h-16 rounded-2xl bg-[#d8ac6d]/10 mb-6 text-[#d8ac6d]">
            <MessageCircleQuestion className="w-8 h-8" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-4 tracking-tight">Preguntas Frecuentes</h2>
        </motion.div>

        <Accordion.Root type="single" collapsible className="space-y-4">
          {c.faqs.map((f, i) => (
            <motion.div
              key={f.q}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
            >
              <Accordion.Item
                value={`item-${i}`}
                className="bg-white border border-gray-100 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] overflow-hidden data-[state=open]:border-[#d8ac6d]/30 transition-all duration-300"
              >
                <Accordion.Trigger className="w-full px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-4 hover:bg-[#fcfcfc] transition-colors group">
                  <span className="text-left font-bold text-black text-base sm:text-lg group-data-[state=open]:text-[#d8ac6d] transition-colors">
                    {f.q}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-[#f5f5f5] flex items-center justify-center flex-shrink-0 group-data-[state=open]:bg-[#d8ac6d]/10 transition-colors">
                    <ChevronDown className="w-5 h-5 text-[#524F4C] group-data-[state=open]:text-[#d8ac6d] transition-transform duration-500 group-data-[state=open]:rotate-180" />
                  </div>
                </Accordion.Trigger>
                <Accordion.Content className="overflow-hidden data-[state=open]:animate-[slideDown_300ms_ease-out] data-[state=closed]:animate-[slideUp_300ms_ease-out]">
                  <div className="px-6 sm:px-8 pb-6 pt-2 text-[#524F4C] leading-relaxed text-base sm:text-lg">{f.a}</div>
                </Accordion.Content>
              </Accordion.Item>
            </motion.div>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}

/* ---------- Cierre ---------- */
function FinalCTA({ c }: { c: LandingContent }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <section className="py-16 sm:py-24 bg-[#000000] relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-[400px] bg-[#d8ac6d]/20 rounded-full blur-[100px] pointer-events-none" />
      <motion.div
        className="max-w-3xl mx-auto px-6 relative z-10 text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-5 leading-[1.15]">
          {c.final.title}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d8ac6d] to-[#f3dca8]">{c.final.highlight}</span>
        </h2>
        <p className="text-gray-400 text-lg mb-10 leading-relaxed">{c.final.text}</p>
        <CTAButton c={c} place="final" />
        <div className="mt-10 flex justify-center">
          <CaroMini />
        </div>
      </motion.div>
    </section>
  );
}

/* ---------- Pie mínimo ---------- */
function Footer() {
  return (
    <footer className="bg-[#000000] border-t border-white/10 pt-10 pb-28 sm:pb-10">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <img src={logoImage} alt="Paraná Legal" className="h-12 w-auto mx-auto brightness-0 invert opacity-80 mb-5" />
        <p className="text-gray-400 text-sm mb-1">{CARO.matricula}</p>
        <p className="text-gray-500 text-xs mb-1">Paraná Legal · Estudio Jurídico · Santa Fe 53, Paraná, Entre Ríos · Lunes a viernes de 9 a 17</p>
        <p className="text-gray-600 text-xs mb-5 max-w-xl mx-auto">
          La información de esta página es general y no reemplaza el asesoramiento sobre tu caso.
        </p>
        <a href="/" className="text-[#d8ac6d] hover:text-[#f3dca8] text-xs font-semibold transition-colors">
          paranalegal.com
        </a>
      </div>
    </footer>
  );
}

/* ---------- Botón fijo en celular ---------- */
function StickyMobileCTA({ c }: { c: LandingContent }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="sm:hidden fixed bottom-0 left-0 right-0 z-50 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] bg-gradient-to-t from-black/90 to-black/0"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <a
            href={waLink(c)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackContact(c, 'sticky')}
            className="flex items-center justify-between w-full bg-[#d8ac6d] text-black font-bold px-5 py-3.5 rounded-xl shadow-[0_0_30px_rgba(216,172,109,0.4)]"
          >
            <span className="flex items-center gap-2 uppercase tracking-wide text-sm">
              <MessageCircle className="w-5 h-5" />
              Consultar por WhatsApp
            </span>
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black/15">
              <ArrowRight className="w-4 h-4" />
            </span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function LandingPage({ content }: { content: LandingContent }) {
  return (
    <div className="min-h-screen bg-white">
      <Header c={content} />
      <main>
        <Hero c={content} />
        <Info c={content} />
        <DarkSection c={content} />
        <Lawyer c={content} />
        <Faq c={content} />
        <FinalCTA c={content} />
      </main>
      <Footer />
      <StickyMobileCTA c={content} />
    </div>
  );
}

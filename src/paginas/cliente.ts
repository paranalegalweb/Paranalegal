/** Lo único interactivo de las páginas estáticas. Si no carga, el texto y los botones funcionan igual. */
const encabezado = document.querySelector('[data-encabezado]');
const botonFijo = document.querySelector('[data-boton-fijo]');

function alDesplazar() {
  encabezado?.toggleAttribute('data-fijo', window.scrollY > 50);
  botonFijo?.toggleAttribute('data-visible', window.scrollY > 600);
}
alDesplazar();
window.addEventListener('scroll', alDesplazar, { passive: true });

// Misma medición que las landings: evento Contact del Meta Pixel.
document.addEventListener('click', (e) => {
  const boton = (e.target as Element).closest<HTMLElement>('[data-contacto]');
  if (!boton) return;
  const w = window as unknown as { fbq?: (...a: unknown[]) => void; gtag?: (...a: unknown[]) => void };
  const pagina = location.pathname;
  w.fbq?.('track', 'Contact', { content_name: pagina, content_category: boton.dataset.contacto });
  w.gtag?.('event', 'contact_whatsapp', { landing: pagina, placement: boton.dataset.contacto });
});

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const curva = { duration: 800, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' };
  const subir = [{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }];
  document.querySelectorAll('[data-entrada]').forEach((el) => el.animate(subir, curva));
  const vistos = new IntersectionObserver((entradas) => {
    for (const x of entradas) {
      if (!x.isIntersecting) continue;
      vistos.unobserve(x.target);
      x.target.animate(subir, curva);
    }
  });
  document.querySelectorAll('[data-aparece]').forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) vistos.observe(el);
  });
}

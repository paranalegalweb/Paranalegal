import type { Pagina } from '../tipos';

const FECHA = '2026-12-25';

const CCYC = 'https://www.argentina.gob.ar/normativa/nacional/ley-26994-235975/actualizacion';
const LEY_FAMILIA = { texto: 'Ley 10.668 Procesal de Familia de Entre Ríos', url: 'https://leyes-ar.com/ley_procesal_de_familia_entre_rios.htm' };
const DIVORCIO = { texto: 'Argentina.gob.ar: divorcio', url: 'https://www.argentina.gob.ar/justiciacerca/divorcio' };

export const harrington: Pagina[] = [
  {
    ruta: '/derecho-de-familia/',
    tipo: 'especialidad',
    abogado: 'harrington',
    title: 'Abogada de familia en Paraná, Entre Ríos | Paraná Legal',
    description:
      'Divorcio, cuota alimentaria, cuidado de los hijos, compensación económica y uniones convivenciales en Paraná y Entre Ríos, con la abogada Carolina Harrington.',
    nombre: 'Derecho de Familia',
    eyebrow: 'Derecho de Familia',
    h1: 'Abogada de familia en ',
    h1Dorado: 'Paraná, Entre Ríos',
    bajada: 'Divorcio, cuota alimentaria, cuidado de los hijos y bienes. Te explicamos en palabras simples qué corresponde y cómo se hace.',
    resumen:
      'Para divorciarte en Argentina alcanza con que uno de los dos lo pida: no hace falta explicar motivos ni que el otro esté de acuerdo. La cuota alimentaria se puede pedir de forma **provisoria y urgente**, sin esperar el final del juicio. En Entre Ríos, la mayoría de los temas de familia pasan antes por una **mediación obligatoria**, salvo los urgentes. En Paraná Legal, estos casos los lleva la abogada María Carolina Harrington.',
    bloques: [
      {
        titulo: '¿En qué temas de familia trabajamos?',
        lista: [
          '**Divorcio,** de común acuerdo o pedido por uno solo.',
          '**Cuota alimentaria:** fijarla, aumentarla o reclamar lo que no se pagó. Ver [qué hacer si no pagan](/blog/no-paga-la-cuota-alimentaria/).',
          '**Cuidado personal y régimen de comunicación:** con quién viven los hijos y cómo se organizan los días.',
          '**Compensación económica:** cuando la separación deja a uno en una situación mucho peor. Ver [requisitos y plazo](/blog/compensacion-economica-divorcio/).',
          '**[Uniones convivenciales](/uniones-convivenciales/)** y pactos de convivencia.',
          '**[Autorizaciones para viajar al exterior](/viaje-con-hijos/)** con hijos menores.',
          '**Filiación y adopción,** y protección ante situaciones de violencia familiar.',
          '**Sucesiones** y división de bienes.',
        ],
      },
      {
        titulo: '¿Cómo es un divorcio en Entre Ríos?',
        pasos: [
          { titulo: 'Consulta', texto: 'Vemos si hay hijos, bienes, vivienda y si hay acuerdo o no. Con eso se define el camino.' },
          { titulo: 'Propuesta o convenio', texto: 'Es obligatorio presentar una propuesta sobre la casa, los bienes, los hijos y los alimentos. Si hay acuerdo, se firma un convenio.' },
          { titulo: 'Presentación', texto: 'Se pide el divorcio en el juzgado de familia, con abogado. No hay que esperar un tiempo mínimo desde el casamiento.' },
          { titulo: 'Respuesta del otro', texto: 'Si lo pidió uno solo, el otro puede hacer su propia propuesta, pero no puede frenar el divorcio.' },
          { titulo: 'Sentencia', texto: 'El juez dicta el divorcio aunque no estén de acuerdo en todo lo demás.' },
          { titulo: 'Lo que quede pendiente', texto: 'Bienes, vivienda o compensación se pueden seguir discutiendo después de la sentencia.' },
        ],
      },
      {
        titulo: '¿Hasta qué edad se paga la cuota alimentaria?',
        tabla: {
          columnas: ['Edad del hijo', 'Qué corresponde'],
          filas: [
            ['Hasta los 18', 'La cuota corresponde siempre'],
            ['De 18 a 21', 'Sigue, salvo que se pruebe que se mantiene solo'],
            ['De 21 a 25', 'Puede seguir si estudia o se capacita y eso le impide mantenerse'],
          ],
        },
        cierre: 'La cuota contempla comida, vivienda, salud, educación, ropa y esparcimiento. También cuenta el tiempo de cuidado de quien convive con los hijos.',
      },
      {
        titulo: '¿Qué documentación conviene llevar a la consulta?',
        lista: [
          'DNI y partidas de nacimiento de los hijos.',
          'Acta de matrimonio, si están casados.',
          'Comprobantes de gastos de los hijos: escuela, salud, alquiler, actividades.',
          'Lo que sepas de los ingresos del otro: recibos, trabajo, bienes.',
          'Escrituras, títulos de vehículos y deudas en común.',
        ],
        cierre: 'Si no tenés todo, podés consultar igual. Atendemos en Santa Fe 53, Paraná, y por videollamada para Crespo, Diamante, Victoria, Nogoyá, La Paz y el resto de la provincia.',
      },
    ],
    faqs: [
      { q: '¿Me puedo divorciar si el otro no quiere?', a: 'Sí. Alcanza con que lo pida uno de los dos. El otro no puede impedirlo; solo puede discutir los efectos, como los bienes o la vivienda.' },
      { q: '¿Cuánto se paga de cuota alimentaria?', a: 'No hay un porcentaje fijo en la ley. Se define según las necesidades de los hijos y los ingresos y posibilidades de cada progenitor.' },
      { q: '¿La mediación es obligatoria?', a: 'En Entre Ríos, sí, antes de iniciar la mayoría de los procesos de familia. Quedan afuera los pedidos urgentes, como los alimentos provisorios o las medidas de protección.' },
      { q: '¿Qué pasa con los bienes si no estamos casados?', a: 'Sin un pacto, cada bien queda para quien lo tiene a su nombre. Lo explicamos en la página de uniones convivenciales.' },
    ],
    fuentes: [DIVORCIO, { texto: 'Código Civil y Comercial: divorcio (437 a 442) y alimentos (658 a 670)', url: CCYC }, LEY_FAMILIA],
    relacionadas: ['/blog/no-paga-la-cuota-alimentaria/', '/blog/compensacion-economica-divorcio/', '/abogados/carolina-harrington/'],
    publicado: FECHA,
    actualizado: FECHA,
    waMensaje: 'Hola, quiero hacer una consulta de familia.',
  },
  {
    ruta: '/abogados/carolina-harrington/',
    tipo: 'perfil',
    abogado: 'harrington',
    title: 'Carolina Harrington, abogada de familia | Paraná Legal',
    description:
      'María Carolina Harrington es abogada de familia y socia de Paraná Legal, en Paraná, Entre Ríos. Divorcios, alimentos, compensación económica y sucesiones. Mat. 7269.',
    nombre: 'Carolina Harrington',
    eyebrow: 'Socia · Paraná Legal',
    h1: 'Abogada ',
    h1Dorado: 'María Carolina Harrington',
    bajada: 'Derecho de Familia y Sucesiones en Paraná y toda Entre Ríos.',
    resumen:
      'María Carolina Harrington es abogada y socia de Paraná Legal, el estudio jurídico de Santa Fe 53, Paraná, Entre Ríos. Se dedica al **Derecho de Familia**: divorcios, cuota alimentaria, cuidado de los hijos, compensación económica, uniones convivenciales y sucesiones. Está matriculada en el Colegio de la Abogacía de Entre Ríos: Mat. 7269, T° I, F° 197.',
    bloques: [
      {
        titulo: '¿En qué casos te puede ayudar?',
        lista: [
          '[Divorcios y acuerdos de familia](/derecho-de-familia/)',
          '[Cuota alimentaria](/blog/no-paga-la-cuota-alimentaria/): fijarla, actualizarla o reclamarla',
          '[Compensación económica](/blog/compensacion-economica-divorcio/) después de un divorcio o una convivencia',
          '[Uniones convivenciales](/uniones-convivenciales/) y pactos de convivencia',
          '[Autorizaciones de viaje](/viaje-con-hijos/) para hijos menores',
          'Sucesiones y división de bienes',
        ],
      },
      {
        titulo: '¿Cómo atiende?',
        parrafos: ['En el estudio, de lunes a viernes de 9 a 17, y por videollamada para quienes viven en otra ciudad de Entre Ríos. El primer contacto se puede hacer por WhatsApp.'],
      },
    ],
    relacionadas: ['/derecho-de-familia/', '/blog/no-paga-la-cuota-alimentaria/', '/blog/compensacion-economica-divorcio/'],
    publicado: FECHA,
    actualizado: FECHA,
    waMensaje: 'Hola Carolina, quiero hacer una consulta.',
  },
  {
    ruta: '/blog/no-paga-la-cuota-alimentaria/',
    tipo: 'nota',
    abogado: 'harrington',
    title: 'No me paga la cuota alimentaria: qué hacer en Entre Ríos',
    description:
      'Qué se puede hacer en Entre Ríos si el otro progenitor no paga la cuota alimentaria: alimentos provisorios, retención del sueldo, sanciones y registro de deudores.',
    nombre: 'No paga la cuota alimentaria: qué hacer',
    eyebrow: 'Cuota alimentaria',
    h1: 'No me paga la cuota alimentaria: ',
    h1Dorado: '¿qué puedo hacer?',
    bajada: 'Depende de si la cuota ya está fijada por un juez o un acuerdo. En los dos casos hay herramientas, y algunas son urgentes.',
    resumen:
      'Si la cuota ya está fijada por sentencia o por un acuerdo homologado, se puede **ejecutar la deuda** y pedir que se descuente del sueldo, además de sanciones e inscripción en el Registro de Deudores Alimentarios de Entre Ríos. Si todavía no está fijada, se pueden pedir **alimentos provisorios** directamente al juez, sin pasar antes por la mediación y sin esperar el final del juicio.',
    bloques: [
      {
        titulo: '¿Ya tenés la cuota fijada?',
        tabla: {
          columnas: ['Tu situación', 'Qué se puede pedir'],
          filas: [
            ['Hay sentencia o acuerdo homologado y no paga', 'Ejecución de lo adeudado, retención directa del sueldo, sanciones y registro de deudores'],
            ['Hay un arreglo de palabra o por mensajes', 'Fijar la cuota judicialmente o firmar un acuerdo y homologarlo'],
            ['Nunca se fijó nada', 'Alimentos provisorios urgentes y, después, la cuota definitiva'],
            ['Paga, pero muy poco', 'Aumento de la cuota, con comprobantes de los gastos actuales'],
          ],
        },
      },
      {
        titulo: '¿Qué puede ordenar el juez?',
        lista: [
          '**Retención del sueldo:** el empleador descuenta la cuota y la deposita. Si no cumple la orden, también responde por la deuda.',
          '**Embargos** sobre cuentas, vehículos u otros bienes.',
          '**Intereses** por cada cuota atrasada.',
          '**Otras medidas razonables** para asegurar el pago, según el caso.',
          '**Inscripción en el Registro de Deudores Alimentarios** de la provincia.',
        ],
        cierre:
          'Los juzgados de Paraná aplican estas medidas. En septiembre de 2026, un Juzgado de Familia de la ciudad [prohibió que un DJ se presentara en un bar](https://www.jusentrerios.gov.ar/2026/09/por-incumplir-con-la-cuota-alimentaria-prohibieron-a-un-dj-tocar-en-bar-de-parana/) mientras no pagara la cuota de sus hijos.',
      },
      {
        titulo: '¿Qué cambió en 2026 en Entre Ríos?',
        parrafos: [
          'En octubre de 2026, la Legislatura provincial aprobó una reforma de la ley del Registro de Deudores Alimentarios. Quienes están inscriptos no pueden entrar a espectáculos y eventos con entrada paga, ni a casinos y salas de juego.',
        ],
      },
      {
        titulo: '¿Qué conviene tener listo?',
        pasos: [
          { titulo: 'La cuota', texto: 'Copia de la sentencia o del acuerdo, si existe.' },
          { titulo: 'La deuda', texto: 'Una lista mes por mes de lo que se pagó y lo que no, con los comprobantes o el resumen de la cuenta.' },
          { titulo: 'Los gastos', texto: 'Comprobantes de escuela, salud, alquiler, comida y actividades de los chicos.' },
          { titulo: 'Los ingresos del otro', texto: 'Dónde trabaja, si tiene un negocio, vehículos o bienes. Las redes sociales también pueden servir.' },
        ],
      },
      {
        titulo: '¿Puedo impedir que vea a los hijos si no paga?',
        parrafos: ['No conviene. La cuota y el contacto con los hijos son temas separados: que uno no pague no habilita a cortar las visitas, y que no haya visitas no habilita a dejar de pagar.'],
      },
    ],
    faqs: [
      { q: '¿Se puede pedir la cuota si el otro trabaja en negro?', a: 'Sí. El juez puede fijarla según su nivel de vida, sus gastos y otros indicios. Por eso ayuda juntar toda la información posible.' },
      { q: '¿Los abuelos tienen que pagar?', a: 'En algunos casos, sí. Es una obligación secundaria: aparece cuando se muestra que el progenitor no cumple o que es muy difícil cobrarle. Se puede pedir en el mismo proceso.' },
      { q: '¿Desde cuándo se debe la cuota?', a: 'Desde la demanda, o desde que se le reclamó de forma fehaciente si la demanda se presenta dentro de los seis meses de ese reclamo. Por eso no conviene dejar pasar el tiempo.' },
    ],
    fuentes: [
      { texto: 'Código Civil y Comercial: arts. 550 a 553 y 658 a 670', url: CCYC },
      LEY_FAMILIA,
      { texto: 'Análisis Digital: reforma del Registro de Deudores Alimentarios de Entre Ríos', url: 'https://www.analisisdigital.com.ar/provinciales/2026/10/14/entre-rios-dio-sancion-definitiva-la-ley-de-actualizacion-del-registro-de-deudores-alimentarios' },
      { texto: 'Examedia: qué establece la ley de deudores alimentarios', url: 'https://examedia.com.ar/portada/post/88057723' },
    ],
    relacionadas: ['/derecho-de-familia/', '/blog/compensacion-economica-divorcio/'],
    publicado: FECHA,
    actualizado: FECHA,
    waMensaje: 'Hola, quiero consultar por una cuota alimentaria que no se está pagando.',
  },
  {
    ruta: '/blog/compensacion-economica-divorcio/',
    tipo: 'nota',
    abogado: 'harrington',
    title: 'Compensación económica en el divorcio: requisitos y plazo',
    description:
      'Qué es la compensación económica, quién la puede pedir después de un divorcio o una convivencia y por qué el plazo de seis meses es tan importante.',
    nombre: 'Compensación económica: requisitos y plazo',
    eyebrow: 'Divorcio · Compensación económica',
    h1: 'Compensación económica en el divorcio: ',
    h1Dorado: 'quién la puede pedir y hasta cuándo',
    bajada: 'Si la separación te deja en una situación económica mucho peor, la ley prevé una compensación. Pero hay un plazo corto.',
    resumen:
      'La compensación económica es un pago que puede pedir quien queda en una situación económica **claramente peor por el divorcio**, comparado con el otro, por cómo se organizó la pareja. No es una cuota alimentaria ni depende de quién tuvo la culpa. Hay que pedirla dentro de los **seis meses** desde la sentencia de divorcio, o desde el fin de la convivencia si no estaban casados. Pasado ese plazo, se pierde.',
    bloques: [
      {
        titulo: '¿Qué hay que demostrar?',
        lista: [
          'Que hay un **desequilibrio económico** importante entre los dos.',
          'Que ese desequilibrio **empeora tu situación** respecto de la que tenías.',
          'Que la causa es **el matrimonio y su ruptura**, por ejemplo porque dejaste de trabajar o de estudiar para cuidar a los hijos mientras el otro crecía en su profesión.',
        ],
        cierre: 'Haberse dedicado a la casa no alcanza por sí solo: hay que mostrar cómo eso afectó tus posibilidades económicas.',
      },
      {
        titulo: '¿En qué se diferencia de la cuota alimentaria?',
        tabla: {
          columnas: ['', 'Compensación económica', 'Cuota alimentaria de los hijos'],
          filas: [
            ['Para quién es', 'Para el ex cónyuge o ex conviviente', 'Para los hijos'],
            ['Qué busca', 'Equilibrar lo que la ruptura desequilibró', 'Cubrir las necesidades de los hijos'],
            ['Cómo se paga', 'Un pago único, una renta por un tiempo, el uso de un bien u otra forma que acuerden', 'Todos los meses'],
            ['Plazo para pedirla', 'Seis meses', 'Mientras exista el derecho'],
          ],
        },
        cierre: 'Se pueden pedir las dos: una no reemplaza a la otra.',
      },
      {
        titulo: '¿Cómo se calcula?',
        parrafos: [
          'La ley no fija una fórmula. El juez mira el patrimonio de cada uno al empezar y al terminar el matrimonio, la dedicación a la familia y a los hijos, la edad, la salud, la capacitación, las posibilidades de conseguir trabajo y quién se queda con la vivienda.',
          'También se puede acordar en el convenio de divorcio, sin que la decida un juez.',
        ],
      },
      {
        titulo: '¿Desde cuándo corren los seis meses?',
        parrafos: [
          'En el divorcio, desde la sentencia. En la convivencia, desde que terminó la unión. Hay discusión entre los jueces sobre el día exacto en que empieza a contarse, así que lo más seguro es tomar la primera fecha y no esperar al final.',
        ],
      },
    ],
    faqs: [
      { q: '¿Puedo pedirla si no estábamos casados?', a: 'Sí, si había una unión convivencial con los requisitos de la ley, como dos años de convivencia. El plazo de seis meses corre desde que se separaron.' },
      { q: '¿La puede pedir un hombre?', a: 'Sí. Puede pedirla cualquiera de los dos que haya quedado en la situación de desequilibrio.' },
      { q: '¿Se puede pedir junto con el divorcio?', a: 'Sí. Se puede incluir en la propuesta que acompaña el pedido de divorcio, y es una forma de no quedar fuera de plazo.' },
    ],
    fuentes: [
      { texto: 'Código Civil y Comercial: arts. 441, 442, 524 y 525', url: CCYC },
      DIVORCIO,
      { texto: 'Universidad de Palermo: compensación económica, cuándo procede y en qué plazo caduca', url: 'https://www.palermo.edu/derecho/2026/septiembre/compensacion-economica-procedimiento.html' },
    ],
    relacionadas: ['/derecho-de-familia/', '/blog/no-paga-la-cuota-alimentaria/'],
    publicado: FECHA,
    actualizado: FECHA,
    waMensaje: 'Hola, quiero consultar por una compensación económica.',
  },
];

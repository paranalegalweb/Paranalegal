import type { Pagina } from '../tipos';

const FECHA = '2026-12-25';

const LEY_8369 = {
  texto: 'Ley 8.369 de Procedimientos Constitucionales de Entre Ríos',
  url: 'https://www.argentina.gob.ar/normativa/provincial/ley-8369-123456789-0abc-defg-963-8000evorpyel/actualizacion',
};
const LEY_24901 = { texto: 'Ley 24.901: prestaciones para personas con discapacidad', url: 'https://www.argentina.gob.ar/normativa/nacional/ley-24901-47677/actualizacion' };
const NOTA_UNO = {
  texto: 'UNO Entre Ríos: nueva ley de discapacidad, con la explicación de Joaquín Gareis (18/12/2026)',
  url: 'https://www.unoentrerios.com.ar/la-provincia/nueva-ley-discapacidad-que-cambios-desafios-y-expectativas-presenta-su-implementacion-n10298129.html',
};

export const gareis: Pagina[] = [
  {
    ruta: '/amparos/',
    tipo: 'especialidad',
    abogado: 'gareis',
    title: 'Abogado de amparos en Paraná, Entre Ríos | Paraná Legal',
    description:
      'Amparos de salud, discapacidad, medicamentos, prepagas y contra el Estado en Paraná y Entre Ríos. Cuándo corresponde, plazos y pasos, con el abogado Joaquín Gareis.',
    nombre: 'Amparos',
    eyebrow: 'Acción de amparo',
    h1: 'Abogado de amparos en ',
    h1Dorado: 'Paraná, Entre Ríos',
    bajada: 'Salud, discapacidad, medicamentos, prepagas y decisiones del Estado. Te explicamos si tu caso es para un amparo y qué hay que presentar.',
    resumen:
      'El amparo es una acción judicial rápida para frenar una decisión o una falta de respuesta que afecta un derecho de forma clara, como una cobertura de salud que no llega. En la justicia de Entre Ríos hay que presentarlo dentro de los **30 días corridos** desde que conociste el hecho, y todos los días y horas son hábiles para tramitarlo. En casos urgentes se puede pedir una medida para que se cumpla **mientras dura el juicio**. En Paraná Legal, los amparos los lleva el abogado Joaquín Gareis.',
    bloques: [
      {
        titulo: '¿Para qué casos sirve un amparo?',
        lista: [
          '**Medicamentos y tratamientos** que la cobertura rechaza, demora o cubre solo en parte.',
          '**Residencias y asistencia domiciliaria** para adultos mayores o personas con discapacidad.',
          '**Prestaciones por discapacidad:** terapias, transporte, acompañantes, apoyo escolar.',
          '**Aumentos de la medicina prepaga** o bajas de la afiliación. Ver [qué dijo la Corte](/blog/aumento-de-prepaga-fallo-corte/).',
          '**Pensiones, jubilaciones** y otros beneficios suspendidos.',
          '**Decisiones o demoras del Estado** que afectan un derecho.',
          '**Ambiente:** hechos que dañan o ponen en riesgo a la comunidad.',
        ],
      },
      {
        titulo: '¿Cómo es un amparo, paso a paso?',
        pasos: [
          { titulo: 'Pedido por escrito', texto: 'Antes de ir a la justicia, conviene reclamar por nota, mail o carta documento, y guardar la constancia.' },
          { titulo: 'Documentación', texto: 'En salud, la clave es la indicación del médico: qué necesitás, por qué y con qué urgencia.' },
          { titulo: 'Presentación', texto: 'Se presenta la demanda con toda la prueba. Según a quién se le reclama, va a la justicia provincial o a la federal.' },
          { titulo: 'Medida urgente', texto: 'Si esperar es un riesgo, se le pide al juez que ordene la cobertura mientras se resuelve el caso.' },
          { titulo: 'Informe del demandado', texto: 'En la justicia provincial tiene hasta 3 días para responder, o hasta 7 si es el Estado provincial.' },
          { titulo: 'Sentencia', texto: 'La ley provincial prevé que el juez resuelva en 3 días desde el informe o desde que termina la prueba.' },
        ],
      },
      {
        titulo: '¿Qué plazo hay para presentar un amparo?',
        tabla: {
          columnas: ['Dónde tramita', 'Plazo', 'Cuándo'],
          filas: [
            ['Justicia de Entre Ríos', '30 días corridos', 'Reclamos contra la provincia, municipios y otros casos provinciales (Ley 8.369)'],
            ['Justicia federal', '15 días hábiles', 'Reclamos contra el Estado nacional y otros casos federales (Ley 16.986)'],
          ],
        },
        cierre:
          'El plazo corre desde que conociste el hecho. Cuando la falta de cobertura sigue día a día, se puede discutir que el plazo se renueva, pero lo más seguro es no dejarlo pasar.',
      },
      {
        titulo: '¿Qué documentación hay que juntar?',
        lista: [
          'DNI y credencial de la cobertura de salud.',
          'Historia clínica e indicación médica detallada y actual.',
          'Certificado Único de Discapacidad, si lo tenés.',
          'El pedido que hiciste y la respuesta, o la constancia de que no contestaron.',
          'Presupuestos o facturas de lo que necesitás.',
        ],
        cierre: 'Atendemos en Santa Fe 53, Paraná, y por videollamada para toda Entre Ríos. Un familiar puede hacer la consulta si la persona afectada no puede.',
      },
    ],
    faqs: [
      { q: '¿Cuánto tarda un amparo?', a: 'Los plazos de la ley son de días, pero el tiempo real depende del juzgado, de la prueba y de si hay apelación. Por eso, en casos urgentes se pide una medida que rija desde el comienzo.' },
      { q: '¿Necesito un abogado para presentar un amparo?', a: 'Sí, conviene tenerlo desde el principio. El amparo tiene plazos muy cortos y casi toda la prueba se presenta con la demanda, así que hay poco margen para corregir.' },
      { q: '¿Quién paga los gastos del juicio?', a: 'La regla general es que los paga quien pierde, aunque el juez puede eximirlo en todo o en parte.' },
      { q: '¿Se puede apelar?', a: 'Sí, pero el plazo es de solo 24 horas en la justicia provincial.' },
    ],
    fuentes: [
      LEY_8369,
      { texto: 'Ley 16.986: acción de amparo en la justicia federal', url: 'https://www.argentina.gob.ar/normativa/nacional/ley-16986-46871/texto' },
      LEY_24901,
    ],
    relacionadas: ['/blog/amparo-de-salud-entre-rios/', '/blog/aumento-de-prepaga-fallo-corte/', '/abogados/joaquin-gareis/'],
    publicado: FECHA,
    actualizado: FECHA,
    waMensaje: 'Hola, quiero consultar por un amparo.',
  },
  {
    ruta: '/abogados/joaquin-gareis/',
    tipo: 'perfil',
    abogado: 'gareis',
    title: 'Joaquín Gareis, abogado de amparos en Paraná | Paraná Legal',
    description:
      'Joaquín Gareis es abogado y socio de Paraná Legal, en Paraná, Entre Ríos. Amparos de salud y discapacidad, Derecho Administrativo y Constitucional. Mat. 8692.',
    nombre: 'Joaquín Gareis',
    eyebrow: 'Socio · Paraná Legal',
    h1: 'Abogado ',
    h1Dorado: 'Joaquín Gareis',
    bajada: 'Amparos, Derecho Administrativo y Constitucional en Paraná y toda Entre Ríos.',
    resumen:
      'Joaquín Gareis es abogado y socio de Paraná Legal, el estudio jurídico de Santa Fe 53, Paraná, Entre Ríos. Trabaja en **amparos de salud y discapacidad**, Derecho Administrativo, Constitucional y Laboral, y asesora a empresas e instituciones. Está matriculado en el Colegio de la Abogacía de Entre Ríos: Mat. 8692, T° I, F° 236.',
    bloques: [
      {
        titulo: '¿En qué casos te puede ayudar?',
        lista: [
          '[Amparos](/amparos/) de salud, discapacidad y contra decisiones del Estado',
          '[Cobertura de medicamentos, residencias y asistencia domiciliaria](/blog/amparo-de-salud-entre-rios/)',
          '[Aumentos de la medicina prepaga](/blog/aumento-de-prepaga-fallo-corte/)',
          'Empleo público, recursos administrativos y contrataciones',
          'Asesoramiento laboral a empresas e instituciones',
        ],
      },
      {
        titulo: 'En los medios',
        parrafos: [
          'En diciembre de 2026 explicó los cambios de la nueva ley de discapacidad (Ley 27.829) en Radio Plaza, FM 94.7, y en [una nota de UNO Entre Ríos](https://www.unoentrerios.com.ar/la-provincia/nueva-ley-discapacidad-que-cambios-desafios-y-expectativas-presenta-su-implementacion-n10298129.html).',
        ],
      },
      {
        titulo: '¿Cómo atiende?',
        parrafos: ['En el estudio, de lunes a viernes de 9 a 17, y por videollamada para quienes viven en otra ciudad de Entre Ríos. El primer contacto se puede hacer por WhatsApp.'],
      },
    ],
    relacionadas: ['/amparos/', '/blog/amparo-de-salud-entre-rios/', '/blog/aumento-de-prepaga-fallo-corte/'],
    publicado: FECHA,
    actualizado: FECHA,
    waMensaje: 'Hola Joaquín, quiero hacer una consulta.',
  },
  {
    ruta: '/blog/amparo-de-salud-entre-rios/',
    tipo: 'nota',
    abogado: 'gareis',
    title: 'Amparo de salud en Entre Ríos: cuándo corresponde y cómo se hace',
    description:
      'Qué hacer si no cubren un medicamento, una residencia o la asistencia domiciliaria: qué pedir por escrito, qué dice la ley y cuándo presentar un amparo en Entre Ríos.',
    nombre: 'Amparo de salud en Entre Ríos',
    eyebrow: 'Amparo de salud',
    h1: 'Amparo de salud en Entre Ríos: ',
    h1Dorado: 'cuándo corresponde y cómo se hace',
    bajada: 'Un medicamento que no autorizan, una residencia que no cubren, un cuidador que no aprueban. Qué hacer antes y cuándo ir a la justicia.',
    resumen:
      'Si la cobertura de salud rechaza, demora o cubre a medias algo que tu médico indicó, primero **pedilo por escrito** y guardá la constancia. Si no responden o dicen que no, se puede presentar un **amparo de salud**, en Entre Ríos dentro de los 30 días corridos. Si esperar es un riesgo, se le puede pedir al juez que ordene la cobertura desde el inicio.',
    bloques: [
      {
        titulo: '¿Qué hacer antes de presentar un amparo?',
        pasos: [
          { titulo: 'Pedí la indicación completa', texto: 'Que el médico ponga el diagnóstico, qué necesitás, la dosis o la cantidad de horas, y por qué no hay otra opción.' },
          { titulo: 'Reclamá por escrito', texto: 'Por mesa de entradas, mail o carta documento. Un pedido por teléfono no deja prueba.' },
          { titulo: 'Guardá la respuesta', texto: 'El rechazo por escrito o la constancia de que pasó el tiempo y no contestaron.' },
          { titulo: 'Consultá pronto', texto: 'El plazo del amparo es corto y empieza cuando conociste la negativa.' },
        ],
      },
      {
        titulo: '¿Tienen que cubrir una residencia para adultos mayores?',
        parrafos: [
          'Depende del caso. Si la persona tiene certificado de discapacidad, la Ley 24.901 prevé residencias y hogares para quienes no pueden seguir viviendo con su familia, y obliga a cubrir en forma total las prestaciones básicas que necesite.',
          'Lo que se analiza es la indicación médica, el grado de dependencia y si la familia puede o no cuidarla en su casa. Un informe social ayuda mucho.',
        ],
      },
      {
        titulo: '¿Y un asistente o cuidador en casa?',
        parrafos: [
          'La misma ley prevé la asistencia domiciliaria para favorecer la vida autónoma y evitar o acortar una internación. La tiene que indicar un equipo interdisciplinario, que define cuántas horas y por cuánto tiempo.',
        ],
      },
      {
        titulo: '¿Qué pasa con los medicamentos crónicos o de alto costo?',
        parrafos: ['Los problemas más comunes son la autorización que no llega, la cobertura parcial y la entrega interrumpida. Si cortar el tratamiento es un riesgo, el informe médico tiene que decirlo con claridad: es lo que justifica pedir una medida urgente.'],
      },
      {
        titulo: '¿Qué cambió con la nueva ley de discapacidad?',
        parrafos: [
          'La Ley 27.829 empezó a regir en diciembre de 2026. Es de orden público y alcanza a las obras sociales. Entre otros puntos, permite cobrar la pensión y trabajar mientras los ingresos no superen dos salarios mínimos, y fija plazos para pagar lo que se les debe a los prestadores. La reglamentación todavía está pendiente.',
        ],
      },
    ],
    faqs: [
      { q: '¿Necesito el certificado de discapacidad para presentar un amparo?', a: 'No siempre. Para las prestaciones de la Ley 24.901 es importante tenerlo. Para otros casos, como un medicamento, alcanza con la indicación y la historia clínica.' },
      { q: '¿Puede presentarlo un hijo por su madre o su padre?', a: 'Sí. Si la persona afectada no puede hacerlo, la ley provincial permite que lo presente otro en su nombre.' },
      { q: '¿Me pueden dar de baja por reclamar?', a: 'Hacer valer un derecho no es un motivo válido para una baja. Si pasa, también se puede llevar a la justicia.' },
    ],
    fuentes: [LEY_8369, LEY_24901, NOTA_UNO],
    relacionadas: ['/amparos/', '/blog/aumento-de-prepaga-fallo-corte/'],
    publicado: FECHA,
    actualizado: FECHA,
    waMensaje: 'Hola, quiero consultar por un amparo de salud.',
  },
  {
    ruta: '/blog/aumento-de-prepaga-fallo-corte/',
    tipo: 'nota',
    abogado: 'gareis',
    title: 'Aumento de la prepaga: qué dijo la Corte y qué podés hacer',
    description:
      'En noviembre de 2026 la Corte Suprema declaró inconstitucional la liberación de los precios de las prepagas. Qué significa para tu cuota y qué podés reclamar.',
    nombre: 'Aumento de la prepaga: qué dijo la Corte',
    eyebrow: 'Medicina prepaga',
    h1: 'Aumento de la prepaga: ',
    h1Dorado: 'qué dijo la Corte y qué podés hacer',
    bajada: 'El fallo de noviembre de 2026 cambió las reglas sobre los aumentos. No baja las cuotas en forma automática, pero abre una puerta para reclamar.',
    resumen:
      'En noviembre de 2026, la Corte Suprema declaró **inconstitucionales** los artículos 267 y 269 del DNU 70/2023, que habían liberado los precios de las prepagas. Con eso, el Estado recupera la facultad de revisar y autorizar los aumentos. El fallo se aplica en forma directa **al caso que se juzgó**: si querés discutir tus aumentos, tenés que hacer tu propio reclamo.',
    bloques: [
      {
        titulo: '¿Qué resolvió la Corte?',
        parrafos: [
          'El caso lo inició una afiliada a la que le subieron la cuota 110% entre diciembre de 2023 y febrero de 2024. La Corte consideró que no estaba justificada la urgencia para cambiar por decreto la ley de medicina prepaga (Ley 26.682).',
          'También dejó sin efecto el tope que había fijado la Cámara, atado a la inflación. Es decir: los aumentos vuelven a necesitar control del Estado, pero no hay un porcentaje máximo automático.',
        ],
      },
      {
        titulo: '¿Qué cambia y qué no?',
        tabla: {
          columnas: ['Cambia', 'No cambia'],
          filas: [
            ['La Superintendencia de Servicios de Salud vuelve a poder revisar y autorizar aumentos', 'Tu cuota no baja sola'],
            ['Los jueces tienen un criterio de la Corte para los casos que siguen abiertos', 'No hay devolución automática de lo que ya pagaste'],
            ['Hay un argumento más fuerte para un reclamo nuevo', 'Cada caso se analiza con sus propias facturas y su contrato'],
          ],
        },
      },
      {
        titulo: '¿Qué puedo hacer con mis aumentos?',
        pasos: [
          { titulo: 'Juntá las facturas', texto: 'Desde fines de 2023 hasta hoy, con los comprobantes de pago y los avisos de aumento.' },
          { titulo: 'Reclamá por escrito', texto: 'A la prepaga y a la Superintendencia de Servicios de Salud, indicando qué aumentos cuestionás.' },
          { titulo: 'No dejes de pagar sin consultar', texto: 'La falta de pago puede terminar en la baja del plan.' },
          { titulo: 'Evaluá el amparo', texto: 'Con las facturas se calcula la diferencia y se define si conviene ir a la justicia.' },
        ],
      },
    ],
    faqs: [
      { q: '¿El fallo me sirve si vivo en Entre Ríos?', a: 'Sí. Es un criterio de la Corte Suprema que los jueces de todo el país tienen en cuenta, aunque hay que hacer el reclamo propio.' },
      { q: '¿Puedo recuperar lo que pagué de más?', a: 'Se puede reclamar, pero el fallo no lo ordena para todos. Depende de lo que resuelva el juez en cada caso.' },
      { q: '¿Y si tengo prepaga a través de mi obra social?', a: 'Hay que ver cómo está armado el plan y qué parte de la cuota pagás vos. Traé a la consulta el contrato y las últimas facturas.' },
    ],
    fuentes: [
      { texto: 'Infobae: el fallo de la Corte sobre las prepagas (19/11/2026)', url: 'https://www.infobae.com/judiciales/2026/11/19/por-un-fallo-de-la-corte-las-prepagas-ya-no-podran-aumentar-sus-cuotas-sin-la-autorizacion-del-gobierno/' },
      { texto: 'Ámbito: alcance del fallo y qué puede hacer el afiliado', url: 'https://www.ambito.com/politica/la-corte-suprema-frena-los-aumentos-las-prepagas-cuando-se-implementa-el-cambio-y-que-hacer-si-no-se-respeta-n6347534' },
    ],
    relacionadas: ['/amparos/', '/blog/amparo-de-salud-entre-rios/'],
    publicado: FECHA,
    actualizado: FECHA,
    waMensaje: 'Hola, quiero consultar por los aumentos de mi prepaga.',
  },
];

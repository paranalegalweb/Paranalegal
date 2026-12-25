import type { Pagina } from '../tipos';

const FECHA = '2026-12-25';

const LRT = { texto: 'Ley 24.557 de Riesgos del Trabajo', url: 'https://www.argentina.gob.ar/normativa/nacional/ley-24557-27971/actualizacion' };
const DEC717 = { texto: 'Decreto 717/96: denuncia, plazos y rechazo de la ART', url: 'https://www.argentina.gob.ar/normativa/nacional/norma-37813/actualizacion' };
const SRT_RECHAZO = {
  texto: 'Superintendencia de Riesgos del Trabajo: trámite por rechazo de la contingencia',
  url: 'https://www.argentina.gob.ar/evaluar-si-corresponde-el-rechazo-del-accidente-yo-enfermedad-profesional',
};
const SEGUROS = { texto: 'Ley 17.418 de Seguros', url: 'https://www.argentina.gob.ar/normativa/nacional/ley-17418-39520/actualizacion' };
const SEGURO_AUTO = { texto: 'Argentina.gob.ar: preguntas sobre el seguro automotor', url: 'https://www.argentina.gob.ar/tema/automotor/vehiculos/seguro-preguntas' };

export const fowler: Pagina[] = [
  {
    ruta: '/accidentes-de-trabajo-art/',
    tipo: 'especialidad',
    abogado: 'fowler',
    title: 'Abogada de ART y accidentes de trabajo en Paraná | Paraná Legal',
    description:
      'Accidentes de trabajo, enfermedades profesionales y rechazos de la ART en Paraná y Entre Ríos. Plazos, pasos y Comisión Médica, con la abogada Julieta Fowler.',
    nombre: 'Accidentes de trabajo y ART',
    eyebrow: 'Accidentes de trabajo · ART',
    h1: 'Abogada de ART y ',
    h1Dorado: 'accidentes de trabajo en Paraná',
    bajada:
      'Si te accidentaste trabajando, tenés una enfermedad por tu tarea o la ART rechazó tu caso, te explicamos qué corresponde y qué pasos seguir.',
    resumen:
      'Ante un accidente de trabajo, la ART tiene que darte atención médica desde la denuncia y tiene **10 días** para rechazar el caso, que puede extender otros 10 si te avisa. Si no responde a tiempo, se entiende que lo aceptó. Si lo rechaza, te da el alta antes de que estés bien o no estás de acuerdo con la incapacidad que fijó, podés ir a la **Comisión Médica** con un abogado. En Paraná Legal, esos casos los lleva la abogada Julieta Fowler.',
    bloques: [
      {
        titulo: '¿Qué cubre la ART?',
        parrafos: ['La Ley de Riesgos del Trabajo cubre a los trabajadores registrados en tres situaciones:'],
        lista: [
          '**Accidente de trabajo:** un hecho súbito y violento que ocurre por el trabajo o mientras trabajás.',
          '**Accidente in itinere:** el que ocurre en el camino entre tu casa y el trabajo, si no desviaste el recorrido por motivos ajenos al trabajo. Lo explicamos en [esta nota](/blog/accidente-yendo-al-trabajo/).',
          '**Enfermedad profesional:** la que aparece por la tarea que hacés, como lesiones por movimientos repetitivos, pérdida de audición por ruido o problemas de columna por esfuerzo.',
        ],
        cierre:
          'En los tres casos corresponden la atención médica, la rehabilitación, los traslados, el pago de los días sin trabajar y, si queda una secuela, una indemnización según el porcentaje de incapacidad.',
      },
      {
        titulo: 'Qué hacer después de un accidente de trabajo',
        pasos: [
          { titulo: 'Avisá y pedí atención', texto: 'Avisale a tu empleador. Si no hace la denuncia, la podés hacer vos en la línea gratuita que figura en la credencial de la ART.' },
          { titulo: 'Pedí el número de siniestro', texto: 'Es la constancia de que el caso entró. Si no te lo dan, conviene denunciar por telegrama laboral, que es gratuito.' },
          { titulo: 'Guardá todo', texto: 'Estudios, recetas, partes médicos, mensajes con tu empleador y datos de quienes vieron el accidente.' },
          { titulo: 'Controlá los plazos', texto: 'La ART tiene 10 días para rechazar, más otros 10 si te notifica la prórroga. El silencio vale como aceptación.' },
          { titulo: 'Revisá el alta', texto: 'Si te dan el alta y seguís con dolor o con una limitación, no es el final del camino: se puede discutir.' },
          { titulo: 'Consultá antes de firmar', texto: 'Un acuerdo por la incapacidad puede cerrar el caso. Conviene que un abogado lo revise antes.' },
        ],
      },
      {
        titulo: '¿Cuándo conviene consultar a un abogado?',
        tabla: {
          columnas: ['Lo que pasó', 'Qué se puede hacer'],
          filas: [
            ['La ART rechazó el accidente o la enfermedad', 'Trámite por rechazo ante la Comisión Médica'],
            ['Te dieron el alta y no estás recuperado', 'Pedir que se revise el alta y que siga el tratamiento'],
            ['No estás de acuerdo con el porcentaje de incapacidad', 'Discutirlo en la Comisión Médica y después ante la justicia'],
            ['Tu empleador no denunció o no tenés recibo de sueldo', 'Denunciar por tu cuenta y evaluar el reclamo contra el empleador'],
          ],
        },
        cierre:
          'En las provincias adheridas a la Ley 27.348, como Entre Ríos, para hacer el trámite ante la Comisión Médica **necesitás un abogado**. Según la Superintendencia de Riesgos del Trabajo, el trámite es gratuito y los honorarios de tu abogado en esa etapa los paga la ART.',
      },
      {
        titulo: '¿Dónde se hace el trámite en Entre Ríos?',
        parrafos: [
          'La Comisión Médica N° 8 funciona en Paraná. En la costa del Uruguay está la N° 34, en Concordia, con una delegación en Concepción del Uruguay. Podés elegir según tu domicilio, el lugar donde trabajás o el domicilio de tu empleador.',
          'Atendemos en nuestro estudio de Santa Fe 53, Paraná, y por videollamada a trabajadores de Crespo, Oro Verde, San Benito, Diamante, Nogoyá, Victoria, La Paz y el resto de la provincia.',
        ],
      },
    ],
    faqs: [
      { q: '¿Cuánto tiempo tengo para reclamarle a la ART?', a: 'En general, dos años. Si la ART rechazó tu denuncia, el trámite ante la Comisión Médica se inicia dentro de los dos años desde ese rechazo. Conviene no esperar, porque con el tiempo es más difícil probar lo que pasó.' },
      { q: '¿Me pueden despedir por reclamarle a la ART?', a: 'El reclamo es contra la aseguradora y es un derecho del trabajador. Si te despiden mientras el caso está en curso, son dos temas distintos y hay que revisar los dos.' },
      { q: '¿Qué pasa si trabajo en negro?', a: 'Igual tenés derechos. La diferencia es que el reclamo se dirige contra el empleador que no te registró. Para eso son importantes los testigos, los mensajes y todo lo que muestre que trabajabas ahí.' },
      { q: '¿Puedo consultar si vivo fuera de Paraná?', a: 'Sí. La primera consulta puede ser por WhatsApp o videollamada, para toda la provincia de Entre Ríos.' },
    ],
    fuentes: [LRT, DEC717, SRT_RECHAZO],
    relacionadas: ['/blog/art-rechazo-accidente-de-trabajo/', '/blog/accidente-yendo-al-trabajo/', '/accidentes-de-transito/'],
    publicado: FECHA,
    actualizado: FECHA,
    waMensaje: 'Hola, quiero consultar por un accidente de trabajo / ART.',
  },
  {
    ruta: '/accidentes-de-transito/',
    tipo: 'especialidad',
    abogado: 'fowler',
    title: 'Abogada de accidentes de tránsito en Paraná | Paraná Legal',
    description:
      'Choques, accidentes en moto, peatones y ciclistas en Paraná y Entre Ríos: qué hacer, qué se puede reclamar y en qué plazo. Con la abogada Julieta Fowler.',
    nombre: 'Accidentes de tránsito',
    eyebrow: 'Accidentes de tránsito · Daños',
    h1: 'Abogada de ',
    h1Dorado: 'accidentes de tránsito en Paraná',
    bajada: 'Autos, motos, bicicletas y peatones. Te explicamos qué podés reclamar, a quién y qué pruebas conviene juntar desde el primer día.',
    resumen:
      'Después de un accidente de tránsito podés reclamarle los daños al responsable y a su compañía de seguros: gastos médicos, lo que dejaste de ganar, la incapacidad que te quedó, el daño moral y el arreglo del vehículo. El plazo general es de **tres años** desde el hecho. En Entre Ríos, antes de la demanda hay una **mediación obligatoria**, y muchos casos se tratan ahí. En Paraná Legal, esos casos los lleva la abogada Julieta Fowler.',
    bloques: [
      {
        titulo: '¿Qué se puede reclamar?',
        lista: [
          '**Gastos médicos,** de farmacia, de traslado y de rehabilitación.',
          '**Lucro cesante:** lo que dejaste de ganar mientras no pudiste trabajar.',
          '**Incapacidad:** las secuelas físicas o psíquicas que te quedaron.',
          '**Daño moral:** el sufrimiento y los cambios en tu vida.',
          '**Daños del vehículo:** el arreglo y el tiempo que no lo pudiste usar.',
        ],
        cierre: 'Qué rubros corresponden y por qué monto depende de cada caso y de la prueba. Si hubo una persona fallecida, el reclamo lo hace su familia.',
      },
      {
        titulo: 'Qué hacer después de un accidente de tránsito',
        pasos: [
          { titulo: 'Llamá a emergencias', texto: 'Si hay heridos, primero la atención médica. La historia clínica de ese día es una de las pruebas principales.' },
          { titulo: 'Tomá los datos', texto: 'Patente, licencia, compañía de seguros y teléfono del otro conductor. Sacá fotos de la calle, los vehículos y las señales.' },
          { titulo: 'Buscá testigos y cámaras', texto: 'Pedí nombre y teléfono a quienes lo vieron. Las grabaciones de comercios y del municipio se borran en pocos días.' },
          { titulo: 'Avisale a tu seguro', texto: 'Tenés 72 horas para hacer la denuncia del siniestro en tu compañía.' },
          { titulo: 'Seguí el tratamiento', texto: 'Guardá estudios, recetas y comprobantes. Si dejás los controles, después cuesta más mostrar la secuela.' },
          { titulo: 'Consultá antes de firmar', texto: 'Un acuerdo con la aseguradora suele cerrar el reclamo. Conviene saber antes qué secuelas quedan.' },
        ],
      },
      {
        titulo: '¿A quién se le reclama?',
        parrafos: [
          'Al conductor, al dueño del vehículo y a su compañía de seguros. El dueño también responde aunque no estuviera manejando.',
          'El seguro obligatorio tiene que cubrir enseguida los gastos de sanatorio de los terceros, sin esperar a que se defina quién tuvo la culpa.',
        ],
      },
      {
        titulo: '¿Y si iba o volvía del trabajo?',
        parrafos: [
          'Entonces puede haber **dos reclamos**: uno a la ART, porque es un accidente in itinere, y otro al responsable del choque y su seguro. No son lo mismo ni cubren exactamente lo mismo. Lo explicamos en la nota [¿Tuviste un accidente yendo al trabajo?](/blog/accidente-yendo-al-trabajo/).',
        ],
      },
      {
        titulo: '¿Cómo sigue el reclamo en Entre Ríos?',
        tabla: {
          columnas: ['Etapa', 'Qué pasa'],
          filas: [
            ['Reclamo a la aseguradora', 'Se presenta la documentación y se negocia directamente con la compañía'],
            ['Mediación previa', 'Es obligatoria antes de la demanda civil. Las partes se reúnen con un mediador'],
            ['Demanda', 'Si no hay acuerdo, un juez civil define la responsabilidad y los montos, con pericias y testigos'],
          ],
        },
      },
    ],
    faqs: [
      { q: '¿Cuánto tiempo tengo para reclamar?', a: 'El plazo general para reclamar daños es de tres años desde el accidente (artículo 2561 del Código Civil y Comercial). Los reclamos a tu propia aseguradora, por el contrato de seguro, tienen un plazo de un año.' },
      { q: '¿Puedo reclamar si iba en moto sin casco?', a: 'Sí, se puede reclamar. No llevar casco puede influir en cuánto se reconoce por ciertas lesiones, pero no borra la responsabilidad de quien causó el accidente.' },
      { q: '¿Y si el otro conductor no tenía seguro?', a: 'El reclamo se dirige contra el conductor y el dueño del vehículo. Antes de avanzar conviene revisar qué posibilidades reales hay de cobrar.' },
      { q: '¿Puedo reclamar si iba de acompañante?', a: 'Sí. Las personas transportadas también pueden reclamar, tanto al conductor del vehículo en el que iban como al otro. Si sos familiar directo del conductor hay que revisar qué cubre la póliza.' },
    ],
    fuentes: [
      { texto: 'Código Civil y Comercial: arts. 1757, 1758, 1769 y 2561', url: 'https://www.argentina.gob.ar/normativa/nacional/ley-26994-235975/actualizacion' },
      { texto: 'Ley 24.449 de Tránsito: seguro obligatorio, art. 68', url: 'https://www.argentina.gob.ar/normativa/nacional/ley-24449-818/actualizacion' },
      { texto: 'Código Procesal Civil y Comercial de Entre Ríos, art. 286 bis: mediación obligatoria', url: 'https://leyes-ar.com/codigo_procesal_civil_y_comercial_entre_rios/286%20bis.htm' },
      SEGUROS,
      SEGURO_AUTO,
    ],
    relacionadas: ['/blog/accidente-yendo-al-trabajo/', '/accidentes-de-trabajo-art/', '/abogados/julieta-fowler/'],
    publicado: FECHA,
    actualizado: FECHA,
    waMensaje: 'Hola, quiero consultar por un accidente de tránsito.',
  },
  {
    ruta: '/abogados/julieta-fowler/',
    tipo: 'perfil',
    abogado: 'fowler',
    title: 'Julieta Fowler, abogada de ART y accidentes | Paraná Legal',
    description:
      'Julieta Fowler es abogada y socia de Paraná Legal, en Paraná, Entre Ríos. Se dedica a accidentes de trabajo, ART, accidentes de tránsito y derecho laboral. Mat. 6926.',
    nombre: 'Julieta Fowler',
    eyebrow: 'Socia · Paraná Legal',
    h1: 'Abogada ',
    h1Dorado: 'Julieta Fowler',
    bajada: 'Accidentes de trabajo, ART, accidentes de tránsito y derecho laboral en Paraná y toda Entre Ríos.',
    resumen:
      'Julieta Fowler es abogada y socia de Paraná Legal, el estudio jurídico de Santa Fe 53, Paraná, Entre Ríos. Trabaja en Derecho de Daños y Derecho Laboral, con foco en **accidentes de trabajo, reclamos a la ART, enfermedades profesionales y accidentes de tránsito**. Está matriculada en el Colegio de la Abogacía de Entre Ríos: Mat. 6926, T° I, F° 188.',
    bloques: [
      {
        titulo: '¿En qué casos te puede ayudar?',
        lista: [
          '[Accidentes de trabajo y rechazos de la ART](/accidentes-de-trabajo-art/)',
          'Enfermedades profesionales y diferencias por el porcentaje de incapacidad',
          '[Accidentes de tránsito](/accidentes-de-transito/): autos, motos, ciclistas y peatones',
          'Accidentes en el camino al trabajo (in itinere)',
          'Despidos y otros conflictos laborales',
        ],
      },
      {
        titulo: '¿Cómo atiende?',
        parrafos: ['En el estudio, de lunes a viernes de 9 a 17, y por videollamada para quienes viven en otra ciudad de Entre Ríos. El primer contacto se puede hacer por WhatsApp.'],
      },
    ],
    relacionadas: ['/accidentes-de-trabajo-art/', '/accidentes-de-transito/', '/blog/art-rechazo-accidente-de-trabajo/'],
    publicado: FECHA,
    actualizado: FECHA,
    waMensaje: 'Hola Julieta, quiero hacer una consulta.',
  },
  {
    ruta: '/blog/art-rechazo-accidente-de-trabajo/',
    tipo: 'nota',
    abogado: 'fowler',
    title: 'La ART rechazó mi accidente: qué hacer en Entre Ríos',
    description:
      'Qué hacer si la ART rechaza un accidente de trabajo en Entre Ríos: plazos, documentación, Comisión Médica y quién paga al abogado. Explicado paso a paso.',
    nombre: 'La ART rechazó mi accidente: qué hacer',
    eyebrow: 'Accidentes de trabajo · ART',
    h1: 'La ART rechazó mi accidente: ',
    h1Dorado: '¿qué puedo hacer?',
    bajada: 'El rechazo no es la última palabra. Hay un trámite para que se revise, con plazos que conviene tener claros.',
    resumen:
      'Si la ART rechazó tu accidente o enfermedad, podés iniciar el **trámite por rechazo** ante la Comisión Médica. Tenés **dos años** desde el rechazo, es gratuito y en Entre Ríos se hace con abogado. Antes de eso, fijate la fecha: si la ART te avisó después de los 10 días de recibida la denuncia, y no te había notificado una prórroga, el caso se considera aceptado.',
    bloques: [
      {
        titulo: '¿Qué plazo tiene la ART para rechazar?',
        parrafos: [
          'Diez días desde que recibe la denuncia. Puede sumar otros diez si hay motivos objetivos y te lo notifica dentro de los primeros diez. Si vence el plazo y no te notificó el rechazo, su silencio se entiende como aceptación (artículo 6 del Decreto 717/96).',
          'Por eso lo primero es comparar dos fechas: la de tu denuncia y la de la notificación del rechazo. Mientras no te rechacen, la ART tiene que seguir dándote atención médica.',
        ],
      },
      {
        titulo: '¿Por qué motivos rechazan?',
        parrafos: ['Los que más se repiten en las cartas de rechazo son estos:'],
        lista: [
          'Dicen que la lesión ya existía antes del accidente.',
          'Dicen que no pasó trabajando o que no hay relación con la tarea.',
          'Dicen que la enfermedad no está en el listado de enfermedades profesionales.',
          'En los accidentes in itinere, dicen que te desviaste del recorrido.',
        ],
        cierre: 'Cada motivo se responde con una prueba distinta. Leé bien la carta y guardala, con el sobre y la fecha en que la recibiste.',
      },
      {
        titulo: '¿Cómo es el trámite ante la Comisión Médica?',
        pasos: [
          { titulo: 'Reunir la documentación', texto: 'DNI, la carta de rechazo, la constancia de la denuncia y todos los estudios médicos.' },
          { titulo: 'Completar el formulario', texto: 'Hay uno para accidentes y otro para enfermedades. Lo firman el trabajador y su abogado.' },
          { titulo: 'Presentar toda la prueba', texto: 'Se ofrece al inicio del trámite. Lo que falte puede ser difícil de sumar después.' },
          { titulo: 'Ir a la revisación', texto: 'La Comisión puede revisarte o pedir más estudios. Después dictamina si corresponde la cobertura.' },
        ],
        cierre: 'Si el resultado no es favorable, la decisión se puede apelar y el caso puede llegar a la justicia laboral. Los plazos para apelar son cortos.',
      },
      {
        titulo: '¿Quién paga al abogado?',
        parrafos: [
          'Según la Superintendencia de Riesgos del Trabajo, los honorarios del abogado del trabajador en el trámite ante la Comisión Médica los paga la ART. Si el caso sigue en la justicia, los honorarios se conversan al principio.',
        ],
      },
      {
        titulo: '¿Y mientras tanto quién me atiende?',
        parrafos: ['Si la ART ya no te cubre, usá tu obra social o el hospital público y guardá cada comprobante. No dejes el tratamiento: además de tu salud, la continuidad médica es una prueba.'],
      },
    ],
    faqs: [
      { q: '¿Puedo ir a la Comisión Médica de Paraná si vivo en otra ciudad?', a: 'Podés elegir según tu domicilio, el lugar donde trabajás o el domicilio del empleador. En Entre Ríos hay Comisión Médica en Paraná y en Concordia, con una delegación en Concepción del Uruguay.' },
      { q: '¿Qué hago si la ART no me quiere tomar la denuncia?', a: 'No puede negarse a recibirla. Si pasa, hacé la denuncia por telegrama laboral, que es gratuito, y guardá la copia.' },
    ],
    fuentes: [DEC717, SRT_RECHAZO, LRT],
    relacionadas: ['/accidentes-de-trabajo-art/', '/blog/accidente-yendo-al-trabajo/'],
    publicado: FECHA,
    actualizado: FECHA,
    waMensaje: 'Hola, la ART rechazó mi caso y quiero hacer una consulta.',
  },
  {
    ruta: '/blog/accidente-yendo-al-trabajo/',
    tipo: 'nota',
    abogado: 'fowler',
    title: 'Accidente yendo al trabajo: ¿ART, seguro o los dos?',
    description:
      'Si tuviste un accidente en moto, auto o bici yendo o volviendo del trabajo, puede haber dos reclamos: a la ART y al seguro del responsable. Cómo funciona cada uno.',
    nombre: 'Accidente yendo al trabajo: ¿ART, seguro o los dos?',
    eyebrow: 'Accidente in itinere',
    h1: '¿Tuviste un accidente yendo al trabajo? ',
    h1Dorado: 'ART, seguro o los dos',
    bajada: 'El choque camino al trabajo es un accidente de tránsito y también un accidente laboral. Por eso puede haber dos reclamos.',
    resumen:
      'Si te accidentaste en el camino entre tu casa y tu trabajo, es un **accidente in itinere** y lo cubre la ART, aunque el choque haya sido tu culpa. Si además hubo otro responsable, también podés reclamarle a esa persona y a su seguro. Son **dos reclamos distintos**, con plazos distintos: en general, dos años para la ART y tres para el responsable del choque.',
    bloques: [
      {
        titulo: '¿Qué es un accidente in itinere?',
        parrafos: [
          'Es el que ocurre en el trayecto entre tu domicilio y el lugar de trabajo, de ida o de vuelta, siempre que no hayas interrumpido o cambiado el recorrido por motivos ajenos al trabajo. No importa si ibas en moto, auto, colectivo, bicicleta o caminando.',
        ],
      },
      {
        titulo: '¿Y si me había desviado?',
        parrafos: [
          'La ley acepta tres desvíos si los habías declarado antes, por escrito, ante tu empleador: por estudio, por ir a otro empleo o por atender a un familiar directo enfermo que no vive con vos. Los demás casos hay que mirarlos uno por uno.',
        ],
      },
      {
        titulo: '¿Qué diferencia hay entre los dos reclamos?',
        tabla: {
          columnas: ['', 'ART', 'Responsable y su seguro'],
          filas: [
            ['Cuándo corresponde', 'Siempre que sea in itinere, sin importar la culpa', 'Si otra persona fue responsable, en todo o en parte'],
            ['Qué cubre', 'Atención médica, días sin trabajar e incapacidad, con montos que fija la ley', 'Todos los daños que se prueben, también el moral y los del vehículo'],
            ['Dónde empieza', 'Denuncia a la ART', 'Reclamo a la aseguradora y mediación previa'],
            ['Plazo general', 'Dos años', 'Tres años'],
          ],
        },
        cierre: 'Lo que pague la ART se tiene en cuenta en el otro reclamo, para que un mismo daño no se cobre dos veces. Por eso conviene que la misma persona mire los dos.',
      },
      {
        titulo: '¿Qué tengo que guardar?',
        lista: [
          'Constancia de la denuncia a la ART y número de siniestro.',
          'Datos del otro vehículo, su seguro y los testigos.',
          'Fotos del lugar y ubicación exacta, para mostrar que era tu recorrido habitual.',
          'Algo que acredite tu horario: recibo de sueldo, planilla o mensajes del trabajo.',
          'Historia clínica de la primera atención.',
        ],
      },
    ],
    faqs: [
      { q: '¿La ART me cubre si el accidente fue mi culpa?', a: 'Sí, en general. La cobertura de la ART no depende de quién tuvo la culpa del choque. Lo que sí depende de eso es el reclamo contra el otro conductor.' },
      { q: '¿Tengo que avisarle a mi empleador si el choque fue en la calle?', a: 'Sí, y cuanto antes. Es lo que activa la cobertura. Si tu empleador no hace la denuncia, la podés hacer vos en la línea gratuita de la ART.' },
    ],
    fuentes: [LRT, { texto: 'Argentina.gob.ar: accidente in itinere', url: 'https://www.argentina.gob.ar/node/122791' }, { texto: 'Código Civil y Comercial: art. 2561', url: 'https://www.argentina.gob.ar/normativa/nacional/ley-26994-235975/actualizacion' }],
    relacionadas: ['/accidentes-de-trabajo-art/', '/accidentes-de-transito/'],
    publicado: FECHA,
    actualizado: FECHA,
    waMensaje: 'Hola, tuve un accidente yendo o volviendo del trabajo y quiero hacer una consulta.',
  },
];

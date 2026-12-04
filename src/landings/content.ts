import type { LucideIcon } from 'lucide-react';
import {
  FileSignature,
  FileText,
  CalendarClock,
  Gavel,
  Handshake,
  MessageCircle,
  Users,
  ScrollText,
  BadgeCheck,
} from 'lucide-react';

export type Item = { icon: LucideIcon; title: string; text: string };

export type LandingContent = {
  /** Identificador corto para medición (Meta Pixel / GA) */
  slug: string;
  /** Mensaje que se precarga en WhatsApp */
  waMessage: string;
  hero: {
    eyebrow: string;
    lead: string;
    highlight: string;
    subtitle: string;
    pills: string[];
  };
  info: { eyebrow: string; title: string; intro: string; items: Item[] };
  dark: {
    eyebrow: string;
    title: string;
    intro: string;
    /** Pasos numerados (viaje) */
    steps?: Item[];
    /** Tabla comparativa (uniones) */
    compare?: {
      left: string;
      right: string;
      rows: { label: string; left: string; right: string }[];
      note: string;
    };
  };
  caroText: string;
  faqs: { q: string; a: string }[];
  final: { title: string; highlight: string; text: string };
};

export const CARO = {
  name: 'Abogada María Carolina Harrington',
  role: 'Socia · Derecho de Familia, Sucesiones y Daños',
  matricula: 'Abog. María Carolina Harrington · Mat. 7269, T° I, F° 197',
  whatsapp: '5493434530103',
};

export const viaje: LandingContent = {
  slug: 'viaje-con-hijos',
  waMessage:
    'Hola Carolina, quiero consultar por la autorización para viajar al exterior con mi hijo.',
  hero: {
    eyebrow: 'Autorización de viaje · Derecho de Familia',
    lead: '¿Estás separado y querés ',
    highlight: 'viajar al exterior con tu hijo?',
    subtitle:
      'Vas a necesitar la autorización del otro progenitor. Te orientamos para conseguirla y, si no hay acuerdo, para pedirla ante el juez a tiempo.',
    pills: ['Atención presencial y virtual', 'Consulta por WhatsApp', 'Toda Entre Ríos'],
  },
  info: {
    eyebrow: 'Lo que tenés que saber',
    title: 'Cómo funciona la autorización de viaje',
    intro:
      'Si tu hijo es menor de edad y sale del país con uno solo de sus padres, Migraciones pide la autorización del otro. Da igual si están separados o no.',
    items: [
      {
        icon: FileSignature,
        title: 'La firma el otro progenitor',
        text: 'El padre o la madre que no viaja tiene que dar su autorización por escrito para que el chico salga del país.',
      },
      {
        icon: Users,
        title: 'Ante escribano o juez de paz',
        text: 'Se firma ante un escribano público o en el juzgado de paz. Puede darse para un viaje puntual o por un período más amplio.',
      },
      {
        icon: FileText,
        title: 'La documentación',
        text: 'En el aeropuerto o en el paso fronterizo te piden el documento de viaje de tu hijo, la partida de nacimiento que acredita el vínculo y la autorización.',
      },
      {
        icon: CalendarClock,
        title: 'Con tiempo, mejor',
        text: 'Si hay que ir a la vía judicial, el trámite no se resuelve de un día para el otro. Si viajan en enero, no lo dejes para último momento.',
      },
    ],
  },
  dark: {
    eyebrow: '¿Y si no hay acuerdo?',
    title: 'Si el otro progenitor no firma, lo resuelve un juez',
    intro:
      'Puede pasar que no responda, que no se lo pueda ubicar o que se niegue. En esos casos se pide la autorización ante el juzgado de familia. Es un trámite que lleva tiempo, por eso conviene empezarlo antes de sacar los pasajes.',
    steps: [
      {
        icon: MessageCircle,
        title: 'Nos contás tu caso',
        text: 'Por WhatsApp o en una consulta, vemos cuándo viajan, a dónde y en qué situación está la relación con el otro progenitor.',
      },
      {
        icon: Handshake,
        title: 'Buscamos el camino más corto',
        text: 'Si es posible, que la autorización se firme de común acuerdo ante escribano o juez de paz.',
      },
      {
        icon: Gavel,
        title: 'Si no, vamos al juzgado',
        text: 'Pedimos la autorización judicial ante el juzgado de familia y te acompañamos hasta que se resuelva.',
      },
    ],
  },
  caroText:
    'Acompaña a familias de Paraná y de toda Entre Ríos en autorizaciones de viaje, régimen de comunicación, cuidado personal y alimentos. Atiende en el estudio y por videollamada.',
  faqs: [
    {
      q: '¿Si viajamos dentro del país también necesito la autorización?',
      a: 'No. Para viajar dentro de Argentina con uno de sus padres alcanza con el DNI de tu hijo y algo que acredite el vínculo, como la partida de nacimiento.',
    },
    {
      q: '¿Qué pasa si no sé dónde está el otro progenitor?',
      a: 'Igual se puede pedir la autorización ante el juez. Te explicamos qué conviene presentar para que el trámite avance.',
    },
    {
      q: '¿Cuánto tarda la autorización judicial?',
      a: 'Depende de cada caso y del juzgado. Por eso te recomendamos consultarlo apenas sepas que van a viajar, y no con los pasajes ya comprados.',
    },
    {
      q: '¿Puedo hacer la consulta sin ir al estudio?',
      a: 'Sí. Atendemos en Santa Fe 53, Paraná, y también por WhatsApp y videollamada, para toda la provincia de Entre Ríos.',
    },
  ],
  final: {
    title: 'Si viajan este verano, ',
    highlight: 'consultalo con tiempo',
    text: 'Escribinos por WhatsApp y te orientamos sobre los pasos para que tu hijo pueda viajar.',
  },
};

export const uniones: LandingContent = {
  slug: 'uniones-convivenciales',
  waMessage: 'Hola Carolina, quiero consultar por mi unión convivencial.',
  hero: {
    eyebrow: 'Uniones convivenciales · Derecho de Familia',
    lead: '¿Convivís con tu pareja y ',
    highlight: 'no están casados?',
    subtitle:
      'Tenés derechos, pero convivir no es lo mismo que estar casados. Si compraron bienes, quedan a nombre de quien los adquirió. Con un pacto de convivencia pueden ordenarlo desde ahora.',
    pills: ['Atención presencial y virtual', 'Consulta por WhatsApp', 'Toda Entre Ríos'],
  },
  info: {
    eyebrow: 'Lo que tenés que saber',
    title: 'Unión convivencial y pacto de convivencia',
    intro:
      'La ley reconoce a las parejas que conviven sin casarse, pero muchos de sus derechos dependen de que la unión esté registrada y de lo que hayan acordado.',
    items: [
      {
        icon: Users,
        title: 'Qué es una unión convivencial',
        text: 'Dos personas mayores de edad que conviven en pareja de forma estable y pública. Para que tenga los efectos de la ley, la convivencia tiene que ser de al menos dos años.',
      },
      {
        icon: BadgeCheck,
        title: 'Se puede registrar',
        text: 'La unión se inscribe en el Registro Civil. No es obligatorio, pero sirve como prueba y activa la protección de la vivienda familiar.',
      },
      {
        icon: ScrollText,
        title: 'Pueden firmar un pacto',
        text: 'Por escrito, definen cómo aporta cada uno a los gastos, quién se queda en la casa y cómo se dividen los bienes si se separan.',
      },
      {
        icon: FileSignature,
        title: 'El pacto también se registra',
        text: 'Se inscribe en el Registro Civil para que tenga efectos frente a terceros. Pueden modificarlo después, de común acuerdo.',
      },
    ],
  },
  dark: {
    eyebrow: 'Convivir no es lo mismo que estar casados',
    title: 'Lo que cambia si registran la unión y firman un pacto',
    intro:
      'Sin unión registrada ni pacto, cada uno se queda con lo que está a su nombre. Así cambia la situación cuando lo dejan por escrito.',
    compare: {
      left: 'Sin registrar ni pactar',
      right: 'Unión registrada y con pacto',
      rows: [
        {
          label: 'Bienes',
          left: 'Cada bien queda a nombre de quien lo compró.',
          right: 'Pueden acordar cómo se reparten los bienes si se separan.',
        },
        {
          label: 'Vivienda familiar',
          left: 'La casa no tiene la protección especial que da la ley.',
          right: 'Ninguno puede vender la casa familiar sin el acuerdo del otro.',
        },
        {
          label: 'Gastos del hogar',
          left: 'No hay nada escrito sobre cuánto aporta cada uno.',
          right: 'Queda por escrito cómo contribuye cada uno.',
        },
        {
          label: 'Prueba de la unión',
          left: 'Si hay un conflicto, hay que probar la convivencia.',
          right: 'La inscripción en el Registro Civil sirve como prueba.',
        },
      ],
      note: 'El conviviente no es heredero: ni la inscripción ni el pacto cambian eso. Hay otras herramientas para proteger a tu pareja, y te las explicamos en la consulta.',
    },
  },
  caroText:
    'Acompaña a parejas y familias de Paraná y de toda Entre Ríos en uniones convivenciales, pactos de convivencia, divorcios y sucesiones. Atiende en el estudio y por videollamada.',
  faqs: [
    {
      q: '¿Cuánto tiempo tenemos que convivir?',
      a: 'Para que la unión tenga los efectos que prevé la ley, la convivencia tiene que ser de al menos dos años.',
    },
    {
      q: '¿Es obligatorio registrar la unión?',
      a: 'No. Pero registrarla facilita probarla y protege la vivienda familiar: ninguno de los dos puede venderla sin el acuerdo del otro.',
    },
    {
      q: 'Si mi pareja fallece, ¿soy su heredero?',
      a: 'No. La ley no reconoce derechos hereditarios entre convivientes. Hay herramientas para proteger a tu pareja, como el derecho a seguir viviendo en la casa por un tiempo en ciertos casos o un testamento dentro de los límites legales. Lo vemos según tu situación.',
    },
    {
      q: '¿Qué pasa si nos separamos?',
      a: 'Si no hay pacto, cada uno se queda con lo que está a su nombre. En algunos casos se puede pedir una compensación económica o el uso de la vivienda por un tiempo.',
    },
    {
      q: '¿Podemos firmar el pacto si ya convivimos hace años?',
      a: 'Sí. El pacto se puede firmar en cualquier momento de la convivencia y modificar después, si los dos están de acuerdo.',
    },
  ],
  final: {
    title: 'Si estás conviviendo, ',
    highlight: 'consultanos',
    text: 'Escribinos por WhatsApp y te asesoramos sobre cómo proteger lo que construyeron juntos.',
  },
};


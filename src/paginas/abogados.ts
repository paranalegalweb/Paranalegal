import fowlerFoto from '@/assets/9c59ee4dd4fbff84b2045070d6201afd4aaff0b6.webp';
import gareisFoto from '@/assets/319580ecb14ee19e4837478307535e23137c8e4d.webp';
import harringtonFoto from '@/assets/60de1ab3dd863e350d2c56b64d6db05cf9351f5e.webp';
import type { AbogadoId } from './tipos';

export type Abogado = {
  nombre: string;
  /** Nombre de pila, para los botones */
  pila: string;
  titulo: 'Abogada' | 'Abogado';
  cargo: 'Socia' | 'Socio';
  areas: string;
  matricula: string;
  whatsapp: string;
  foto: string;
  fotoPos: string;
  ruta: string;
  temas: string[];
};

export const ABOGADOS: Record<AbogadoId, Abogado> = {
  fowler: {
    nombre: 'Julieta Fowler',
    pila: 'Julieta',
    titulo: 'Abogada',
    cargo: 'Socia',
    areas: 'Accidentes de trabajo, ART y accidentes de tránsito',
    matricula: 'Mat. 6926, T° I, F° 188',
    whatsapp: '5493436101776',
    foto: fowlerFoto,
    fotoPos: 'object-top',
    ruta: '/abogados/julieta-fowler/',
    temas: ['Accidentes de trabajo', 'ART', 'Enfermedades profesionales', 'Accidentes de tránsito', 'Derecho de Daños', 'Derecho Laboral'],
  },
  harrington: {
    nombre: 'María Carolina Harrington',
    pila: 'Carolina',
    titulo: 'Abogada',
    cargo: 'Socia',
    areas: 'Derecho de Familia y Sucesiones',
    matricula: 'Mat. 7269, T° I, F° 197',
    whatsapp: '5493434530103',
    foto: harringtonFoto,
    fotoPos: 'object-center',
    ruta: '/abogados/carolina-harrington/',
    temas: ['Derecho de Familia', 'Divorcio', 'Cuota alimentaria', 'Compensación económica', 'Régimen de comunicación', 'Uniones convivenciales', 'Sucesiones'],
  },
  gareis: {
    nombre: 'Joaquín Gareis',
    pila: 'Joaquín',
    titulo: 'Abogado',
    cargo: 'Socio',
    areas: 'Amparos, Derecho Administrativo y Constitucional',
    matricula: 'Mat. 8692, T° I, F° 236',
    whatsapp: '5493434519112',
    foto: gareisFoto,
    fotoPos: 'object-top',
    ruta: '/abogados/joaquin-gareis/',
    temas: ['Acción de amparo', 'Amparos de salud', 'Derechos de las personas con discapacidad', 'Derecho Administrativo', 'Derecho Constitucional'],
  },
};

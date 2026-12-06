export type AffiliateCategory = 'ahorro' | 'tarjetas' | 'hipoteca' | 'credito';

export const GOOGLE_SHEET_CSV_URL = '';

export interface AffiliateOffer {
  id: string;
  nombre: string;
  categoria: AffiliateCategory;
  tasaOfertada: string;
  comisionTexto: string;
  beneficioClave: string;
  destacado: boolean;
  estado: 'proximamente' | 'activo';
  urlDestino: string;
  activo: boolean;
}

export const affiliateOffers: AffiliateOffer[] = [
  {
    id: 'cuentas-rentables-co',
    nombre: 'Cuentas Rentables Digitales (Referencia Fogafín)',
    categoria: 'ahorro',
    tasaOfertada: '10,0% – 13,0% E.A. ref.',
    comisionTexto: '$0 cuota de manejo',
    beneficioClave: 'Liquidez inmediata 24/7, transferencias sin costo y seguro de depósitos Fogafín hasta $50 millones COP.',
    destacado: true,
    estado: 'proximamente',
    urlDestino: '#',
    activo: false,
  },
  {
    id: 'cdts-digitales-co',
    nombre: 'CDTs Digitales a Plazo Fijo',
    categoria: 'ahorro',
    tasaOfertada: '9,5% – 11,5% E.A. ref.',
    comisionTexto: 'Retefuente 4% sobre rendimientos',
    beneficioClave: 'Tasa fija garantizada desde 90 a 360 días con respaldo de entidad vigilada por la SFC.',
    destacado: false,
    estado: 'proximamente',
    urlDestino: '#',
    activo: false,
  },
  {
    id: 'tarjetas-sin-cuota-co',
    nombre: 'Tarjetas de Crédito Sin Cuota de Manejo',
    categoria: 'tarjetas',
    tasaOfertada: '$0 cuota de manejo',
    comisionTexto: 'Cashback 1% – 2% ref.',
    beneficioClave: 'Ahorra más de $300.000 COP al año en cuota fija manteniendo control de compras a 1 cuota.',
    destacado: true,
    estado: 'proximamente',
    urlDestino: '#',
    activo: false,
  },
  {
    id: 'tarjetas-cashback-co',
    nombre: 'Tarjetas Cashback y Puntos Colombia',
    categoria: 'tarjetas',
    tasaOfertada: 'Hasta 5% categorías ref.',
    comisionTexto: 'Respetan tope de usura SFC',
    beneficioClave: 'Devolución en supermercados, gasolina o viajes al pagar la totalidad mensual sin intereses.',
    destacado: false,
    estado: 'proximamente',
    urlDestino: '#',
    activo: false,
  },
  {
    id: 'hipoteca-pesos-co',
    nombre: 'Crédito Hipotecario en Pesos (Tasa Fija E.A.)',
    categoria: 'hipoteca',
    tasaOfertada: '10,5% – 13,5% E.A. ref.',
    comisionTexto: 'Cuota fija en COP',
    beneficioClave: 'Certidumbre total en tu cuota mensual durante 15 o 20 años sin depender de la inflación UVR.',
    destacado: true,
    estado: 'proximamente',
    urlDestino: '#',
    activo: false,
  },
  {
    id: 'hipoteca-vis-uvr-co',
    nombre: 'Crédito Hipotecario VIS / UVR',
    categoria: 'hipoteca',
    tasaOfertada: 'UVR + 4,5% – 7,5% E.A.',
    comisionTexto: 'Apto subsidios Mi Casa Ya / Cajas',
    beneficioClave: 'Permite iniciar con una cuota más baja sujeto a la variación futura del IPC.',
    destacado: false,
    estado: 'proximamente',
    urlDestino: '#',
    activo: false,
  },
  {
    id: 'libre-inversion-co',
    nombre: 'Crédito de Libre Inversión Digital',
    categoria: 'credito',
    tasaOfertada: '16,0% – 24,0% E.A. ref.',
    comisionTexto: 'Sujeto a tasa de usura SFC',
    beneficioClave: 'Desembolso directo para proyectos o consolidación sin superar el límite legal vigente.',
    destacado: true,
    estado: 'proximamente',
    urlDestino: '#',
    activo: false,
  },
  {
    id: 'compra-cartera-co',
    nombre: 'Compra de Cartera Bancaria',
    categoria: 'credito',
    tasaOfertada: '14,0% – 19,5% E.A. ref.',
    comisionTexto: 'Unifica deudas de tarjetas',
    beneficioClave: 'Reduce intereses frente a tarjetas cercanas a la tasa de usura consolidando en una sola cuota.',
    destacado: false,
    estado: 'proximamente',
    urlDestino: '#',
    activo: false,
  },
];

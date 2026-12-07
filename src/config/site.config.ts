export const countryCode = 'CO' as const;
export const locale = 'es-CO' as const;
export const currency = 'COP' as const;
export const currencySymbol = '$' as const;
export const brandName = 'FocoFinanciero' as const;
export const domain = 'focofinancieroco.com' as const;
export const contactEmail = 'contacto@focofinancieroco.com' as const;
export const legalEntity = 'FocoFinanciero Digital' as const;

export const adsEnabled = true;

/** ID de publicador de Google AdSense (ej. 'ca-pub-XXXXXXXXXXXXXXXX'). Vacío = sin anuncios. */
export const adsenseClientId: string = '';

/** URL de Web App de Google Apps Script para capturar leads de alertas de tasas */
export const rateAlertWebhookUrl: string = 'https://script.google.com/macros/s/AKfycbzVPPsghxsoTQ1kbz2pmGL2tpfuPvTUgbCwnXcE3yJ-qRqTXrOYSWpjkWzaC9m-tqlaxQ/exec';

/** URL pública de Google Sheets publicado como CSV para sobrescribir affiliates en vivo */
export const affiliatesSheetCsvUrl: string = '';

export const regulatoryDisclaimer =
  'Los resultados mostrados por esta herramienta son exclusivamente informativos y educativos. No constituyen asesoramiento financiero, tributario ni de inversión personalizado, y FocoFinanciero Digital no es una entidad vigilada por la Superintendencia Financiera de Colombia (SFC). Antes de contratar cualquier CDT, cuenta rentable, tarjeta o crédito en Colombia, verifica las tasas EA vigentes, comisiones y condiciones directamente con la entidad autorizada.';

export const affiliateDisclosure =
  'Aviso de transparencia: Algunos enlaces en las tablas comparativas son enlaces patrocinados o de afiliados. Si contratas un producto a través de ellos, podemos recibir una comisión sin costo adicional para ti, lo que nos permite mantener estas calculadoras gratuitas.';

export const siteConfig = {
  countryCode,
  locale,
  currency,
  currencySymbol,
  brandName,
  domain,
  siteUrl: `https://${domain}`,
  contactEmail,
  defaultTitle: 'FocoFinanciero Colombia | Calculadoras Financieras en COP',
  defaultDescription:
    'Simuladores gratuitos para Colombia: CDTs y Cuentas Rentables, Crédito Hipotecario UVR vs. Pesos, Salario Neto y Liquidación, Libre Inversión y Tarjetas.',
  legalEntity,
  adsenseClientId,
  rateAlertWebhookUrl,
  regulatoryDisclaimer,
  affiliateDisclosure,
} as const;

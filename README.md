# FocoFinanciero Colombia (`web-finanzas-co`)

Portal financiero independiente para Colombia (**https://focofinancieroco.com**) construido con Astro, React, TypeScript y Tailwind CSS.

## Calculadoras incluidas (COP)
- `/calculadora-cdts-cuentas-rentables` — CDTs vs. Cuentas Rentables (E.A., retefuente 4%/7%, inflación, Fogafín)
- `/simulador-credito-hipotecario-uvr` — Hipoteca en Pesos (cuota fija) vs. UVR con opción VIS
- `/calculadora-salario-neto-liquidacion` — Salario Neto (Salud 4%, Pensión 4%, FSP) y Liquidación Laboral
- `/calculadora-credito-libre-inversion` — Libre Inversión y Compra de Cartera (E.A. a M.V.)
- `/comparador-tarjetas-sin-cuota-manejo` — Tarjetas sin Cuota de Manejo y Cashback
- `/calculadora-interes-compuesto-colombia` — Interés Compuesto en Pesos Colombianos
- `/recomendador` — Diagnóstico interactivo de 4 pasos

## Configuración de afiliados y monetización
- `src/config/affiliates.ts` + `plantilla-afiliados.csv` (categorías `ahorro`, `tarjetas`, `hipoteca`, `credito` en estado `proximamente`)
- `src/config/site.config.ts`: `adsenseClientId` y `rateAlertWebhookUrl` configurables cuando estén listos.

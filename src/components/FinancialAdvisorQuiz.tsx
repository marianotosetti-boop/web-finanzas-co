import { useState } from 'preact/hooks';

type Goal = 'ahorro' | 'tarjetas' | 'hipoteca' | 'credito';

interface Recommendation {
  title: string;
  summary: string;
  calculatorHref: string;
  calculatorLabel: string;
  guideHref: string;
  guideLabel: string;
  category: Goal;
}

const RECOMMENDATIONS: Record<Goal, Recommendation> = {
  ahorro: {
    title: 'Maximiza tus pesos en CDTs y Cuentas Rentables',
    summary:
      'Para proteger tu dinero de la inflación en Colombia, compara la tasa Efectiva Anual (E.A.) neta después de retención en la fuente (4% en CDT, 7% en cuenta de ahorros) y verifica la cobertura Fogafín de $50 millones por entidad.',
    calculatorHref: '/calculadora-cdts-cuentas-rentables',
    calculatorLabel: 'Abrir Calculadora de CDTs y Cuentas',
    guideHref: '/guias/cdts-vs-cuentas-rentables-colombia',
    guideLabel: 'Leer guía: CDTs vs. Cuentas Rentables',
    category: 'ahorro',
  },
  tarjetas: {
    title: 'Elige una tarjeta sin cuota de manejo y con cashback',
    summary:
      'Evita pagar $30.000 o $40.000 mensuales de cuota de manejo. Si pagas tus compras a 1 cuota sin intereses, puedes sumar cientos de miles de pesos al año en devoluciones.',
    calculatorHref: '/comparador-tarjetas-sin-cuota-manejo',
    calculatorLabel: 'Abrir Comparador de Tarjetas',
    guideHref: '/mejores-tarjetas-sin-cuota-manejo-colombia',
    guideLabel: 'Ver comparativa de tarjetas $0 manejo',
    category: 'tarjetas',
  },
  hipoteca: {
    title: 'Evalúa Crédito Hipotecario en Pesos vs. UVR',
    summary:
      'Antes de firmar con un banco, proyecta la cuota fija en Pesos frente a la evolución de la UVR con la inflación estimada, y revisa si aplicas a cobertura VIS.',
    calculatorHref: '/simulador-credito-hipotecario-uvr',
    calculatorLabel: 'Abrir Simulador Hipotecario UVR vs. Pesos',
    guideHref: '/guias/credito-uvr-vs-pesos-colombia',
    guideLabel: 'Leer guía: UVR vs. Pesos',
    category: 'hipoteca',
  },
  credito: {
    title: 'Reduce intereses con Libre Inversión o Compra de Cartera',
    summary:
      'Revisa la tasa E.A. frente a la tasa de usura vigente de la SFC y simula cuánto ahorras al trasladar tus deudas a una compra de cartera más económica.',
    calculatorHref: '/calculadora-credito-libre-inversion',
    calculatorLabel: 'Simular Libre Inversión / Compra Cartera',
    guideHref: '/guias/como-evitar-tasa-de-usura-colombia',
    guideLabel: 'Leer guía: Cómo evitar la tasa de usura',
    category: 'credito',
  },
};

export default function FinancialAdvisorQuiz() {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState<Goal>('ahorro');
  const [amountRange, setAmountRange] = useState('$2M - $10M COP');
  const [horizon, setHorizon] = useState('6 a 18 meses');
  const [risk, setRisk] = useState('Conservador (Fogafín)');

  const rec = RECOMMENDATIONS[goal];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="bg-[#0B1528] text-white px-6 py-4 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-300">
          Diagnóstico FocoFinanciero Colombia · Paso {Math.min(step, 4)} de 4
        </span>
        <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#0D9488] transition-all duration-300"
            style={{ width: `${(Math.min(step, 4) / 4) * 100}%` }}
          />
        </div>
      </div>

      <div className="p-6 sm:p-8">
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-[#0B1528]">1. ¿Cuál es tu prioridad financiera hoy?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: 'ahorro' as Goal, label: 'Hacer rendir mis ahorros (CDTs / Cuentas)' },
                { id: 'tarjetas' as Goal, label: 'Conseguir tarjeta sin cuota de manejo' },
                { id: 'hipoteca' as Goal, label: 'Comprar vivienda (Pesos vs. UVR)' },
                { id: 'credito' as Goal, label: 'Financiarme o bajar deudas (Compra cartera)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setGoal(opt.id);
                    setStep(2);
                  }}
                  className={`p-4 rounded-xl border text-left text-sm font-semibold transition-all cursor-pointer ${
                    goal === opt.id
                      ? 'border-[#0D9488] bg-teal-50 text-[#0B1528]'
                      : 'border-slate-200 hover:border-teal-400 text-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-[#0B1528]">2. ¿Qué monto o ingreso mensual manejas?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {['Menos de $2.000.000 COP', '$2M - $10M COP', '$10M - $50M COP', 'Más de $50.000.000 COP'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setAmountRange(opt);
                    setStep(3);
                  }}
                  className="p-4 rounded-xl border border-slate-200 hover:border-teal-400 text-left text-sm font-semibold text-slate-700 cursor-pointer"
                >
                  {opt}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setStep(1)} className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer">
              ← Volver
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-[#0B1528]">3. ¿Cuál es tu horizonte de tiempo?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {['Disponibilidad inmediata', '6 a 18 meses', 'Largo plazo (+3 años)'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setHorizon(opt);
                    setStep(4);
                  }}
                  className="p-4 rounded-xl border border-slate-200 hover:border-teal-400 text-left text-sm font-semibold text-slate-700 cursor-pointer"
                >
                  {opt}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setStep(2)} className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer">
              ← Volver
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-[#0B1528]">4. ¿Cómo prefieres manejar el riesgo y la liquidez?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {['Conservador (respaldo Fogafín)', 'Equilibrado (cuota fija o tasa estable)'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setRisk(opt);
                    setStep(5);
                  }}
                  className="p-4 rounded-xl border border-slate-200 hover:border-teal-400 text-left text-sm font-semibold text-slate-700 cursor-pointer"
                >
                  {opt}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setStep(3)} className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer">
              ← Volver
            </button>
          </div>
        )}

        {step >= 5 && (
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-[#0D9488] text-xs font-bold">
              Perfil: {amountRange} · {horizon} · {risk}
            </div>
            <h2 className="text-2xl font-extrabold text-[#0B1528]">{rec.title}</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{rec.summary}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={rec.calculatorHref}
                className="px-5 py-3 rounded-xl bg-[#0D9488] hover:bg-teal-700 text-white text-sm font-bold transition-colors"
              >
                {rec.calculatorLabel} →
              </a>
              <a
                href={rec.guideHref}
                className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0B1528] text-sm font-bold transition-colors"
              >
                {rec.guideLabel}
              </a>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Reiniciar diagnóstico
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

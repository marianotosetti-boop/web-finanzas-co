import { useState, useMemo, useEffect } from 'preact/hooks';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import BreakdownBar, { ComparisonBars } from '../charts/BreakdownBar';
import EvolutionChart from './EvolutionChart';

function calcMonthlyPayment(principal: number, eaRate: number, months: number) {
  const mv = Math.pow(1 + eaRate / 100, 1 / 12) - 1;
  if (mv <= 0) return principal / months;
  return (principal * mv * Math.pow(1 + mv, months)) / (Math.pow(1 + mv, months) - 1);
}

export default function MortgageUvrCoCalculator() {
  const [propertyValue, setPropertyValue] = useState(280000000);
  const [downPaymentPct, setDownPaymentPct] = useState(30);
  const [years, setYears] = useState(15);
  const [pesosEa, setPesosEa] = useState(11.5);
  const [uvrRealEa, setUvrRealEa] = useState(6.2);
  const [inflationEa, setInflationEa] = useState(5.5);
  const [isVisSubsidy, setIsVisSubsidy] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('vivienda')) setPropertyValue(Number(params.get('vivienda')) || 280000000);
    if (params.get('plazo')) setYears(Number(params.get('plazo')) || 15);
  }, []);

  const result = useMemo(() => {
    const downPayment = propertyValue * (downPaymentPct / 100);
    const principal = Math.max(0, propertyValue - downPayment);
    const months = years * 12;

    // Subsidio cobertura tasa VIS aproximada (4 puntos porcentuales los primeros 7 años aprox -> efecto medio)
    const effectivePesosEa = isVisSubsidy ? Math.max(4, pesosEa - 3.0) : pesosEa;
    const pesosMonthly = calcMonthlyPayment(principal, effectivePesosEa, months);
    const pesosTotalPaid = pesosMonthly * months;
    const pesosTotalInterest = Math.max(0, pesosTotalPaid - principal);

    // UVR: cuota inicial calculada a tasa real, luego crece con la inflación cada año
    const effectiveUvrEa = isVisSubsidy ? Math.max(2, uvrRealEa - 2.5) : uvrRealEa;
    const uvrInitialMonthly = calcMonthlyPayment(principal, effectiveUvrEa, months);
    let uvrTotalPaid = 0;
    let uvrFinalMonthly = uvrInitialMonthly;
    const monthlyInf = Math.pow(1 + inflationEa / 100, 1 / 12) - 1;
    for (let m = 0; m < months; m++) {
      const current = uvrInitialMonthly * Math.pow(1 + monthlyInf, m);
      uvrTotalPaid += current;
      if (m === months - 1) uvrFinalMonthly = current;
    }

    return {
      principal,
      downPayment,
      pesosMonthly,
      pesosTotalPaid,
      pesosTotalInterest,
      uvrInitialMonthly,
      uvrFinalMonthly,
      uvrTotalPaid,
    };
  }, [propertyValue, downPaymentPct, years, pesosEa, uvrRealEa, inflationEa, isVisSubsidy]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 space-y-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
            <label htmlFor="prop-val">Valor de la vivienda (COP)</label>
            <span className="text-[#0D9488] font-bold">{formatCurrency(propertyValue)}</span>
          </div>
          <input
            id="prop-val"
            type="range"
            min={100000000}
            max={1200000000}
            step={10000000}
            value={propertyValue}
            onChange={(e) => setPropertyValue(Number(e.target.value))}
            className="w-full accent-[#0D9488]"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="down-pct" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Cuota inicial (%) · {formatCurrency(result.downPayment)}
            </label>
            <input
              id="down-pct"
              type="number"
              min={10}
              max={70}
              value={downPaymentPct}
              onChange={(e) => setDownPaymentPct(Number(e.target.value) || 30)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900"
            />
          </div>
          <div>
            <label htmlFor="mort-years" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Plazo (años)
            </label>
            <select
              id="mort-years"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 bg-white"
            >
              {[5, 10, 15, 20].map((y) => (
                <option key={y} value={y}>{y} años ({y * 12} cuotas)</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label htmlFor="pesos-ea" className="block text-xs font-semibold text-slate-700 mb-1">
              Tasa Pesos (% E.A.)
            </label>
            <input
              id="pesos-ea"
              type="number"
              step={0.1}
              value={pesosEa}
              onChange={(e) => setPesosEa(Number(e.target.value) || 0)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>
          <div>
            <label htmlFor="uvr-ea" className="block text-xs font-semibold text-slate-700 mb-1">
              Tasa UVR + (% E.A.)
            </label>
            <input
              id="uvr-ea"
              type="number"
              step={0.1}
              value={uvrRealEa}
              onChange={(e) => setUvrRealEa(Number(e.target.value) || 0)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>
          <div>
            <label htmlFor="mort-inf" className="block text-xs font-semibold text-slate-700 mb-1">
              IPC / Inflación (% E.A.)
            </label>
            <input
              id="mort-inf"
              type="number"
              step={0.1}
              value={inflationEa}
              onChange={(e) => setInflationEa(Number(e.target.value) || 0)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>
        </div>

        <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer text-xs font-semibold text-slate-700">
          <input
            type="checkbox"
            checked={isVisSubsidy}
            onChange={(e) => setIsVisSubsidy(e.target.checked)}
            className="w-4 h-4 accent-[#0D9488]"
          />
          Aplicar cobertura estimada de tasa VIS / subsidio Mi Casa Ya
        </label>
      </div>

      <div
        data-result-panel="true"
        className="lg:col-span-6 bg-[#0B1528] text-white p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6"
      >
        <div className="border-b border-white/10 pb-5">
          <p data-primary-label="true" className="text-xs font-bold uppercase tracking-wider text-teal-300">
            Cuota mensual fija en Pesos (sin seguros)
          </p>
          <p data-primary-value="true" className="text-3xl sm:text-4xl font-extrabold tabular-nums text-white mt-1">
            {formatCurrency(result.pesosMonthly)}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Monto financiado: {formatCurrency(result.principal)} a {years} años
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-white/5 rounded-xl p-3.5 border border-white/10">
            <span className="text-xs text-slate-400 block">UVR cuota inicial (mes 1)</span>
            <strong className="text-lg font-bold text-teal-300 tabular-nums">{formatCurrency(result.uvrInitialMonthly)}</strong>
            <span className="text-[11px] text-amber-300 block mt-0.5">Última cuota est.: {formatCurrency(result.uvrFinalMonthly)}</span>
          </div>
          <div className="bg-white/5 rounded-xl p-3.5 border border-white/10">
            <span className="text-xs text-slate-400 block">Total pagado en Pesos</span>
            <strong className="text-lg font-bold text-white tabular-nums">{formatCurrency(result.pesosTotalPaid)}</strong>
            <span className="text-[11px] text-slate-400 block mt-0.5">Intereses: {formatCurrency(result.pesosTotalInterest)}</span>
          </div>
        </div>

        <BreakdownBar
          title="Desglose crédito en Pesos (Capital vs. Intereses)"
          segments={[
            { label: 'Capital prestado', value: result.principal, color: '#0D9488' },
            { label: 'Intereses totales', value: result.pesosTotalInterest, color: '#D97706' },
          ]}
          formatValue={formatCurrency}
        />

        <ComparisonBars
          title="Total desembolsado al final del plazo"
          items={[
            { label: 'Crédito en Pesos (cuota fija)', value: result.pesosTotalPaid, color: '#0D9488' },
            { label: 'Crédito en UVR (con IPC estimado)', value: result.uvrTotalPaid, color: '#F59E0B' },
          ]}
          formatValue={formatCurrency}
        />
      </div>

      <div className="lg:col-span-12">
        <EvolutionChart
          title="Evolución anual de saldo pendiente e interés pagado (Crédito en Pesos)"
          principalLabel="Saldo pendiente"
          interestLabel="Interés anual"
          principalColor="#0D9488"
          interestColor="#D97706"
          formatValue={formatCurrency}
          data={(() => {
            const effEa = isVisSubsidy ? Math.max(4, pesosEa - 3.0) : pesosEa;
            const mv = Math.pow(1 + effEa / 100, 1 / 12) - 1;
            let bal = result.principal;
            const yearly: { year: number; principal: number; interest: number }[] = [];
            for (let y = 1; y <= years; y++) {
              let yrInt = 0;
              for (let m = 0; m < 12; m++) {
                const i = bal * mv;
                yrInt += i;
                bal = Math.max(0, bal - Math.max(0, result.pesosMonthly - i));
              }
              yearly.push({ year: y, principal: bal, interest: yrInt });
            }
            return yearly
              .filter((_, idx, arr) => arr.length <= 10 || idx % Math.ceil(arr.length / 8) === 0 || idx === arr.length - 1)
              .map((row) => ({ label: `Año ${row.year}`, principal: row.principal, interest: row.interest }));
          })()}
        />
      </div>
    </div>
  );
}

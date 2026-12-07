import { useState, useMemo, useEffect } from 'preact/hooks';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import BreakdownBar, { ComparisonBars } from '../charts/BreakdownBar';
import EvolutionChart from './EvolutionChart';

export default function CdtsCuentasCoCalculator() {
  const [amount, setAmount] = useState(10000000);
  const [days, setDays] = useState(180);
  const [cdtEa, setCdtEa] = useState(10.5);
  const [accountEa, setAccountEa] = useState(12.0);
  const [inflationEa, setInflationEa] = useState(5.5);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('monto')) setAmount(Number(params.get('monto')) || 10000000);
    if (params.get('dias')) setDays(Number(params.get('dias')) || 180);
    if (params.get('cdt')) setCdtEa(Number(params.get('cdt')) || 10.5);
    if (params.get('cuenta')) setAccountEa(Number(params.get('cuenta')) || 12.0);
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('monto', String(amount));
    url.searchParams.set('dias', String(days));
    url.searchParams.set('cdt', String(cdtEa));
    url.searchParams.set('cuenta', String(accountEa));
    window.history.replaceState({}, '', url.toString());
  }, [amount, days, cdtEa, accountEa]);

  const result = useMemo(() => {
    const years = days / 365;
    // CDT: retención en la fuente estándar 4% sobre rendimientos
    const cdtGross = amount * (Math.pow(1 + cdtEa / 100, years) - 1);
    const cdtTax = cdtGross * 0.04;
    const cdtNet = cdtGross - cdtTax;
    const cdtTotal = amount + cdtNet;

    // Cuenta rentable: retención en la fuente 7% sobre rendimientos
    const accGross = amount * (Math.pow(1 + accountEa / 100, years) - 1);
    const accTax = accGross * 0.07;
    const accNet = accGross - accTax;
    const accTotal = amount + accNet;

    const bestNet = Math.max(cdtNet, accNet);
    const bestTax = cdtNet >= accNet ? cdtTax : accTax;
    const winner = accNet > cdtNet ? 'Cuenta Rentable' : 'CDT Bancario';

    // Rendimiento real aproximado descontando inflación del periodo
    const infFactor = Math.pow(1 + inflationEa / 100, years) - 1;
    const bestRealGain = bestNet - amount * infFactor;
    const realEa = ((1 + (bestNet / amount) / years) / (1 + inflationEa / 100) - 1) * 100;

    return {
      cdtGross,
      cdtTax,
      cdtNet,
      cdtTotal,
      accGross,
      accTax,
      accNet,
      accTotal,
      bestNet,
      bestTax,
      winner,
      bestRealGain,
      realEa,
    };
  }, [amount, days, cdtEa, accountEa, inflationEa]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 space-y-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
            <label htmlFor="cdt-amount">Monto a invertir (COP)</label>
            <span className="text-[#0D9488] font-bold">{formatCurrency(amount)}</span>
          </div>
          <input
            id="cdt-amount"
            type="range"
            min={500000}
            max={200000000}
            step={500000}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full accent-[#0D9488]"
          />
          <div className="flex justify-between text-xs text-slate-400 mt-1">
            <span>$500.000</span>
            <span>$200.000.000</span>
          </div>
        </div>

        <div>
          <span className="block text-sm font-semibold text-slate-700 mb-2">Plazo de inversión</span>
          <div className="grid grid-cols-4 gap-2">
            {[90, 180, 360, 540].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDays(d)}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  days === d
                    ? 'bg-[#0D9488] text-white border-[#0D9488]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-400'
                }`}
              >
                {d} días
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="cdt-ea" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Tasa CDT (% E.A.) · Retefuente 4%
            </label>
            <input
              id="cdt-ea"
              type="number"
              min={1}
              max={25}
              step={0.1}
              value={cdtEa}
              onChange={(e) => setCdtEa(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
            />
          </div>
          <div>
            <label htmlFor="acc-ea" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Cuenta Rentable (% E.A.) · Retefuente 7%
            </label>
            <input
              id="acc-ea"
              type="number"
              min={1}
              max={25}
              step={0.1}
              value={accountEa}
              onChange={(e) => setAccountEa(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
            <label htmlFor="inf-ea">Inflación anual estimada (%)</label>
            <span className="text-amber-600 font-bold">{formatPercent(inflationEa)}</span>
          </div>
          <input
            id="inf-ea"
            type="range"
            min={2}
            max={12}
            step={0.1}
            value={inflationEa}
            onChange={(e) => setInflationEa(Number(e.target.value))}
            className="w-full accent-[#D97706]"
          />
        </div>

        {amount > 50000000 && (
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
            <strong>Nota Fogafín:</strong> El seguro de depósito de Fogafín cubre hasta <strong>$50.000.000 COP</strong> por entidad financiera. Si inviertes más, diversifica entre dos entidades vigiladas.
          </div>
        )}
      </div>

      <div
        data-result-panel="true"
        className="lg:col-span-6 bg-[#0B1528] text-white p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p data-primary-label="true" className="text-xs font-bold uppercase tracking-wider text-teal-300">
              Mejor ganancia neta ({result.winner})
            </p>
            <p data-primary-value="true" className="text-3xl sm:text-4xl font-extrabold tabular-nums text-white mt-1">
              {formatCurrency(result.bestNet)}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Después de retención en la fuente en {days} días
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30">
            Real: {formatPercent(result.realEa)}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-white/5 rounded-xl p-3.5 border border-white/10">
            <span className="text-xs text-slate-400 block">CDT Neto ({formatPercent(cdtEa)} E.A.)</span>
            <strong className="text-lg font-bold text-white tabular-nums">{formatCurrency(result.cdtNet)}</strong>
            <span className="text-[11px] text-slate-400 block mt-0.5">Retefuente 4%: {formatCurrency(result.cdtTax)}</span>
          </div>
          <div className="bg-white/5 rounded-xl p-3.5 border border-white/10">
            <span className="text-xs text-slate-400 block">Cuenta Rentable ({formatPercent(accountEa)} E.A.)</span>
            <strong className="text-lg font-bold text-teal-300 tabular-nums">{formatCurrency(result.accNet)}</strong>
            <span className="text-[11px] text-slate-400 block mt-0.5">Retefuente 7%: {formatCurrency(result.accTax)}</span>
          </div>
        </div>

        <BreakdownBar
          title="Composición del capital final (mejor opción)"
          segments={[
            { label: 'Capital inicial', value: amount, color: '#334155' },
            { label: 'Rendimiento neto', value: result.bestNet, color: '#0D9488' },
            { label: 'Retefuente DIAN', value: result.bestTax, color: '#D97706' },
          ]}
          formatValue={formatCurrency}
        />

        <ComparisonBars
          title="Comparativa neta en el bolsillo"
          items={[
            { label: 'CDT Bancario (neto)', value: result.cdtNet, color: '#0D9488' },
            { label: 'Cuenta Rentable (neto)', value: result.accNet, color: '#F59E0B' },
          ]}
          formatValue={formatCurrency}
        />
      </div>

      <div className="lg:col-span-12">
        <EvolutionChart
          title={`Proyección de crecimiento neto hasta ${days} días (${result.winner})`}
          principalLabel="Capital inicial"
          interestLabel="Ganancia neta"
          principalColor="#334155"
          interestColor="#0D9488"
          formatValue={formatCurrency}
          data={[1, 2, 3, 4, 5, 6].map((step) => {
            const d = Math.max(1, Math.round((days * step) / 6));
            const yr = d / 365;
            const rate = result.accNet > result.cdtNet ? accountEa : cdtEa;
            const taxRate = result.accNet > result.cdtNet ? 0.07 : 0.04;
            const gross = amount * (Math.pow(1 + rate / 100, yr) - 1);
            return {
              label: `${d} d`,
              principal: amount,
              interest: gross * (1 - taxRate),
            };
          })}
        />
      </div>
    </div>
  );
}

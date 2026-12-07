import { useState, useMemo } from 'preact/hooks';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import BreakdownBar from '../charts/BreakdownBar';
import EvolutionChart from './EvolutionChart';

export default function CompoundInterestCoCalculator() {
  const [initial, setInitial] = useState(5000000);
  const [monthly, setMonthly] = useState(500000);
  const [eaRate, setEaRate] = useState(11.0);
  const [years, setYears] = useState(10);

  const result = useMemo(() => {
    const months = years * 12;
    const mv = Math.pow(1 + eaRate / 100, 1 / 12) - 1;
    let balance = initial;
    for (let m = 0; m < months; m++) {
      balance = (balance + monthly) * (1 + mv);
    }
    const totalContributed = initial + monthly * months;
    const totalInterest = Math.max(0, balance - totalContributed);

    return {
      balance,
      totalContributed,
      totalInterest,
    };
  }, [initial, monthly, eaRate, years]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 space-y-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
            <label htmlFor="ci-init">Capital inicial (COP)</label>
            <span className="text-[#0D9488] font-bold">{formatCurrency(initial)}</span>
          </div>
          <input
            id="ci-init"
            type="range"
            min={0}
            max={100000000}
            step={500000}
            value={initial}
            onChange={(e) => setInitial(Number(e.target.value))}
            className="w-full accent-[#0D9488]"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
            <label htmlFor="ci-mon">Aporte mensual (COP)</label>
            <span className="text-[#0D9488] font-bold">{formatCurrency(monthly)}</span>
          </div>
          <input
            id="ci-mon"
            type="range"
            min={50000}
            max={10000000}
            step={50000}
            value={monthly}
            onChange={(e) => setMonthly(Number(e.target.value))}
            className="w-full accent-[#0D9488]"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="ci-ea" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Rentabilidad anual (% E.A.)
            </label>
            <input
              id="ci-ea"
              type="number"
              step={0.5}
              value={eaRate}
              onChange={(e) => setEaRate(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>
          <div>
            <label htmlFor="ci-yr" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Horizonte (años)
            </label>
            <input
              id="ci-yr"
              type="number"
              min={1}
              max={40}
              value={years}
              onChange={(e) => setYears(Number(e.target.value) || 1)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>
        </div>
      </div>

      <div
        data-result-panel="true"
        className="lg:col-span-6 bg-[#0B1528] text-white p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6"
      >
        <div className="border-b border-white/10 pb-5">
          <p data-primary-label="true" className="text-xs font-bold uppercase tracking-wider text-teal-300">
            Capital acumulado en {years} años ({formatPercent(eaRate)} E.A.)
          </p>
          <p data-primary-value="true" className="text-3xl sm:text-4xl font-extrabold tabular-nums text-white mt-1">
            {formatCurrency(result.balance)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-white/5 rounded-xl p-3.5 border border-white/10">
            <span className="text-xs text-slate-400 block">Total aportado de tu bolsillo</span>
            <strong className="text-lg font-bold text-white tabular-nums">{formatCurrency(result.totalContributed)}</strong>
          </div>
          <div className="bg-white/5 rounded-xl p-3.5 border border-white/10">
            <span className="text-xs text-slate-400 block">Interés compuesto ganado</span>
            <strong className="text-lg font-bold text-teal-300 tabular-nums">{formatCurrency(result.totalInterest)}</strong>
          </div>
        </div>

        <BreakdownBar
          title="Aportes vs. Rendimiento compuesto"
          segments={[
            { label: 'Total aportado', value: result.totalContributed, color: '#334155' },
            { label: 'Intereses generados', value: result.totalInterest, color: '#0D9488' },
          ]}
          formatValue={formatCurrency}
        />
      </div>

      <div className="lg:col-span-12">
        <EvolutionChart
          title={`Crecimiento del capital compuesto a ${years} años`}
          principalLabel="Total aportado"
          interestLabel="Interés ganado"
          principalColor="#334155"
          interestColor="#0D9488"
          formatValue={formatCurrency}
          data={(() => {
            const mv = Math.pow(1 + eaRate / 100, 1 / 12) - 1;
            let bal = initial;
            const yearly: { year: number; principal: number; interest: number }[] = [];
            for (let y = 1; y <= years; y++) {
              for (let m = 0; m < 12; m++) {
                bal = (bal + monthly) * (1 + mv);
              }
              const contrib = initial + monthly * 12 * y;
              yearly.push({ year: y, principal: contrib, interest: Math.max(0, bal - contrib) });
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

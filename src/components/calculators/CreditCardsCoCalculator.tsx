import { useState, useMemo } from 'preact/hooks';
import { formatCurrency } from '../../utils/formatters';
import BreakdownBar from '../charts/BreakdownBar';

export default function CreditCardsCoCalculator() {
  const [monthlySpend, setMonthlySpend] = useState(2500000);
  const [annualFeeSaved, setAnnualFeeSaved] = useState(420000);
  const [cashbackPct, setCashbackPct] = useState(1.5);

  const result = useMemo(() => {
    const annualSpend = monthlySpend * 12;
    const annualCashback = annualSpend * (cashbackPct / 100);
    const totalAnnualBenefit = annualCashback + annualFeeSaved;
    const monthlyBenefit = totalAnnualBenefit / 12;

    return {
      annualSpend,
      annualCashback,
      totalAnnualBenefit,
      monthlyBenefit,
    };
  }, [monthlySpend, annualFeeSaved, cashbackPct]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 space-y-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
            <label htmlFor="cc-spend">Gasto mensual con tarjeta (COP)</label>
            <span className="text-[#0D9488] font-bold">{formatCurrency(monthlySpend)}</span>
          </div>
          <input
            id="cc-spend"
            type="range"
            min={300000}
            max={15000000}
            step={100000}
            value={monthlySpend}
            onChange={(e) => setMonthlySpend(Number(e.target.value))}
            className="w-full accent-[#0D9488]"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
            <label htmlFor="cc-fee">Cuota de manejo evitada al año (COP)</label>
            <span className="text-[#0B1528] font-bold">{formatCurrency(annualFeeSaved)}</span>
          </div>
          <input
            id="cc-fee"
            type="range"
            min={0}
            max={720000}
            step={30000}
            value={annualFeeSaved}
            onChange={(e) => setAnnualFeeSaved(Number(e.target.value))}
            className="w-full accent-[#D97706]"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
            <label htmlFor="cc-cb">Cashback o puntos efectivos (%)</label>
            <span className="text-[#0D9488] font-bold">{cashbackPct.toFixed(1)}%</span>
          </div>
          <input
            id="cc-cb"
            type="range"
            min={0}
            max={5}
            step={0.5}
            value={cashbackPct}
            onChange={(e) => setCashbackPct(Number(e.target.value))}
            className="w-full accent-[#0D9488]"
          />
        </div>

        <p className="text-xs text-slate-500 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
          Tip FocoFinanciero: Paga siempre a <strong>1 cuota sin intereses</strong>. Diferir compras a varias cuotas en Colombia puede acercarte a la tasa de usura vigente de la SFC y anular cualquier cashback.
        </p>
      </div>

      <div
        data-result-panel="true"
        className="lg:col-span-6 bg-[#0B1528] text-white p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6"
      >
        <div className="border-b border-white/10 pb-5">
          <p data-primary-label="true" className="text-xs font-bold uppercase tracking-wider text-teal-300">
            Beneficio total anual (1 cuota sin cuota de manejo)
          </p>
          <p data-primary-value="true" className="text-3xl sm:text-4xl font-extrabold tabular-nums text-white mt-1">
            {formatCurrency(result.totalAnnualBenefit)}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Equivalente a {formatCurrency(result.monthlyBenefit)} / mes de ahorro neto
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-white/5 rounded-xl p-3.5 border border-white/10">
            <span className="text-xs text-slate-400 block">Cashback anual generado</span>
            <strong className="text-lg font-bold text-teal-300 tabular-nums">{formatCurrency(result.annualCashback)}</strong>
          </div>
          <div className="bg-white/5 rounded-xl p-3.5 border border-white/10">
            <span className="text-xs text-slate-400 block">Ahorro cuota de manejo</span>
            <strong className="text-lg font-bold text-amber-300 tabular-nums">{formatCurrency(annualFeeSaved)}</strong>
          </div>
        </div>

        <BreakdownBar
          title="Origen de tu ahorro anual"
          segments={[
            { label: 'Cashback generado', value: result.annualCashback, color: '#0D9488' },
            { label: 'Cuota de manejo $0', value: annualFeeSaved, color: '#D97706' },
          ]}
          formatValue={formatCurrency}
        />
      </div>
    </div>
  );
}

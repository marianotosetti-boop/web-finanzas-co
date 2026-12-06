import React, { useState, useMemo } from 'react';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import BreakdownBar, { ComparisonBars } from '../charts/BreakdownBar';

export default function LibreInversionCoCalculator() {
  const [amount, setAmount] = useState(20000000);
  const [months, setMonths] = useState(36);
  const [currentEa, setCurrentEa] = useState(24.5);
  const [buyoutEa, setBuyoutEa] = useState(16.5);

  const result = useMemo(() => {
    const calcLoan = (ea: number) => {
      const mv = Math.pow(1 + ea / 100, 1 / 12) - 1;
      const monthly = mv > 0 ? (amount * mv * Math.pow(1 + mv, months)) / (Math.pow(1 + mv, months) - 1) : amount / months;
      const total = monthly * months;
      const interest = Math.max(0, total - amount);
      return { mv: mv * 100, monthly, total, interest };
    };

    const current = calcLoan(currentEa);
    const buyout = calcLoan(buyoutEa);
    const savings = Math.max(0, current.total - buyout.total);

    return { current, buyout, savings };
  }, [amount, months, currentEa, buyoutEa]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 space-y-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
            <label htmlFor="loan-amt">Monto del crédito (COP)</label>
            <span className="text-[#0D9488] font-bold">{formatCurrency(amount)}</span>
          </div>
          <input
            id="loan-amt"
            type="range"
            min={2000000}
            max={150000000}
            step={1000000}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full accent-[#0D9488]"
          />
        </div>

        <div>
          <span className="block text-sm font-semibold text-slate-700 mb-2">Plazo en meses</span>
          <div className="grid grid-cols-4 gap-2">
            {[12, 24, 36, 60].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMonths(m)}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  months === m
                    ? 'bg-[#0D9488] text-white border-[#0D9488]'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                {m} meses
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="curr-ea" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Tasa Libre Inversión (% E.A.)
            </label>
            <input
              id="curr-ea"
              type="number"
              step={0.1}
              value={currentEa}
              onChange={(e) => setCurrentEa(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
            <span className="text-[11px] text-slate-500 mt-1 block">Equivale a {formatPercent(result.current.mv)} M.V.</span>
          </div>
          <div>
            <label htmlFor="buy-ea" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Oferta Compra de Cartera (% E.A.)
            </label>
            <input
              id="buy-ea"
              type="number"
              step={0.1}
              value={buyoutEa}
              onChange={(e) => setBuyoutEa(Number(e.target.value) || 0)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
            <span className="text-[11px] text-slate-500 mt-1 block">Equivale a {formatPercent(result.buyout.mv)} M.V.</span>
          </div>
        </div>
      </div>

      <div
        data-result-panel="true"
        className="lg:col-span-6 bg-[#0B1528] text-white p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6"
      >
        <div className="border-b border-white/10 pb-5">
          <p data-primary-label="true" className="text-xs font-bold uppercase tracking-wider text-teal-300">
            Cuota mensual estimada ({formatPercent(currentEa)} E.A.)
          </p>
          <p data-primary-value="true" className="text-3xl sm:text-4xl font-extrabold tabular-nums text-white mt-1">
            {formatCurrency(result.current.monthly)}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Ahorro potencial con compra de cartera: <strong className="text-teal-300">{formatCurrency(result.savings)}</strong>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-white/5 rounded-xl p-3.5 border border-white/10">
            <span className="text-xs text-slate-400 block">Total intereses crédito actual</span>
            <strong className="text-lg font-bold text-amber-300 tabular-nums">{formatCurrency(result.current.interest)}</strong>
          </div>
          <div className="bg-white/5 rounded-xl p-3.5 border border-white/10">
            <span className="text-xs text-slate-400 block">Nueva cuota compra cartera</span>
            <strong className="text-lg font-bold text-teal-300 tabular-nums">{formatCurrency(result.buyout.monthly)}</strong>
          </div>
        </div>

        <BreakdownBar
          title="Capital vs. Intereses del crédito actual"
          segments={[
            { label: 'Capital solicitado', value: amount, color: '#0D9488' },
            { label: 'Intereses totales', value: result.current.interest, color: '#D97706' },
          ]}
          formatValue={formatCurrency}
        />

        <ComparisonBars
          title="Costo total: Crédito actual vs. Compra de cartera"
          items={[
            { label: 'Crédito actual', value: result.current.total, color: '#F59E0B' },
            { label: 'Con compra de cartera', value: result.buyout.total, color: '#0D9488' },
          ]}
          formatValue={formatCurrency}
        />
      </div>
    </div>
  );
}

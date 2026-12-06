import { useState, useMemo } from 'preact/hooks';
import { formatCurrency } from '../../utils/formatters';
import BreakdownBar from '../charts/BreakdownBar';

const SMMLV_REF = 1423500;
const AUX_TRANSPORTE_REF = 200000;

export default function SalaryLiquidacionCoCalculator() {
  const [grossSalary, setGrossSalary] = useState(3500000);
  const [workedDays, setWorkedDays] = useState(360);
  const [includeTransport, setIncludeTransport] = useState(true);

  const result = useMemo(() => {
    const salud = grossSalary * 0.04;
    const pension = grossSalary * 0.04;
    // Fondo de Solidaridad Pensional: desde 4 SMMLV (1% base)
    const fsp = grossSalary >= SMMLV_REF * 4 ? grossSalary * 0.01 : 0;
    const auxTrans = includeTransport && grossSalary <= SMMLV_REF * 2 ? AUX_TRANSPORTE_REF : 0;

    const totalDeductions = salud + pension + fsp;
    const netSalary = Math.max(0, grossSalary - totalDeductions + auxTrans);

    // Base prestaciones sociales (incluye auxilio de transporte si aplica)
    const basePrestaciones = grossSalary + auxTrans;
    const cesantias = (basePrestaciones * workedDays) / 360;
    const interesesCesantias = (cesantias * workedDays * 0.12) / 360;
    const prima = (basePrestaciones * Math.min(workedDays, 180)) / 360;
    const vacaciones = (grossSalary * workedDays) / 720;
    const totalLiquidacion = cesantias + interesesCesantias + prima + vacaciones;

    return {
      salud,
      pension,
      fsp,
      auxTrans,
      totalDeductions,
      netSalary,
      cesantias,
      interesesCesantias,
      prima,
      vacaciones,
      totalLiquidacion,
    };
  }, [grossSalary, workedDays, includeTransport]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 space-y-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
            <label htmlFor="sal-gross">Salario mensual bruto (COP)</label>
            <span className="text-[#0D9488] font-bold">{formatCurrency(grossSalary)}</span>
          </div>
          <input
            id="sal-gross"
            type="range"
            min={1423500}
            max={25000000}
            step={100000}
            value={grossSalary}
            onChange={(e) => setGrossSalary(Number(e.target.value))}
            className="w-full accent-[#0D9488]"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm font-semibold text-slate-700 mb-2">
            <label htmlFor="worked-days">Días laborados para liquidación</label>
            <span className="text-[#0B1528] font-bold">{workedDays} días</span>
          </div>
          <input
            id="worked-days"
            type="range"
            min={30}
            max={1080}
            step={15}
            value={workedDays}
            onChange={(e) => setWorkedDays(Number(e.target.value))}
            className="w-full accent-[#D97706]"
          />
        </div>

        <label className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer text-xs font-semibold text-slate-700">
          <input
            type="checkbox"
            checked={includeTransport}
            onChange={(e) => setIncludeTransport(e.target.checked)}
            className="w-4 h-4 accent-[#0D9488]"
          />
          Incluir Auxilio de Transporte (aplica hasta 2 SMMLV)
        </label>

        <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div>
            <span className="text-slate-500 block">Cesantías estimadas</span>
            <strong className="text-slate-900 font-bold">{formatCurrency(result.cesantias)}</strong>
          </div>
          <div>
            <span className="text-slate-500 block">Intereses cesantías (12%)</span>
            <strong className="text-slate-900 font-bold">{formatCurrency(result.interesesCesantias)}</strong>
          </div>
          <div>
            <span className="text-slate-500 block">Prima proporcional (semestre)</span>
            <strong className="text-slate-900 font-bold">{formatCurrency(result.prima)}</strong>
          </div>
          <div>
            <span className="text-slate-500 block">Vacaciones proporcionales</span>
            <strong className="text-slate-900 font-bold">{formatCurrency(result.vacaciones)}</strong>
          </div>
        </div>
      </div>

      <div
        data-result-panel="true"
        className="lg:col-span-6 bg-[#0B1528] text-white p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6"
      >
        <div className="border-b border-white/10 pb-5">
          <p data-primary-label="true" className="text-xs font-bold uppercase tracking-wider text-teal-300">
            Salario neto mensual en Colombia
          </p>
          <p data-primary-value="true" className="text-3xl sm:text-4xl font-extrabold tabular-nums text-white mt-1">
            {formatCurrency(result.netSalary)}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Descuentos obligatorios: Salud 4% + Pensión 4%{result.fsp > 0 ? ' + FSP 1%' : ''}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-white/5 rounded-xl p-3.5 border border-white/10">
            <span className="text-xs text-slate-400 block">Liquidación total estimada</span>
            <strong className="text-lg font-bold text-teal-300 tabular-nums">{formatCurrency(result.totalLiquidacion)}</strong>
            <span className="text-[11px] text-slate-400 block mt-0.5">Por {workedDays} días sin indemnización</span>
          </div>
          <div className="bg-white/5 rounded-xl p-3.5 border border-white/10">
            <span className="text-xs text-slate-400 block">Aportes del trabajador</span>
            <strong className="text-lg font-bold text-amber-300 tabular-nums">{formatCurrency(result.totalDeductions)}</strong>
            <span className="text-[11px] text-slate-400 block mt-0.5">Aux. transporte: {formatCurrency(result.auxTrans)}</span>
          </div>
        </div>

        <BreakdownBar
          title="Distribución mensual del salario"
          segments={[
            { label: 'Salario neto', value: result.netSalary, color: '#0D9488' },
            { label: 'Salud y Pensión (8%)', value: result.salud + result.pension, color: '#D97706' },
            { label: 'Fondo Solidaridad', value: result.fsp, color: '#64748B' },
          ]}
          formatValue={formatCurrency}
        />
      </div>
    </div>
  );
}

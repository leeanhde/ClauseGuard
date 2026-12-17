import type { RiskLevel } from '../../shared/types.ts';

interface RiskScoreGaugeProps {
  score: number;
  riskLevel: RiskLevel;
}

const LEVEL_STYLES: Record<
  RiskLevel,
  { stroke: string; badge: string; label: string; text: string }
> = {
  CRITICAL: {
    stroke: '#DC2626',
    badge: 'bg-red-50 text-red-800 border-red-200',
    text: 'text-red-700',
    label: 'Critical Risk',
  },
  HIGH: {
    stroke: '#DC2626',
    badge: 'bg-red-50 text-red-800 border-red-200',
    text: 'text-red-700',
    label: 'High Risk',
  },
  MODERATE: {
    stroke: '#D97706',
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    text: 'text-amber-700',
    label: 'Moderate Risk',
  },
  LOW: {
    stroke: '#059669',
    badge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    text: 'text-emerald-700',
    label: 'Low Risk',
  },
};

export function RiskScoreGauge({ score, riskLevel }: RiskScoreGaugeProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clamped / 100) * circumference;
  const style = LEVEL_STYLES[riskLevel] ?? LEVEL_STYLES.MODERATE;

  return (
    <div className="flex flex-col items-center justify-center shrink-0">
      <div className="relative w-32 h-32 flex items-center justify-center">
        <svg className="w-32 h-32 -rotate-90" viewBox="0 0 128 128" aria-hidden="true">
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="10"
          />
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke={style.stroke}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-extrabold tracking-tight text-slate-900 font-mono tabular-nums">
            {clamped}
          </span>
          <span className="text-[11px] font-medium text-slate-500">out of 100</span>
        </div>
      </div>
      <span
        className={`mt-2 inline-flex items-center px-2.5 py-0.5 text-xs font-semibold border rounded-md ${style.badge}`}
      >
        {style.label}
      </span>
    </div>
  );
}

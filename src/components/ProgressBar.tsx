interface Props {
  value: number;
  max?: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function ProgressBar({ value, max = 100, label, size = 'md', className }: Props) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const height = size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-3' : 'h-2';
  return (
    <div className={`w-full ${className || ''}`}>
      {label && (
        <div className="mb-1 flex justify-between text-sm">
          <span className="text-slate-600 dark:text-slate-400">{label}</span>
          <span className="font-medium text-slate-900 dark:text-white">{Math.round(pct)}%</span>
        </div>
      )}
      <div className={`progress-bar ${height}`} role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label={label || 'Progresso'}>
        <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

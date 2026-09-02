import AnimatedCounter from './ui/AnimatedCounter';

interface StatCardProps {
  label: string;
  amount: number;
  change: number;
  isPositive: boolean;
  color: string;
  onClick?: () => void;
}

export function StatCard({ label, amount, change, isPositive, color, onClick }: StatCardProps) {
  const content = (
    <>
      <p className="text-[#8B8B8B] text-sm font-normal mb-2">{label}</p>
      <p className="text-2xl font-thin text-[#636363] mb-2">
        R
        <AnimatedCounter
          to={Math.round(amount)}
          format={(n) => n.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          className="inline"
        />
      </p>
      <div className="flex items-center gap-1">
        <div
          className={`w-2 h-2 rounded-full`}
          style={{ backgroundColor: color }}
        />
        <span className={`text-xs ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {isPositive ? '+' : ''}{change}%
        </span>
        <span className="text-xs text-[#8B8B8B] ml-1">vs last month</span>
      </div>
    </>
  );

  if (onClick) {
    return (
      <button
        onClick={onClick}
        className="bg-white rounded-xl p-5 border border-border hover:border-[#662E91] hover:shadow-md transition-all text-left w-full"
      >
        {content}
      </button>
    );
  }

  return (
    <div className="bg-white rounded-xl p-5 border border-border">
      {content}
    </div>
  );
}

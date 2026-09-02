import AnimatedCounter from './ui/AnimatedCounter';

interface TransactionItemProps {
  name: string;
  type: string;
  date: string;
  amount: number;
  isDebit: boolean;
}

export function TransactionItem({ name, type, date, amount, isDebit }: TransactionItemProps) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-border last:border-0">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#F0EAF4] dark:bg-[#11204a] flex items-center justify-center">
          <span className="text-[#662E91] dark:text-[#7c86ff] font-thin text-sm">{name.charAt(0)}</span>
        </div>
        <div>
          <p className="text-[#636363] dark:text-[#F8FAFC] font-thin text-sm">{name}</p>
          <p className="text-[#8B8B8B] dark:text-[#CBD5E1] text-xs font-normal">{type}</p>
        </div>
      </div>
      <div className="text-right">
        <p className={`font-thin text-sm ${isDebit ? 'text-red-600' : 'text-green-600'}`}>
          {isDebit ? '-' : '+'}R
          <AnimatedCounter to={Math.round(amount)} format={(n) => n.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} className="inline" />
        </p>
        <p className="text-[#8B8B8B] text-xs font-normal">{date}</p>
      </div>
    </div>
  );
}

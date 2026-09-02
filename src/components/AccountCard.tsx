import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import AnimatedCounter from './ui/AnimatedCounter';

interface AccountCardProps {
  accountType: string;
  accountNumber: string;
  balance: number;
  change: number;
  isPositive: boolean;
  onClick?: () => void;
  backgroundImage?: string;
}

export function AccountCard({ accountType, accountNumber, balance, change, isPositive, onClick, backgroundImage }: AccountCardProps) {
  return (
    <button
      onClick={onClick}
      className="relative overflow-hidden bg-gradient-to-br from-[#662E91] to-[#8B4DB8] rounded-2xl p-6 text-white min-h-[160px] flex flex-col justify-between shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer w-full text-left"
    >
      {/* Background Image with Purple Overlay */}
      {backgroundImage && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#662E91]/80 to-[#8B4DB8]/80" />
        </>
      )}

      {/* Content */}
      <div className="relative z-10">
        <p className="text-white/90 text-sm font-light mb-1">{accountType}</p>
        <p className="text-2xl font-thin mb-3">
          R
          <AnimatedCounter to={Math.round(balance)} format={(n) => n.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} className="inline" />
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between">
        <p className="text-white/80 text-xs font-light">{accountNumber}</p>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full ${isPositive ? 'bg-green-500/30' : 'bg-red-500/30'}`}>
          {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          <span className="text-xs font-thin">{isPositive ? '+' : ''}{change}%</span>
        </div>
      </div>
    </button>
  );
}

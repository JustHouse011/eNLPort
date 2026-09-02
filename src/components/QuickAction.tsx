import { LucideIcon } from 'lucide-react';

interface QuickActionProps {
  icon: LucideIcon;
  label: string;
  onClick?: () => void;
}

export function QuickAction({ icon: Icon, label, onClick }: QuickActionProps) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center gap-3 p-4 bg-white dark:bg-[#071226] rounded-xl border border-border dark:border-[#243764] hover:border-[#662E91] dark:hover:border-[#7c86ff] hover:bg-[#F0EAF4] dark:hover:bg-[#22325c] transition-all"
    >
      <div className="w-12 h-12 rounded-full bg-[#F0EAF4] dark:bg-[#11204a] flex items-center justify-center">
        <Icon className="w-6 h-6 text-[#662E91] dark:text-[#7c86ff]" />
      </div>
      <span className="text-xs font-thin text-[#636363] dark:text-[#E5E7EB] text-center">{label}</span>
    </button>
  );
}

import { useState, useRef, useEffect } from 'react';
import { MoreHorizontal } from 'lucide-react';

interface DropdownOption {
  label: string;
  onClick: () => void;
}

interface AccountActionDropdownProps {
  label: string;
  options: DropdownOption[];
  variant?: 'default' | 'primary';
}

export function AccountActionDropdown({ label, options, variant = 'default' }: AccountActionDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const buttonClasses = variant === 'primary'
    ? 'px-4 py-2 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors flex items-center gap-1'
    : 'px-4 py-2 bg-[#F0EAF4] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#E5D9F2] transition-colors flex items-center gap-1';

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={buttonClasses}
      >
        {label}
        <MoreHorizontal className="w-3 h-3" />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 max-w-[90vw] sm:w-64 w-full bg-white rounded-xl shadow-lg border border-border z-50 overflow-hidden">
          <div className="py-2">
            {options.map((option, index) => (
              <button
                key={index}
                onClick={() => {
                  option.onClick();
                  setIsOpen(false);
                }}
                className="w-full px-4 py-3 text-left text-sm font-thin text-[#636363] hover:bg-[#F0EAF4] transition-colors"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

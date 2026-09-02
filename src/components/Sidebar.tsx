import { useState } from 'react';
import { Home, CreditCard, User, Wallet, ArrowLeftRight, LogOut, ShoppingBag, Send, Menu, X, FileText, Settings, Target, MessageSquare } from 'lucide-react';
import { useCustomization } from '../app/context/CustomizationContext';
import logoSvg from '../imports/new_logo_full_colour.svg';
import crestImage from '../imports/New_crest.png';

interface SidebarProps {
  activeItem: string;
  onItemClick: (item: string) => void;
  onLogout?: () => void;
}

export function Sidebar({ activeItem, onItemClick, onLogout }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const { settings } = useCustomization();
  const RIcon = () => (
    <div className="w-5 h-5 flex items-center justify-center font-bold text-base">
      R
    </div>
  );

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'accounts', label: 'Accounts', icon: Wallet },
    { id: 'transactions', label: 'Transactions', icon: FileText },
    { id: 'cards', label: 'Cards', icon: CreditCard },
    { id: 'payments', label: 'Payments', icon: RIcon },
    { id: 'transfer', label: 'Transfer', icon: ArrowLeftRight },
    { id: 'buy', label: 'Buy', icon: ShoppingBag },
    { id: 'send', label: 'Send', icon: Send },
    { id: 'assistant', label: 'eNL Assistant', icon: MessageSquare },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'statements', label: 'View Statements', icon: FileText },
    { id: 'settings', label: 'Account Settings', icon: Settings },
    { id: 'my-profile', label: 'My Profile', icon: User },
  ];

  const handleItemClick = (id: string) => {
    onItemClick(id);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="md:hidden fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-3 bg-[#662E91] text-white rounded-full shadow-lg hover:bg-[#7d3aaa] transition-colors"
          title={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 bg-black/50 z-30" onClick={() => setIsOpen(false)}>
          <div className="fixed left-0 top-0 bottom-0 max-w-[95%] sm:w-64 bg-white dark:bg-[#0f1a3a] shadow-lg flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="p-4 border-b border-border">
              <img src={logoSvg} alt="eNL Mutual Bank" className="h-8" />
            </div>

            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleItemClick(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      activeItem === item.id
                        ? 'bg-[#662E91] text-white'
                        : 'text-[#636363] dark:text-[#E5E7EB] hover:bg-[#F0EAF4] dark:hover:bg-[#22325c]'
                    }`}
                  >
                    <Icon className="w-5 h-5 text-current" />
                    <span className="font-thin text-sm">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="p-4 border-t border-border">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onLogout?.();
                }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[#636363] dark:text-[#E5E7EB] hover:bg-[#F0EAF4] dark:hover:bg-[#22325c] transition-colors"
              >
                <LogOut className="w-5 h-5 text-current" />
                <span className="font-thin text-sm">Log Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <div className={`hidden md:flex ${isCollapsed ? 'w-20' : 'w-64'} bg-white dark:bg-[#0d1940] min-h-screen ${
        settings.sidebarPosition === 'right' ? 'border-l border-border' : 'border-r border-border'
      } flex-col transition-all duration-300`}>
        <div className="p-6 border-b border-border flex items-center justify-between">
          {!isCollapsed && <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className={`p-2 hover:bg-[#F0EAF4] dark:hover:bg-[#22325c] rounded-lg transition-colors ${isCollapsed ? 'mx-auto' : ''}`}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <Menu className="w-5 h-5 text-[#636363] dark:text-[#E5E7EB]" /> : <X className="w-5 h-5 text-[#636363] dark:text-[#E5E7EB]" />}
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeItem === item.id
                    ? 'bg-[#662E91] text-white'
                    : 'text-[#636363] dark:text-[#E5E7EB] hover:bg-[#F0EAF4] dark:hover:bg-[#22325c]'
                } ${isCollapsed ? 'justify-center' : ''}`}
                title={isCollapsed ? item.label : ''}
              >
                <Icon className="w-5 h-5 text-current" />
                {!isCollapsed && <span className="font-thin">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {!isCollapsed && (
          <div className="relative overflow-hidden h-64 flex items-center justify-center">
            <img src={crestImage} alt="eNL Mutual Bank Crest" className="h-full w-auto object-contain opacity-90 mx-auto" />
          </div>
        )}

        <div className="p-4 border-t border-border">
          <button
            onClick={onLogout}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[#636363] dark:text-[#E5E7EB] hover:bg-[#F0EAF4] dark:hover:bg-[#22325c] transition-colors ${isCollapsed ? 'justify-center' : ''}`}
            title={isCollapsed ? 'Log Out' : ''}
          >
            <LogOut className="w-5 h-5 text-current" />
            {!isCollapsed && <span className="font-thin">Log Out</span>}
          </button>
        </div>
      </div>
    </>
  );
}

import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, Outlet } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Bell, Lightbulb, MessageSquare, User } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { UniversalSearch } from './UniversalSearch';
import { CustomizationPanel } from './CustomizationPanel';
import { useCustomization } from '../app/context/CustomizationContext';
import { useDashboardWidgets } from '../app/hooks/useDashboardWidgets';
import { applyCustomizationStyles } from '../app/utils/customizationStyles';
import { useAuth } from '../app/context/AuthContext';
import { PageTransition } from './ui/PageTransition';

const routeConfig: Record<string, { title: string; breadcrumb: string; subtitle?: string }> = {
  '/home': {
    title: 'Dashboard',
    breadcrumb: 'Home',
    subtitle: "Welcome back! Here's what's happening with your accounts today.",
  },
  '/accounts': { title: 'Bank Accounts', breadcrumb: 'Home / Bank Accounts' },
  '/cards': { title: 'Cards', breadcrumb: 'Home / Cards' },
  '/payments': { title: 'Payments', breadcrumb: 'Home / Payments' },
  '/buy': { title: 'Buy', breadcrumb: 'Home / Buy' },
  '/transactions': { title: 'Transactions', breadcrumb: 'Home / Transactions' },
  '/transfer': { title: 'Transfer', breadcrumb: 'Home / Transfer' },
  '/send': { title: 'Send Money', breadcrumb: 'Home / Send Money' },
  '/assistant': { title: 'eNL Assistant', breadcrumb: 'Home / eNL Assistant' },
  '/ai-insights': { title: 'AI Insights', breadcrumb: 'Home / AI Insights' },
  '/ai-spending': { title: 'AI Spending', breadcrumb: 'Home / AI Spending' },
  '/ai-afford': { title: 'Affordability', breadcrumb: 'Home / Affordability' },
  '/ai-subscriptions': { title: 'Subscriptions', breadcrumb: 'Home / Subscriptions' },
  '/statements': { title: 'Statements', breadcrumb: 'Home / Statements' },
  '/settings': { title: 'Account Settings', breadcrumb: 'Home / Settings' },
  '/profile': { title: 'My Profile', breadcrumb: 'Home / My Profile' },
  '/goals': { title: 'Goals', breadcrumb: 'Home / Goals' },
};

const routeItemMap: Record<string, string> = {
  home: '/home',
  accounts: '/accounts',
  cards: '/cards',
  payments: '/payments',
  buy: '/buy',
  transactions: '/transactions',
  transfer: '/transfer',
  send: '/send',
  assistant: '/assistant',
  'ai-insights': '/ai-insights',
  'ai-spending': '/ai-spending',
  'ai-afford': '/ai-afford',
  'ai-subscriptions': '/ai-subscriptions',
  statements: '/statements',
  settings: '/settings',
  'my-profile': '/profile',
  goals: '/goals',
};

function getActiveItem(pathname: string) {
  return Object.entries(routeItemMap).find(([, path]) => path === pathname)?.[0] ?? 'home';
}

const notifications = [
  { id: '1', title: 'R2,500 received', message: 'Incoming transfer from Nthabeleng Likotsi', time: '12 Dec 2025', category: 'Transfer' },
  { id: '2', title: 'R850 paid', message: 'Payment to Kamogelo Dlamini processed', time: '11 Dec 2025', category: 'Bill' },
  { id: '3', title: 'Card purchase', message: 'R320.50 spent at Trendmart', time: '08 Dec 2025', category: 'Card' },
  { id: '4', title: 'Account update', message: 'iMbewu Account balance now R8,000.00', time: '07 Dec 2025', category: 'Account' },
];

const beneficiaries = [
  { name: 'Nthabeleng Likotsi', initials: 'NL' },
  { name: 'Kamogelo Dlamini', initials: 'KD' },
  { name: 'Fundile Ntuli', initials: 'FN' },
  { name: 'Thabo Mthembu', initials: 'TM' },
  { name: 'Phindile Khumalo', initials: 'PK' },
];

const transactions = [
  { name: 'Nthabeleng Likotsi', type: 'Incoming Transfer', date: '12 Dec 2025', amount: 2500.0, isDebit: false },
  { name: 'Kamogelo Dlamini', type: 'PayShap', date: '11 Dec 2025', amount: 850.0, isDebit: true },
  { name: 'Fundile Ntuli', type: 'Beneficiary Payment', date: '10 Dec 2025', amount: 1200.0, isDebit: true },
  { name: 'Thabo Mthembu', type: 'Incoming Transfer', date: '09 Dec 2025', amount: 450.0, isDebit: false },
  { name: 'Phindile Khumalo', type: 'Card Purchase', date: '08 Dec 2025', amount: 320.5, isDebit: true },
];

export function DashboardLayout() {
  const { settings } = useCustomization();
  const { widgets, toggleWidget, resetWidgets } = useDashboardWidgets();
  const [showNotifications, setShowNotifications] = useState(false);
  const [isCustomizationOpen, setIsCustomizationOpen] = useState(false);
  const notificationsRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const activeItem = getActiveItem(location.pathname);
  const currentPage = routeConfig[location.pathname] ?? routeConfig['/home'];
  const isHomePage = location.pathname === '/home';
  const unreadCount = notifications.length;

  useEffect(() => {
    applyCustomizationStyles(settings);
  }, [settings]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navigateTo = (item: string) => {
    const path = routeItemMap[item] ?? '/home';
    navigate(path);
  };

  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div
      className="flex min-h-screen relative"
      style={{
        flexDirection: settings.sidebarPosition === 'right' ? 'row-reverse' : 'row',
        backgroundColor: settings.darkMode ? 'var(--background)' : '#F8F9FA',
      }}
    >
      <Sidebar activeItem={activeItem} onItemClick={navigateTo} onLogout={handleLogout} />

      <div className="flex-1 overflow-y-auto overflow-x-hidden min-w-0">
        <div className="bg-white dark:bg-[#071226] border-b border-border dark:border-[#243764] px-4 md:px-8 py-4 flex flex-col md:flex-row md:items-center md:justify-between sticky top-0 z-10 gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-xl md:text-2xl font-normal text-[#636363] dark:text-[#F8FAFC]">
              {isHomePage ? (
                <>
                  Good afternoon, <span className="text-[#662E91] dark:text-[#7c86ff] font-normal">Bongani</span>
                </>
              ) : (
                currentPage.title
              )}
            </h1>
            <p className="text-xs md:text-sm text-[#8B8B8B] font-normal mt-1">
              {isHomePage ? currentPage.subtitle : currentPage.breadcrumb}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <UniversalSearch transactions={transactions} beneficiaries={beneficiaries} onNavigate={navigateTo} />
            <button
              onClick={() => setIsCustomizationOpen(true)}
              className="p-2 hover:bg-[#F0EAF4] dark:hover:bg-[#11204a] rounded-lg transition-colors"
              title="Accessibility settings"
            >
              <Lightbulb className="w-5 h-5 text-[#636363] dark:text-[#E5E7EB]" />
            </button>
            <div className="relative" ref={notificationsRef}>
              <button
                onClick={() => setShowNotifications((prev) => !prev)}
                className="p-2 hover:bg-[#F0EAF4] dark:hover:bg-[#11204a] rounded-lg transition-colors relative"
                title="Notifications"
              >
                <Bell className="w-5 h-5 text-[#636363] dark:text-[#E5E7EB]" />
                {settings.showNotificationBadge && unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[1.25rem] h-5 rounded-full bg-[#662E91] px-1.5 text-[10px] font-semibold text-white flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
              {showNotifications && (
                <div className="absolute right-0 mt-2 max-w-[90vw] w-80 bg-white dark:bg-[#0f1a3a] border border-[#EDE9FE] dark:border-[#243764] rounded-3xl shadow-2xl overflow-hidden z-20">
                  <div className="bg-[#F4EBFC] dark:bg-[#11204a] px-4 py-3 border-b border-[#EDE9FE] dark:border-[#243764]">
                    <p className="text-sm font-normal text-[#636363] dark:text-[#F8FAFC]">Notifications</p>
                    <p className="text-xs text-[#8B8B8B] dark:text-[#E5E7EB]">Latest bank activity and alerts</p>
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {!settings.notificationsEnabled ? (
                      <div className="px-4 py-4 text-sm text-[#636363] dark:text-[#E5E7EB]">
                        Notifications are turned off. Enable them in Preferences to receive alerts.
                      </div>
                    ) : (
                      notifications.map((notification) => (
                        <div key={notification.id} className="px-4 py-3 hover:bg-[#F4EBFC] dark:hover:bg-[#22325c] transition-colors border-b last:border-b-0 border-[#EDE9FE] dark:border-[#243764] cursor-pointer">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-sm font-semibold text-[#363636] dark:text-[#F8FAFC]">{notification.title}</p>
                              <p className="text-xs text-[#6B7280] dark:text-[#E5E7EB] mt-1">{notification.message}</p>
                            </div>
                            <span className="text-[11px] bg-[#EDE9FE] dark:bg-[#243764] text-[#662E91] dark:text-[#7c86ff] rounded-full px-2 py-1 uppercase font-semibold">{notification.category}</span>
                          </div>
                          <p className="text-[11px] text-[#9CA3AF] dark:text-[#CBD5E1] mt-2">{notification.time}</p>
                        </div>
                      ))
                    )}
                  </div>
                  <button
                    onClick={() => setShowNotifications(false)}
                    className="w-full text-center text-sm text-[#662E91] dark:text-[#7c86ff] font-semibold py-3 hover:bg-[#F0EAF4] dark:hover:bg-[#22325c] transition-colors"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
            <button
              onClick={() => navigate('/profile')}
              className="p-2 hover:bg-[#F0EAF4] dark:hover:bg-[#11204a] rounded-lg transition-colors"
              title="My Profile"
            >
              <User className="w-5 h-5 text-[#636363] dark:text-[#E5E7EB]" />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <PageTransition key={location.pathname} className="px-4 md:px-8 pb-8">
            <Outlet context={{ widgets, toggleWidget, resetWidgets }} />
          </PageTransition>
        </AnimatePresence>
      </div>

      <CustomizationPanel
        isOpen={isCustomizationOpen}
        onClose={() => setIsCustomizationOpen(false)}
        widgets={widgets}
        toggleWidget={toggleWidget}
        resetWidgets={resetWidgets}
      />

      <button
        onClick={() => navigate('/assistant')}
        className="fixed bottom-20 right-6 md:bottom-6 bg-[#662E91] text-white p-4 rounded-full shadow-lg hover:bg-[#7d3aaa] transition-colors z-40"
        title="Chat with eNL Assistant"
      >
        <MessageSquare className="w-6 h-6" />
      </button>
    </div>
  );
}

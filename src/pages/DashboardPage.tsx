import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Wallet, Users, Repeat, ShoppingBag, Send } from 'lucide-react';
import { useCustomization } from '../app/context/CustomizationContext';
import { useOutletContext } from 'react-router-dom';
import { AccountCard } from '../components/AccountCard';
import { QuickAction } from '../components/QuickAction';
import { StatCard } from '../components/StatCard';
import { TransactionItem } from '../components/TransactionItem';
import { HomeTransferModal } from '../modals/HomeTransferModal';
import { AnimatedCard } from '../components/ui/AnimatedCard';
import { AnimatedButton } from '../components/ui/AnimatedButton';
import ScrollReveal from '../components/ui/ScrollReveal';
import AnimatedTable from '../components/ui/AnimatedTable';
import bechaBackground from '../imports/2148956943.jpg';
import nalaBackground from '../imports/woman-purple-dress__3_.jpg';

interface DashboardContext {
  widgets: {
    statsVisible: boolean;
    accountsVisible: boolean;
    transactionsVisible: boolean;
    aiInsightsVisible: boolean;
    quickActionsVisible: boolean;
    goalsVisible: boolean;
    quickTransferVisible: boolean;
  };
}

interface Beneficiary {
  name: string;
  initials: string;
}

interface TransactionItemData {
  name: string;
  type: string;
  date: string;
  amount: number;
  isDebit: boolean;
}

export function DashboardPage() {
  const { settings } = useCustomization();
  const { widgets } = useOutletContext<DashboardContext>();
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<Beneficiary | null>(null);
  const [transferAmount, setTransferAmount] = useState('');
  const [transferOtp, setTransferOtp] = useState(['', '', '', '']);
  const [transferOtpStep, setTransferOtpStep] = useState(false);

  const beneficiaries: Beneficiary[] = useMemo(
    () => [
      { name: 'Nthabeleng Likotsi', initials: 'NL' },
      { name: 'Kamogelo Dlamini', initials: 'KD' },
      { name: 'Fundile Ntuli', initials: 'FN' },
      { name: 'Thabo Mthembu', initials: 'TM' },
      { name: 'Phindile Khumalo', initials: 'PK' },
    ],
    []
  );

  const transactions: TransactionItemData[] = useMemo(
    () => [
      { name: 'Nthabeleng Likotsi', type: 'Incoming Transfer', date: '12 Dec 2025', amount: 2500.0, isDebit: false },
      { name: 'Kamogelo Dlamini', type: 'PayShap', date: '11 Dec 2025', amount: 850.0, isDebit: true },
      { name: 'Fundile Ntuli', type: 'Beneficiary Payment', date: '10 Dec 2025', amount: 1200.0, isDebit: true },
      { name: 'Thabo Mthembu', type: 'Incoming Transfer', date: '09 Dec 2025', amount: 450.0, isDebit: false },
      { name: 'Phindile Khumalo', type: 'Card Purchase', date: '08 Dec 2025', amount: 320.5, isDebit: true },
    ],
    []
  );

  useEffect(() => {
    if (!showTransferModal) {
      setSelectedBeneficiary(null);
      setTransferAmount('');
      setTransferOtp(['', '', '', '']);
      setTransferOtpStep(false);
    }
  }, [showTransferModal]);

  const handleTransferNext = () => {
    if (!transferAmount) {
      return;
    }
    setTransferOtpStep(true);
  };

  const handleTransferOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...transferOtp];
    newOtp[index] = value;
    setTransferOtp(newOtp);
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleTransferConfirm = () => {
    const otpCode = transferOtp.join('');
    if (otpCode.length !== 4) {
      return;
    }
    setShowTransferModal(false);
  };

  return (
    <div className="p-4 md:p-8">
      {widgets.statsVisible && (
        <ScrollReveal
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6 md:mb-8 ${
            settings.dashboardLayout === 'compact'
              ? 'gap-2 md:gap-3'
              : settings.dashboardLayout === 'comfortable'
              ? 'gap-6 md:gap-8'
              : 'gap-4 md:gap-6'
          }`}
        >
          {[
            { label: 'Total Balance', amount: 632000.0, change: 12, isPositive: true, color: '#662E91' },
            { label: 'Total Money In', amount: 592000.0, change: -12, isPositive: false, color: '#22c55e' },
            { label: 'Total Savings', amount: 354000.0, change: 3, isPositive: true, color: '#B698C5' },
            { label: 'Total Expenses', amount: 238000.0, change: 15, isPositive: false, color: '#ef4444' },
          ].map((s, i) => (
            <motion.div key={s.label} variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}>
              <StatCard label={s.label} amount={s.amount} change={s.change} isPositive={s.isPositive} color={s.color} />
            </motion.div>
          ))}
        </ScrollReveal>
      )}

      <div
        className={`grid grid-cols-1 lg:grid-cols-3 mb-6 md:mb-8 ${
          settings.dashboardLayout === 'compact'
            ? 'gap-2 md:gap-3'
            : settings.dashboardLayout === 'comfortable'
            ? 'gap-6 md:gap-8'
            : 'gap-4 md:gap-6'
        }`}
      >
        <div
          className={`lg:col-span-2 space-y-4 md:space-y-6 ${
            settings.dashboardLayout === 'compact'
              ? 'space-y-2 md:space-y-3'
              : settings.dashboardLayout === 'comfortable'
              ? 'space-y-6 md:space-y-8'
              : 'space-y-4 md:space-y-6'
          }`}
        >
          {widgets.accountsVisible && (
            <div>
              <h2 className="text-lg font-normal text-[#636363] mb-4">My Accounts</h2>
              <ScrollReveal className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                <motion.div variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}>
                  <AccountCard accountType="Becha Account" accountNumber="**** **** 2847" balance={54000.0} change={12} isPositive backgroundImage={bechaBackground} />
                </motion.div>
                <motion.div variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}>
                  <AccountCard accountType="iMbewu Account" accountNumber="**** **** 5792" balance={8000.0} change={3} isPositive backgroundImage={nalaBackground} />
                </motion.div>
                <motion.div variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}>
                  <AccountCard accountType="Owner Account" accountNumber="**** **** 7164" balance={128000.0} change={8} isPositive backgroundImage={bechaBackground} />
                </motion.div>
              </ScrollReveal>
            </div>
          )}

          {widgets.transactionsVisible && (
            <AnimatedCard className="p-4 md:p-6 border border-border dark:border-[#243764]">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
                <h2 className="text-lg font-normal text-[#636363] dark:text-[#F8FAFC]">Transaction History</h2>
                <button className="text-sm text-[#662E91] dark:text-[#7c86ff] hover:underline font-normal self-start md:self-auto">View All</button>
              </div>
              <ScrollReveal>
                {transactions.map((transaction, index) => (
                  <motion.div key={index} variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}>
                    <TransactionItem {...transaction} />
                  </motion.div>
                ))}
              </ScrollReveal>
            </AnimatedCard>
          )}

          {widgets.aiInsightsVisible && (
            <AnimatedCard className="p-4 md:p-6 border border-border dark:border-[#243764]">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-normal text-[#636363] dark:text-[#F8FAFC]">eNL Assistant Insights</h2>
                <button className="text-sm text-[#662E91] dark:text-[#7c86ff] hover:underline font-normal">View All</button>
              </div>
              <div className="grid grid-cols-1 gap-3">
                <button className="p-4 bg-[#F0EAF4] dark:bg-[#11204a] rounded-lg hover:border-[#662E91] dark:hover:border-[#7c86ff] hover:bg-[#E5D9F2] dark:hover:bg-[#22325c] transition-all text-left border border-[#F0EAF4] dark:border-[#243764]">
                  <p className="text-sm font-thin text-[#662E91] dark:text-[#7c86ff] mb-1">Why am I spending more this month?</p>
                  <p className="text-xs font-light text-[#8B8B8B] dark:text-[#E5E7EB]">Analyze your spending patterns</p>
                </button>
                <button className="p-4 bg-[#F0EAF4] dark:bg-[#11204a] rounded-lg hover:border-[#662E91] dark:hover:border-[#7c86ff] hover:bg-[#E5D9F2] dark:hover:bg-[#22325c] transition-all text-left border border-[#F0EAF4] dark:border-[#243764]">
                  <p className="text-sm font-thin text-[#662E91] dark:text-[#7c86ff] mb-1">How Much can I afford?</p>
                  <p className="text-xs font-light text-[#8B8B8B] dark:text-[#E5E7EB]">Check purchase affordability</p>
                </button>
                <button className="p-4 bg-[#F0EAF4] dark:bg-[#11204a] rounded-lg hover:border-[#662E91] dark:hover:border-[#7c86ff] hover:bg-[#E5D9F2] dark:hover:bg-[#22325c] transition-all text-left border border-[#F0EAF4] dark:border-[#243764]">
                  <p className="text-sm font-thin text-[#662E91] dark:text-[#7c86ff] mb-1">What subscriptions am I paying for?</p>
                  <p className="text-xs font-light text-[#8B8B8B] dark:text-[#E5E7EB]">Identify recurring payments</p>
                </button>
              </div>
            </AnimatedCard>
          )}
        </div>

        <div
          className={`space-y-4 md:space-y-6 ${
            settings.dashboardLayout === 'compact'
              ? 'space-y-2 md:space-y-3'
              : settings.dashboardLayout === 'comfortable'
              ? 'space-y-6 md:space-y-8'
              : 'space-y-4 md:space-y-6'
          }`}
        >
          {widgets.quickActionsVisible && (
            <AnimatedCard className="p-4 md:p-6 border border-border dark:border-[#243764]">
              <h2 className="text-lg font-normal text-[#636363] dark:text-[#F8FAFC] mb-4">Quick Actions</h2>
              <ScrollReveal className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-3">
                {[{ icon: Send, label: 'Send Money' }, { icon: Download, label: 'Receive' }, { icon: Wallet, label: 'Pay Bill' }, { icon: Users, label: 'Beneficiary' }, { icon: Repeat, label: 'Transfer' }, { icon: ShoppingBag, label: 'Buy' }].map((a) => (
                  <motion.div key={a.label} variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}>
                    <QuickAction icon={a.icon} label={a.label} />
                  </motion.div>
                ))}
              </ScrollReveal>
            </AnimatedCard>
          )}

          {widgets.goalsVisible && (
            <div className="bg-white dark:bg-[#0f1a3a] rounded-xl p-4 md:p-6 border border-border dark:border-[#243764]">
              <h2 className="text-lg font-normal text-[#636363] dark:text-[#F8FAFC] mb-4">Goals</h2>
              <div className="space-y-4">
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <span className="text-sm font-normal text-[#636363] dark:text-[#E5E7EB]">Holidays</span>
                    <span className="text-sm font-normal text-[#662E91] dark:text-[#7c86ff]">R550</span>
                  </div>
                  <div className="w-full bg-[#F0EAF4] dark:bg-[#11204a] rounded-full h-2 overflow-hidden">
                    <motion.div className="h-2 rounded-full bg-[#662E91]" initial={{ width: 0 }} animate={{ width: '65%' }} transition={{ duration: 0.8 }} />
                  </div>
                  <p className="text-xs text-[#8B8B8B] dark:text-[#E5E7EB] font-light mt-1">12/20/25</p>
                </div>

                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <span className="text-sm font-normal text-[#636363] dark:text-[#E5E7EB]">Renovation</span>
                    <span className="text-sm font-normal text-[#B698C5] dark:text-[#8f9be6]">R200</span>
                  </div>
                  <div className="w-full bg-[#F0EAF4] dark:bg-[#11204a] rounded-full h-2 overflow-hidden">
                    <motion.div className="h-2 rounded-full bg-[#B698C5]" initial={{ width: 0 }} animate={{ width: '35%' }} transition={{ duration: 0.8 }} />
                  </div>
                  <p className="text-xs text-[#8B8B8B] dark:text-[#E5E7EB] font-light mt-1">12/20/25</p>
                </div>

                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <span className="text-sm font-normal text-[#636363] dark:text-[#E5E7EB]">Xbox</span>
                    <span className="text-sm font-normal text-[#22c55e]">R820</span>
                  </div>
                  <div className="w-full bg-[#F0EAF4] dark:bg-[#11204a] rounded-full h-2 overflow-hidden">
                    <motion.div className="h-2 rounded-full bg-[#22c55e]" initial={{ width: 0 }} animate={{ width: '85%' }} transition={{ duration: 0.8 }} />
                  </div>
                  <p className="text-xs text-[#8B8B8B] dark:text-[#E5E7EB] font-light mt-1">12/20/25</p>
                </div>
              </div>
            </div>
          )}

          {widgets.quickTransferVisible && (
            <AnimatedCard className="p-4 md:p-6 border border-border dark:border-[#243764]">
              <h2 className="text-lg font-normal text-[#636363] dark:text-[#F8FAFC] mb-4">Quick Transfer</h2>
              <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                {beneficiaries.map((beneficiary) => (
                  <button
                    key={beneficiary.initials}
                    onClick={() => {
                      setSelectedBeneficiary(beneficiary);
                      setShowTransferModal(true);
                    }}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-[#662E91] to-[#B698C5] flex items-center justify-center text-white text-xs font-normal hover:opacity-80 transition-opacity cursor-pointer shrink-0"
                    title={beneficiary.name}
                  >
                    {beneficiary.initials[0]}
                  </button>
                ))}
              </div>
              <AnimatedButton
                onClick={() => setShowTransferModal(true)}
                className="w-full bg-[#662E91] text-white py-3 rounded-lg hover:bg-[#7d3aaa] transition-colors font-normal text-sm md:text-base"
              >
                Send Money
              </AnimatedButton>
            </AnimatedCard>
          )}
        </div>
      </div>

      <HomeTransferModal
        isOpen={showTransferModal}
        beneficiary={selectedBeneficiary}
        amount={transferAmount}
        otp={transferOtp}
        otpStep={transferOtpStep}
        onAmountChange={setTransferAmount}
        onOtpChange={handleTransferOtpChange}
        onNext={handleTransferNext}
        onConfirm={handleTransferConfirm}
        onClose={() => setShowTransferModal(false)}
      />
    </div>
  );
}

import { Search, Download, Printer } from 'lucide-react';
import { AccountActionDropdown } from '../components/AccountActionDropdown';

interface AccountRowProps {
  accountType: string;
  accountName: string;
  accountNumber: string;
  accountHolder: string;
  balance: number;
  avatarBg: string;
  avatarLetter: string;
  onNavigate: (page: string) => void;
}

function AccountRow({ accountType, accountName, accountNumber, accountHolder, balance, avatarBg, avatarLetter, onNavigate }: AccountRowProps) {
  const payOptions = [
    { label: 'Pay Existing Beneficiary', onClick: () => onNavigate('payments') },
    { label: 'Once-off Payment', onClick: () => onNavigate('payments') },
    { label: 'Bank Approved', onClick: () => onNavigate('payments') },
    { label: 'Cardless Withdrawal', onClick: () => onNavigate('payments') },
    { label: 'Inter-Acc Transfers', onClick: () => onNavigate('transfer') },
    { label: 'Scan To Pay', onClick: () => onNavigate('payments') },
    { label: 'PayShap', onClick: () => onNavigate('payments') },
  ];

  const transferOptions = [
    { label: 'Inter-Account Transfer', onClick: () => onNavigate('transfer') },
    { label: 'Immediate Transfer', onClick: () => onNavigate('transfer') },
    { label: 'Future Dated Transfer', onClick: () => onNavigate('transfer') },
  ];

  const buyOptions = [
    { label: 'Airtime & Data', onClick: () => onNavigate('buy') },
    { label: 'Electricity', onClick: () => onNavigate('buy') },
    { label: 'Vouchers', onClick: () => onNavigate('buy') },
  ];

  const manageOptions = [
    { label: 'View Statements', onClick: () => onNavigate('statements') },
    { label: 'Account Settings', onClick: () => onNavigate('settings') },
    { label: 'Beneficiaries', onClick: () => onNavigate('payments') },
    { label: 'Transaction History', onClick: () => onNavigate('transactions') },
  ];

  return (
    <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-border">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-start gap-4 md:items-center md:flex-1">
          {/* Avatar */}
          <div className={`w-12 h-12 rounded-full ${avatarBg} flex items-center justify-center flex-shrink-0`}>
            <span className="text-white text-lg font-thin">{avatarLetter}</span>
          </div>

          {/* Account Details */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            <div>
              <p className="text-xs font-thin text-[#662E91] uppercase mb-1">{accountType}</p>
              <p className="text-sm font-thin text-[#636363] mb-0.5">{accountName}</p>
              <p className="text-sm font-light text-[#8B8B8B]">{accountHolder}</p>
            </div>

            <div>
              <p className="text-sm font-thin text-[#636363] mb-1">Available Balance</p>
              <p className="text-sm font-light text-[#8B8B8B]">R {balance.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 justify-start md:justify-end">
              <AccountActionDropdown label="Pay" options={payOptions} variant="primary" />
              <AccountActionDropdown label="Transfer" options={transferOptions} />
              <AccountActionDropdown label="Buy" options={buyOptions} />
              <AccountActionDropdown label="Manage" options={manageOptions} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface BankAccountsPageProps {
  onNavigate?: (page: string) => void;
}

export function BankAccountsPage({ onNavigate = () => {} }: BankAccountsPageProps) {
  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-4xl font-thin text-[#662E91] mb-6">Bank Accounts</h1>

        {/* Search and Actions */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B8B8B]" />
            <input
              type="text"
              placeholder="Search"
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
            />
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <button className="flex items-center gap-2 px-3 md:px-4 py-2.5 text-[#8B8B8B] hover:text-[#662E91] transition-colors">
              <Download className="w-5 h-5" />
              <span className="text-sm font-thin hidden md:inline">Download</span>
            </button>
            <button className="flex items-center gap-2 px-3 md:px-4 py-2.5 text-[#8B8B8B] hover:text-[#662E91] transition-colors">
              <Printer className="w-5 h-5" />
              <span className="text-sm font-thin hidden md:inline">Print</span>
            </button>
          </div>
        </div>
      </div>

      {/* Accounts Section */}
      <div className="space-y-8">
        {/* Transactional Account */}
        <div>
          <h2 className="text-base md:text-lg font-thin text-[#662E91] mb-4">Transactional Account</h2>
          <AccountRow
            accountType="Nala Account"
            accountName="Account 1026738902"
            accountNumber="1026738902"
            accountHolder="Bongani Nombamba"
            balance={54000.00}
            avatarBg="bg-[#662E91]"
            avatarLetter="B"
            onNavigate={onNavigate}
          />
        </div>

        {/* Savings Account */}
        <div>
          <h2 className="text-base md:text-lg font-thin text-[#662E91] mb-4">Savings Account</h2>
          <AccountRow
            accountType="iMbewu Account"
            accountName="Account 1026738903"
            accountNumber="1026738903"
            accountHolder="Bongani Nombamba"
            balance={8000.00}
            avatarBg="bg-[#B698C5]"
            avatarLetter="B"
            onNavigate={onNavigate}
          />
        </div>

        {/* Owner Account */}
        <div>
          <h2 className="text-base md:text-lg font-thin text-[#662E91] mb-4">Owner Account</h2>
          <AccountRow
            accountType="Owner Account"
            accountName="Account 1026738904"
            accountNumber="1026738904"
            accountHolder="Bongani Nombamba"
            balance={128000.00}
            avatarBg="bg-[#7C3AED]"
            avatarLetter="O"
            onNavigate={onNavigate}
          />
        </div>
      </div>
    </div>
  );
}

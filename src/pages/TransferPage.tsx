import { useState, useRef, useEffect } from 'react';
import { ChevronDown, X, Check } from 'lucide-react';
import {
  INVALID_AMOUNT_MESSAGE,
  INSUFFICIENT_FUNDS_MESSAGE,
  PLEASE_ENTER_REFERENCE_MESSAGE,
  SELECT_DIFFERENT_TRANSFER_ACCOUNTS_MESSAGE,
  INVALID_OTP_MESSAGE,
} from '../utils/validationMessages';
import { showValidationAlert } from '../utils/alertHelper';
import { AnimatedModal } from '../components/ui/AnimatedModal';

interface Account {
  id: string;
  type: string;
  name: string;
  number: string;
  holder: string;
  balance: number;
  avatarBg: string;
  avatarLetter: string;
}

const accounts: Account[] = [
  {
    id: '1',
    type: 'Nala Account',
    name: 'Account 1026738902',
    number: '1026738902',
    holder: 'Nthabeleng Likotsi',
    balance: 2168.57,
    avatarBg: 'bg-[#662E91]',
    avatarLetter: 'N',
  },
  {
    id: '2',
    type: 'iMbewu Account',
    name: 'Account 1026738902',
    number: '1026738902',
    holder: 'Kamogelo Dlamini',
    balance: 12187.44,
    avatarBg: 'bg-[#B698C5]',
    avatarLetter: 'K',
  },
  {
    id: '3',
    type: 'Owner Account',
    name: 'Account 1026738904',
    number: '1026738904',
    holder: 'Bongani Nombamba',
    balance: 128000.00,
    avatarBg: 'bg-[#7C3AED]',
    avatarLetter: 'O',
  },
];

export function TransferPage() {
  const [amount, setAmount] = useState('');
  const [reference, setReference] = useState('');
  const [fromAccount, setFromAccount] = useState<Account>(accounts[0]);
  const [toAccount, setToAccount] = useState<Account>(accounts[1]);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);

  const otpRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  const handleTransfer = () => {
    if (!amount || parseFloat(amount) <= 0) {
      showValidationAlert(INVALID_AMOUNT_MESSAGE);
      return;
    }
    if (parseFloat(amount) > fromAccount.balance) {
      showValidationAlert(INSUFFICIENT_FUNDS_MESSAGE);
      return;
    }
    if (!reference) {
      showValidationAlert(PLEASE_ENTER_REFERENCE_MESSAGE);
      return;
    }
    if (fromAccount.id === toAccount.id) {
      showValidationAlert(SELECT_DIFFERENT_TRANSFER_ACCOUNTS_MESSAGE);
      return;
    }
    setShowOtpModal(true);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      otpRefs[index + 1].current?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs[index - 1].current?.focus();
    }
  };

  const handleOtpSubmit = () => {
    const otpCode = otp.join('');
    if (otpCode.length !== 4) {
      showValidationAlert(INVALID_OTP_MESSAGE);
      return;
    }
    setShowOtpModal(false);
    setShowSuccessModal(true);
    setOtp(['', '', '', '']);
  };

  const handleCancel = () => {
    setAmount('');
    setReference('');
  };

  const handleCloseSuccess = () => {
    setShowSuccessModal(false);
    setAmount('');
    setReference('');
  };

  const availableFromAccounts = accounts;
  const availableToAccounts = accounts;

  return (
    <>
      <div className="p-4 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-thin text-[#662E91] mb-6">Transfer</h1>
        </div>

        <div className="max-w-4xl">
          {/* Transfer From Section */}
          <div className="mb-6">
            <h3 className="text-sm font-thin text-[#662E91] mb-3">Transfer From</h3>
            <div className="relative">
              <div
                className="bg-white dark:bg-[#071226] rounded-2xl p-6 shadow-sm border border-border dark:border-[#243764] cursor-pointer hover:bg-gray-50 dark:hover:bg-[#11204a] transition-colors"
                onClick={() => setShowFromDropdown(!showFromDropdown)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`w-12 h-12 rounded-full ${fromAccount.avatarBg} flex items-center justify-center`}>
                      <span className="text-white text-base font-thin">{fromAccount.avatarLetter}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 flex-1">
                      <div>
                        <p className="text-xs font-thin text-[#662E91] uppercase mb-1">{fromAccount.type}</p>
                        <p className="text-sm font-light text-[#636363] mb-0.5">{fromAccount.name}</p>
                        <p className="text-xs font-light text-[#8B8B8B]">{fromAccount.holder}</p>
                      </div>
                      <div>
                        <p className="text-xs font-thin text-[#636363] mb-1">Available Balance</p>
                        <p className="text-sm font-light text-[#636363]">R {fromAccount.balance.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}</p>
                      </div>
                      <div>
                        <p className="text-xs font-thin text-[#636363] mb-1">Current Balance</p>
                        <p className="text-sm font-light text-[#636363]">R {fromAccount.balance.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}</p>
                      </div>
                    </div>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-[#8B8B8B] transition-transform ${showFromDropdown ? 'rotate-180' : ''}`} />
                </div>
              </div>

              {showFromDropdown && (
                <div className="absolute z-50 w-full mt-2 bg-white dark:bg-[#071226] rounded-2xl shadow-lg border border-border dark:border-[#243764] overflow-hidden">
                  {availableFromAccounts.map(acc => (
                    <div
                      key={acc.id}
                      className="p-6 hover:bg-gray-50 dark:hover:bg-[#11204a] cursor-pointer transition-colors border-b border-border dark:border-[#243764] last:border-b-0"
                      onClick={() => {
                        setFromAccount(acc);
                        setShowFromDropdown(false);
                      }}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full ${acc.avatarBg} flex items-center justify-center`}>
                          <span className="text-white text-base font-thin">{acc.avatarLetter}</span>
                        </div>
                        <div>
                          <p className="text-xs font-thin text-[#662E91] uppercase mb-1">{acc.type}</p>
                          <p className="text-sm font-light text-[#636363]">{acc.holder} - R {acc.balance.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Transfer To Section */}
          <div className="mb-6">
            <h3 className="text-sm font-thin text-[#662E91] mb-3">Transfer To</h3>
            <div className="relative">
              <div
                className="bg-white dark:bg-[#071226] rounded-2xl p-6 shadow-sm border border-border dark:border-[#243764] cursor-pointer hover:bg-gray-50 dark:hover:bg-[#11204a] transition-colors"
                onClick={() => setShowToDropdown(!showToDropdown)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`w-12 h-12 rounded-full ${toAccount.avatarBg} flex items-center justify-center`}>
                      <span className={`${toAccount.avatarBg === 'bg-[#B698C5]' ? 'text-[#662E91]' : 'text-white'} text-base font-thin`}>{toAccount.avatarLetter}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 flex-1">
                      <div>
                        <p className="text-xs font-thin text-[#662E91] uppercase mb-1">{toAccount.type}</p>
                        <p className="text-sm font-light text-[#636363] mb-0.5">{toAccount.name}</p>
                        <p className="text-xs font-light text-[#8B8B8B]">{toAccount.holder}</p>
                      </div>
                      <div>
                        <p className="text-xs font-thin text-[#636363] mb-1">Available Balance</p>
                        <p className="text-sm font-light text-[#636363]">R {toAccount.balance.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}</p>
                      </div>
                      <div>
                        <p className="text-xs font-thin text-[#636363] mb-1">Current Balance</p>
                        <p className="text-sm font-light text-[#636363]">R {toAccount.balance.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}</p>
                      </div>
                    </div>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-[#8B8B8B] transition-transform ${showToDropdown ? 'rotate-180' : ''}`} />
                </div>
              </div>

              {showToDropdown && (
                <div className="absolute z-50 w-full mt-2 bg-white dark:bg-[#071226] rounded-2xl shadow-lg border border-border dark:border-[#243764] overflow-hidden">
                  {availableToAccounts.map(acc => (
                    <div
                      key={acc.id}
                      className="p-6 hover:bg-gray-50 dark:hover:bg-[#11204a] cursor-pointer transition-colors border-b border-border dark:border-[#243764] last:border-b-0"
                      onClick={() => {
                        setToAccount(acc);
                        setShowToDropdown(false);
                      }}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full ${acc.avatarBg} flex items-center justify-center`}>
                          <span className={`${acc.avatarBg === 'bg-[#B698C5]' ? 'text-[#662E91]' : 'text-white'} text-base font-thin`}>{acc.avatarLetter}</span>
                        </div>
                        <div>
                          <p className="text-xs font-thin text-[#662E91] uppercase mb-1">{acc.type}</p>
                          <p className="text-sm font-light text-[#636363]">{acc.holder} - R {acc.balance.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Transfer Form */}
          <div className="bg-white dark:bg-[#071226] rounded-2xl p-8 shadow-sm border border-border dark:border-[#243764]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Amount */}
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">
                  Amount
                </label>
                <div className="flex items-center bg-[#B698C5] rounded-xl overflow-hidden">
                  <div className="px-4 py-3 text-white font-thin">R</div>
                  <input
                    type="text"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="flex-1 px-4 py-3 bg-[#B698C5] text-white placeholder:text-white/70 text-sm font-light focus:outline-none"
                  />
                </div>
              </div>

              {/* Your Reference */}
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">
                  Your Reference
                </label>
                <input
                  type="text"
                  placeholder="Type Here"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  className="w-full px-4 py-3 bg-white dark:bg-[#0f1a3a] border border-border dark:border-[#243764] rounded-xl text-sm font-light text-[#636363] dark:text-[#F8FAFC] placeholder:text-[#8B8B8B] dark:placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleCancel}
                className="flex-1 px-6 py-3 bg-white dark:bg-[#071226] border border-[#662E91] dark:border-[#243764] text-[#662E91] dark:text-[#E5E7EB] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] dark:hover:bg-[#11204a] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleTransfer}
                className="px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
              >
                Transfer
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatedModal isOpen={showOtpModal} onClose={() => setShowOtpModal(false)} title="Verify Transfer" contentClassName="max-w-xl p-0">
        <div className="bg-white dark:bg-[#071226] rounded-[28px] overflow-hidden">
          <div className="p-8">
            <div className="mb-6">
              <p className="text-sm text-[#636363] dark:text-[#E5E7EB] font-light mb-4">Please enter the 4-digit OTP sent to your registered device to confirm this transfer.</p>

              <div className="bg-[#F0EAF4] dark:bg-[#11204a] rounded-xl p-4 mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-[#662E91] font-thin">Amount:</span>
                  <span className="text-[#636363] dark:text-[#E5E7EB] font-light">R {parseFloat(amount || '0').toLocaleString('en-ZA', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-[#662E91] font-thin">From:</span>
                  <span className="text-[#636363] font-light">{fromAccount.type}</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-[#662E91] font-thin">To:</span>
                  <span className="text-[#636363] font-light">{toAccount.type}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#662E91] font-thin">Reference:</span>
                  <span className="text-[#636363] font-light">{reference}</span>
                </div>
              </div>

              <div className="flex gap-3 justify-center mb-4">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={otpRefs[index]}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    className="w-14 h-14 text-center text-2xl font-thin border-2 border-[#B698C5] rounded-xl bg-white dark:bg-[#0f1a3a] focus:outline-none focus:ring-2 focus:ring-[#662E91] text-[#662E91] dark:text-[#F8FAFC]"
                  />
                ))}
              </div>

              <p className="text-xs text-[#8B8B8B] text-center font-light">Hint: Use any 4-digit code for testing</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setShowOtpModal(false)}
                className="flex-1 px-6 py-3 bg-white border border-[#662E91] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleOtpSubmit}
                className="flex-1 px-6 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      </AnimatedModal>

      <AnimatedModal isOpen={showSuccessModal} onClose={handleCloseSuccess} title="Transfer Successful" contentClassName="max-w-lg p-0">
        <div className="bg-white dark:bg-[#071226] rounded-[28px] overflow-hidden text-center">
          <div className="p-12">
            <div className="w-20 h-20 bg-[#22c55e] rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-white" />
            </div>

            <p className="text-lg text-[#636363] dark:text-[#E5E7EB] font-light mb-8">
              Your transfer has been completed successfully.
            </p>

            <div className="bg-[#F0EAF4] dark:bg-[#11204a] rounded-xl p-6 mb-8 text-left">
              <p className="text-sm font-thin text-[#662E91] dark:text-[#B698C5] mb-4">Transaction Details:</p>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-[#8B8B8B] dark:text-[#CBD5E1] font-light">Amount Transferred:</span>
                  <span className="text-[#636363] dark:text-[#E5E7EB] font-thin">R {parseFloat(amount).toLocaleString('en-ZA', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#8B8B8B] dark:text-[#CBD5E1] font-light">From:</span>
                  <span className="text-[#636363] dark:text-[#E5E7EB] font-light">{fromAccount.type}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#8B8B8B] font-light">To:</span>
                  <span className="text-[#636363] font-light">{toAccount.type}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#8B8B8B] font-light">Reference:</span>
                  <span className="text-[#636363] font-light">{reference}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#8B8B8B] font-light">Date:</span>
                  <span className="text-[#636363] font-light">{new Date().toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleCloseSuccess}
              className="w-full bg-[#662E91] text-white py-4 rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin text-base"
            >
              Done
            </button>
          </div>
        </div>
      </AnimatedModal>
    </>
  );
}


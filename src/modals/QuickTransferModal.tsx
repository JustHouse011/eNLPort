import { useState } from 'react';
import { X, CheckCircle } from 'lucide-react';
import { INVALID_AMOUNT_MESSAGE, INVALID_OTP_MESSAGE } from '../utils/validationMessages';
import { showValidationAlert } from '../utils/alertHelper';
import { AnimatedModal } from '../components/ui/AnimatedModal';

interface Beneficiary {
  id: number;
  name: string;
  reference: string;
  dueDate: string;
  lastPaid: string;
  accountNumber?: string;
  bank?: string;
}

interface QuickTransferModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const beneficiaries: Beneficiary[] = [
  { id: 1, name: 'Nthabeleng Likotsi', reference: 'Ref: BY', dueDate: 'March 2025', lastPaid: 'Paid: R1800 on 16 December 2025', accountNumber: '1234567890', bank: 'FNB' },
  { id: 2, name: 'Kamogelo Dlamini', reference: 'Ref: BY', dueDate: 'March 2025', lastPaid: 'Paid: R1800 on 14 December 2025', accountNumber: '9876543210', bank: 'Standard Bank' },
  { id: 3, name: 'Fundile Ntuli', reference: 'Ref: BY', dueDate: 'March 2025', lastPaid: 'Paid: R1800 on 12 December 2025', accountNumber: '5555666677', bank: 'Nedbank' },
  { id: 4, name: 'Phindile Khumalo', reference: 'Ref: BY', dueDate: 'March 2025', lastPaid: 'Paid: R1800 on 10 December 2025', accountNumber: '8888999900', bank: 'ABSA' },
  { id: 5, name: 'Thabo Mthembu', reference: 'Ref: BY', dueDate: 'March 2025', lastPaid: 'Paid: R1800 on 08 December 2025', accountNumber: '1111222233', bank: 'Capitec' },
];

export function QuickTransferModal({ isOpen, onClose }: QuickTransferModalProps) {
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<Beneficiary | null>(null);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentOtp, setPaymentOtp] = useState(['', '', '', '']);
  const [otpStep, setOtpStep] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handlePayBeneficiary = (beneficiary: Beneficiary) => {
    setSelectedBeneficiary(beneficiary);
    setPaymentAmount('');
    setOtpStep(false);
  };

  const handlePaymentNext = () => {
    if (!paymentAmount || parseFloat(paymentAmount) <= 0) {
      showValidationAlert(INVALID_AMOUNT_MESSAGE);
      return;
    }
    setOtpStep(true);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...paymentOtp];
    newOtp[index] = value;
    setPaymentOtp(newOtp);
  };

  const handlePaymentConfirm = () => {
    const otpCode = paymentOtp.join('');
    if (otpCode.length !== 4) {
      showValidationAlert(INVALID_OTP_MESSAGE);
      return;
    }
    setShowSuccessModal(true);
    setPaymentOtp(['', '', '', '']);
  };

  const handleCloseAll = () => {
    setSelectedBeneficiary(null);
    setPaymentAmount('');
    setOtpStep(false);
    setShowSuccessModal(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <AnimatedModal isOpen={isOpen && !showSuccessModal} onClose={handleCloseAll} title="Quick Transfer" contentClassName="max-w-2xl p-0">
        <div className="bg-white dark:bg-[#071226] rounded-[28px] overflow-hidden max-h-[80vh]">
          {!selectedBeneficiary ? (
            <div className="p-6">
              <p className="text-[#636363] dark:text-[#E5E7EB] font-light mb-6">Select a beneficiary to transfer money to:</p>
              <div className="space-y-4">
                {beneficiaries.map((beneficiary) => (
                  <div
                    key={beneficiary.id}
                    onClick={() => handlePayBeneficiary(beneficiary)}
                    className="flex items-center justify-between p-4 bg-[#F8F9FA] dark:bg-[#0f1a3a] rounded-xl cursor-pointer hover:bg-[#F0EAF4] dark:hover:bg-[#11204a] transition-colors"
                  >
                    <div className="flex-1">
                      <p className="text-lg font-thin text-[#662E91] dark:text-[#B698C5] mb-1">{beneficiary.name}</p>
                      <p className="text-sm font-light text-[#636363] dark:text-[#E5E7EB] mb-0.5">{beneficiary.reference}</p>
                      <p className="text-sm font-light text-[#8B8B8B] dark:text-[#CBD5E1]">{beneficiary.lastPaid}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-thin text-[#662E91] dark:text-[#B698C5] uppercase">{beneficiary.bank}</p>
                      <p className="text-sm font-light text-[#636363] dark:text-[#E5E7EB]">{beneficiary.accountNumber}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : !otpStep ? (
            <div className="p-6">
              <div className="mb-6">
                <p className="text-sm font-light text-[#636363] dark:text-[#E5E7EB] mb-2">Paying to:</p>
                <p className="text-lg font-thin text-[#662E91] dark:text-[#B698C5]">{selectedBeneficiary?.name}</p>
                <p className="text-sm font-light text-[#8B8B8B] dark:text-[#CBD5E1]">{selectedBeneficiary?.bank} - {selectedBeneficiary?.accountNumber}</p>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-thin text-[#662E91] mb-2">
                  Amount
                </label>
                <div className="flex items-center bg-[#662E91] rounded-xl overflow-hidden">
                  <div className="px-4 py-3 text-white font-thin">R</div>
                  <input
                    type="text"
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    placeholder="0.00"
                    className="flex-1 px-4 py-3 bg-[#662E91] text-white placeholder:text-white/70 text-sm font-light focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setSelectedBeneficiary(null)}
                  className="flex-1 bg-white dark:bg-[#071226] border border-border dark:border-[#243764] text-[#636363] dark:text-[#E5E7EB] py-3 rounded-lg hover:bg-[#F0EAF4] dark:hover:bg-[#11204a] transition-colors font-thin"
                >
                  Back
                </button>
                <button
                  onClick={handlePaymentNext}
                  className="flex-1 bg-[#662E91] text-white py-3 rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin"
                >
                  Next
                </button>
              </div>
            </div>
          ) : (
            <div className="p-6">
              <div className="mb-6">
                <p className="text-sm font-light text-[#636363] mb-4 text-center">
                  Enter OTP sent to your registered mobile number
                </p>
                <div className="flex justify-center gap-3">
                  {paymentOtp.map((digit, index) => (
                    <input
                      key={index}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      className="w-12 h-12 text-center text-xl font-thin bg-white dark:bg-[#0f1a3a] border-2 border-[#662E91] dark:border-[#243764] rounded-xl text-[#662E91] dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                    />
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setOtpStep(false)}
                  className="flex-1 bg-white border border-border text-[#636363] py-3 rounded-lg hover:bg-[#F0EAF4] transition-colors font-thin"
                >
                  Back
                </button>
                <button
                  onClick={handlePaymentConfirm}
                  className="flex-1 bg-[#662E91] text-white py-3 rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin"
                >
                  Confirm Payment
                </button>
              </div>
            </div>
          )}
        </div>
      </AnimatedModal>

      <AnimatedModal isOpen={showSuccessModal} onClose={handleCloseAll} title="Success!" contentClassName="max-w-md p-0">
        <div className="bg-white dark:bg-[#071226] rounded-[28px] overflow-hidden text-center">
          <div className="p-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>

            <h2 className="text-2xl font-thin text-[#662E91] dark:text-[#B698C5] mb-2">Success!</h2>
            <p className="text-[#636363] dark:text-[#E5E7EB] font-light mb-8">
              Payment completed successfully to {selectedBeneficiary?.name}
            </p>

            <button
              onClick={handleCloseAll}
              className="w-full bg-[#662E91] text-white py-3 rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin"
            >
              Done
            </button>
          </div>
        </div>
      </AnimatedModal>
    </>
  );
}

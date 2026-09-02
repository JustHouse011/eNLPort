import { X } from 'lucide-react';
import { AnimatedModal } from '../components/ui/AnimatedModal';

interface HomeTransferModalProps {
  isOpen: boolean;
  beneficiary: { name: string; initials: string } | null;
  amount: string;
  otp: string[];
  otpStep: boolean;
  onAmountChange: (value: string) => void;
  onOtpChange: (index: number, value: string) => void;
  onNext: () => void;
  onConfirm: () => void;
  onClose: () => void;
}

export function HomeTransferModal({
  isOpen,
  beneficiary,
  amount,
  otp,
  otpStep,
  onAmountChange,
  onOtpChange,
  onNext,
  onConfirm,
  onClose,
}: HomeTransferModalProps) {
  if (!isOpen || !beneficiary) {
    return null;
  }

  return (
    <AnimatedModal isOpen={isOpen} onClose={onClose} title="Quick Transfer" contentClassName="max-w-md">
      <div className="space-y-6">
        {!otpStep ? (
          <>
            <div className="mb-6">
              <p className="text-sm font-light text-[#636363] dark:text-[#E5E7EB] mb-2">Transferring to:</p>
              <p className="text-lg font-normal text-[#662E91] dark:text-[#7c86ff]">{beneficiary.name}</p>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-normal text-[#662E91] dark:text-[#7c86ff] mb-2">
                Amount
              </label>
              <div className="flex items-center bg-[#662E91] rounded-xl overflow-hidden">
                <div className="px-4 py-3 text-white font-normal">R</div>
                <input
                  type="text"
                  value={amount}
                  onChange={(e) => onAmountChange(e.target.value)}
                  placeholder="0.00"
                  className="flex-1 px-4 py-3 bg-[#662E91] text-white placeholder:text-white/70 text-sm font-light focus:outline-none"
                />
              </div>
            </div>

            <button
              onClick={onNext}
              className="w-full bg-[#662E91] text-white py-3 rounded-lg hover:bg-[#7d3aaa] transition-colors font-normal"
            >
              Next
            </button>
          </>
        ) : (
          <>
            <div className="mb-6">
              <p className="text-sm font-light text-[#636363] dark:text-[#E5E7EB] mb-4 text-center">
                Enter OTP sent to your registered mobile number
              </p>
              <div className="flex justify-center gap-3">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => onOtpChange(index, e.target.value)}
                    className="w-12 h-12 text-center border-2 border-[#B698C5] rounded-lg text-lg font-bold focus:outline-none focus:border-[#662E91] focus:bg-[#F0EAF4] dark:bg-[#11204a] dark:text-[#F8FAFC]"
                  />
                ))}
              </div>
            </div>

            <button
              onClick={onConfirm}
              className="w-full bg-[#662E91] text-white py-3 rounded-lg hover:bg-[#7d3aaa] transition-colors font-normal mb-3"
            >
              Confirm Transfer
            </button>

            <button
              onClick={onClose}
              className="w-full bg-white dark:bg-[#0f1a3a] border border-[#B698C5] dark:border-[#243764] text-[#662E91] dark:text-[#7c86ff] py-3 rounded-lg hover:bg-[#F0EAF4] dark:hover:bg-[#22325c] transition-colors font-normal"
            >
              Back
            </button>
          </>
        )}
      </div>
    </AnimatedModal>
  );
}

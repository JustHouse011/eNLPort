import { useState, useRef } from 'react';
import { ArrowLeft, X, CheckCircle, Copy, Camera } from 'lucide-react';
import { INVALID_OTP_MESSAGE } from '../utils/validationMessages';
import { showValidationAlert } from '../utils/alertHelper';

interface ScannedTransaction {
  merchantName: string;
  merchantId: string;
  amount: number;
  reference: string;
  timestamp: string;
}

export function ScanToPayPage({ onNavigate }: { onNavigate?: (page: string) => void }) {
  const [scanState, setScanState] = useState<'scanning' | 'preview' | 'otp' | 'success'>('scanning');
  const [scannedData, setScannedData] = useState<ScannedTransaction | null>(null);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [paymentAccount, setPaymentAccount] = useState('becha');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [cameraActive, setCameraActive] = useState(false);

  // Mock QR code data
  const mockQRCodes = [
    {
      merchantName: 'Mr Price Group',
      merchantId: 'MR-PRICE-001',
      amount: 2500,
      reference: 'REF-20250508-001',
    },
    {
      merchantName: 'Vodacom Store',
      merchantId: 'VODACOM-002',
      amount: 500,
      reference: 'REF-20250508-002',
    },
    {
      merchantName: 'Pick n Pay',
      merchantId: 'PICKNPAY-001',
      amount: 1850.50,
      reference: 'REF-20250508-003',
    },
  ];

  const accounts = [
    { id: 'becha', name: 'Nala Account', balance: '2,168.57' },
    { id: 'nala', name: 'iMbewu Account', balance: '1,850.00' },
    { id: 'owner', name: 'Owner Account', balance: '128,000.00' }
  ];

  const getSelectedAccount = () => {
    return accounts.find(acc => acc.id === paymentAccount);
  };

  const simulateScan = () => {
    // Simulate QR code scanning by picking a random mock transaction
    const randomQR = mockQRCodes[Math.floor(Math.random() * mockQRCodes.length)];
    setScannedData({
      ...randomQR,
      timestamp: new Date().toLocaleTimeString('en-ZA', { 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit'
      }),
    });
    setScanState('preview');
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleConfirmPayment = () => {
    const otpCode = otp.join('');
    if (otpCode.length !== 4) {
      showValidationAlert(INVALID_OTP_MESSAGE);
      return;
    }
    setScanState('success');
  };

  const handleNewScan = () => {
    setScanState('scanning');
    setScannedData(null);
    setOtp(['', '', '', '']);
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB] px-4 md:px-8 py-4 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          {onNavigate && (
            <button
              onClick={() => onNavigate('home')}
              className="text-[#636363] hover:text-[#662E91] transition-colors"
            >
              <ArrowLeft size={24} />
            </button>
          )}
          <div>
            <h1 className="text-2xl md:text-3xl font-thin text-[#662E91]">Scan to Pay</h1>
            <p className="text-sm text-[#8B8B8B] mt-1">Use your camera to scan QR codes</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 md:px-8 py-6 md:py-8">
        {scanState === 'scanning' && (
          <div className="max-w-lg mx-auto">
            {/* Camera Scanner View */}
            <div className="bg-white rounded-2xl overflow-hidden border border-[#E5E7EB] mb-6">
              <div className="relative aspect-square bg-black flex items-center justify-center">
                {/* Scanner Frame */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-48 h-48 sm:w-64 sm:h-64 max-w-[70vw]">
                    {/* Scanning frame corners */}
                    <div className="absolute top-0 left-0 w-6 h-6 sm:w-8 sm:h-8 border-l-4 border-t-4 border-[#662E91]" />
                    <div className="absolute top-0 right-0 w-6 h-6 sm:w-8 sm:h-8 border-r-4 border-t-4 border-[#662E91]" />
                    <div className="absolute bottom-0 left-0 w-6 h-6 sm:w-8 sm:h-8 border-l-4 border-b-4 border-[#662E91]" />
                    <div className="absolute bottom-0 right-0 w-6 h-6 sm:w-8 sm:h-8 border-r-4 border-b-4 border-[#662E91]" />

                    {/* Scanning line animation */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-b from-[#662E91] to-transparent animate-pulse" 
                         style={{
                           animation: 'scan-line 2s linear infinite',
                           top: '50%'
                         }}
                    />

                    {/* Overlay gradient */}
                    <div className="absolute inset-0 opacity-30">
                      <div className="w-full h-1/3 bg-black opacity-70" />
                      <div className="w-1/3 h-1/3 bg-black opacity-70 inline-block" />
                    </div>
                  </div>
                </div>

                {/* Camera Icon */}
                <Camera size={40} className="text-white/30 relative z-0" />
              </div>

              {/* Camera Status */}
              <div className="p-6 text-center">
                <p className="text-sm text-[#636363] mb-2">Position QR code within the frame</p>
                <p className="text-xs text-[#8B8B8B]">Make sure the QR code is clearly visible and well-lit</p>
              </div>
            </div>

            {/* Scan Button */}
            <div className="space-y-4">
              <button
                onClick={simulateScan}
                className="w-full bg-[#662E91] text-white py-3 rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin text-base flex items-center justify-center gap-2"
              >
                <Camera size={20} />
                Start Scanning
              </button>

              {/* Info Cards */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white rounded-lg p-4 border border-[#E5E7EB]">
                  <p className="text-2xl mb-2">📱</p>
                  <p className="text-xs text-[#636363] font-thin">Tap to Scan</p>
                </div>
                <div className="bg-white rounded-lg p-4 border border-[#E5E7EB]">
                  <p className="text-2xl mb-2">✓</p>
                  <p className="text-xs text-[#636363] font-thin">Auto Detect</p>
                </div>
              </div>

              <div className="bg-[#F0EAF4] rounded-lg p-4 text-center">
                <p className="text-xs text-[#636363]">Supported formats: UPI, Merchant QR, Bill Payment QR</p>
              </div>
            </div>
          </div>
        )}

        {scanState === 'preview' && scannedData && (
          <div className="max-w-lg mx-auto">
            {/* Transaction Preview */}
            <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB] mb-6">
              <h2 className="text-xl font-thin text-[#662E91] mb-6">Confirm Payment</h2>

              {/* Merchant Info */}
              <div className="bg-[#F0EAF4] rounded-xl p-4 mb-6">
                <div className="flex items-start gap-3">
                  <div className="text-3xl">🏪</div>
                  <div>
                    <h3 className="text-lg font-thin text-[#636363]">{scannedData.merchantName}</h3>
                    <p className="text-xs text-[#8B8B8B] mt-1">ID: {scannedData.merchantId}</p>
                  </div>
                </div>
              </div>

              {/* Amount */}
              <div className="mb-6 pb-6 border-b border-[#E5E7EB]">
                <p className="text-sm text-[#8B8B8B] mb-2">Amount to Pay</p>
                <p className="text-3xl font-thin text-[#662E91]">
                  R{scannedData.amount.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>

              {/* Transaction Details */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-[#8B8B8B] mb-1">Reference</p>
                    <p className="text-sm font-thin text-[#636363]">{scannedData.reference}</p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(scannedData.reference, 'reference')}
                    className="text-[#662E91] hover:bg-[#F0EAF4] p-2 rounded transition-colors"
                  >
                    <Copy size={18} />
                  </button>
                </div>

                <div className="border-t border-[#E5E7EB] pt-4">
                  <p className="text-xs text-[#8B8B8B] mb-1">Time Scanned</p>
                  <p className="text-sm font-thin text-[#636363]">{scannedData.timestamp}</p>
                </div>
              </div>

              {/* Account Selection */}
              <div className="mb-6 pb-6 border-b border-[#E5E7EB]">
                <p className="text-sm text-[#8B8B8B] mb-3">Pay From</p>
                <select
                  value={paymentAccount}
                  onChange={(e) => setPaymentAccount(e.target.value)}
                  className="w-full px-4 py-3 border border-[#D1D5DB] rounded-lg focus:border-[#662E91] focus:ring-1 focus:ring-[#662E91] outline-none text-sm"
                >
                  {accounts.map((account) => (
                    <option key={account.id} value={account.id}>
                      {account.name} - R{account.balance}
                    </option>
                  ))}
                </select>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setScanState('scanning')}
                  className="flex-1 px-6 py-3 border border-[#D1D5DB] rounded-lg text-[#636363] hover:bg-[#F8F9FA] transition-colors font-thin"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setScanState('otp')}
                  className="flex-1 px-6 py-3 bg-[#662E91] text-white rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin"
                >
                  Continue
                </button>
              </div>
            </div>
          </div>
        )}

        {scanState === 'otp' && scannedData && (
          <div className="max-w-lg mx-auto">
            {/* OTP Verification */}
            <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB] mb-6">
              <h2 className="text-xl font-thin text-[#662E91] mb-6">Verify Payment</h2>

              {/* Payment Summary */}
              <div className="bg-[#F0EAF4] rounded-xl p-4 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[#8B8B8B]">{scannedData.merchantName}</span>
                  <span className="font-thin text-[#662E91]">
                    R{scannedData.amount.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <p className="text-xs text-[#8B8B8B]">Pay from: {getSelectedAccount()?.name}</p>
              </div>

              {/* OTP Input */}
              <div className="mb-6">
                <label className="block text-sm font-thin text-[#636363] mb-4">
                  Enter OTP sent to your registered mobile number
                </label>
                <div className="flex justify-center gap-3">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      className="w-12 h-12 text-center border-2 border-[#B698C5] rounded-lg text-lg font-bold focus:outline-none focus:border-[#662E91] focus:bg-[#F0EAF4]"
                    />
                  ))}
                </div>
              </div>

              {/* Resend OTP */}
              <div className="text-center mb-6 pb-6 border-b border-[#E5E7EB]">
                <p className="text-xs text-[#8B8B8B]">
                  Didn't receive OTP? <button className="text-[#662E91] hover:underline font-thin">Resend</button>
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setScanState('preview')}
                  className="flex-1 px-6 py-3 border border-[#D1D5DB] rounded-lg text-[#636363] hover:bg-[#F8F9FA] transition-colors font-thin"
                >
                  Back
                </button>
                <button
                  onClick={handleConfirmPayment}
                  className="flex-1 px-6 py-3 bg-[#662E91] text-white rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin"
                >
                  Confirm Payment
                </button>
              </div>
            </div>
          </div>
        )}

        {scanState === 'success' && scannedData && (
          <div className="max-w-lg mx-auto">
            {/* Success Screen */}
            <div className="bg-white rounded-2xl p-8 border border-[#E5E7EB] text-center mb-6">
              <div className="w-16 h-16 bg-[#22c55e]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-[#22c55e]" />
              </div>

              <h2 className="text-2xl font-thin text-[#636363] mb-2">Payment Successful!</h2>
              <p className="text-sm text-[#8B8B8B] mb-6">
                Your payment has been processed successfully
              </p>

              {/* Receipt */}
              <div className="bg-[#F0EAF4] rounded-xl p-6 mb-6 text-left space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-[#E5E7EB]">
                  <span className="text-sm text-[#8B8B8B]">Merchant</span>
                  <span className="font-thin text-[#636363]">{scannedData.merchantName}</span>
                </div>

                <div className="flex justify-between items-center pb-4 border-b border-[#E5E7EB]">
                  <span className="text-sm text-[#8B8B8B]">Amount</span>
                  <span className="font-thin text-[#662E91]">
                    R{scannedData.amount.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
                  </span>
                </div>

                <div className="flex justify-between items-center pb-4 border-b border-[#E5E7EB]">
                  <span className="text-sm text-[#8B8B8B]">Reference</span>
                  <span className="font-mono text-xs text-[#636363]">{scannedData.reference}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#8B8B8B]">Account</span>
                  <span className="font-thin text-[#636363]">{getSelectedAccount()?.name}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3">
                <button
                  onClick={handleNewScan}
                  className="w-full px-6 py-3 bg-[#662E91] text-white rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin"
                >
                  Scan Another QR Code
                </button>
                <button
                  onClick={() => onNavigate?.('home')}
                  className="w-full px-6 py-3 border border-[#D1D5DB] rounded-lg text-[#636363] hover:bg-[#F8F9FA] transition-colors font-thin"
                >
                  Back to Home
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes scan-line {
          0% {
            top: 0;
          }
          50% {
            top: 50%;
          }
          100% {
            top: 100%;
          }
        }
      `}</style>
    </div>
  );
}

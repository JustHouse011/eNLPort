import { useState } from 'react';
import { ChevronDown, Plus, CheckCircle, X, Smartphone, Send, Bell, ArrowRight } from 'lucide-react';
import { MISSING_REQUIRED_FIELDS_ALERT } from '../utils/validationMessages';
import { showValidationAlert } from '../utils/alertHelper';

type PayShapTab = 'registration' | 'send' | 'request' | 'receive';

export function PayShapPage() {
  const [activeTab, setActiveTab] = useState<PayShapTab>('registration');

  // Form states
  const [mobileNumber, setMobileNumber] = useState('');
  const [bank, setBank] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [recipientNumber, setRecipientNumber] = useState('');
  const [sendAmount, setSendAmount] = useState('');
  const [requestAmount, setRequestAmount] = useState('');
  const [requestDescription, setRequestDescription] = useState('');
  const [payerNumber, setPayerNumber] = useState('');

  // Modal states
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const tabs = [
    { id: 'registration' as PayShapTab, label: 'Register ShapID', icon: Smartphone },
    { id: 'send' as PayShapTab, label: 'Send Money', icon: Send },
    { id: 'request' as PayShapTab, label: 'Request to Pay', icon: Bell },
    { id: 'receive' as PayShapTab, label: 'Receive Money', icon: ArrowRight },
  ];

  const banks = ['Absa', 'FNB', 'Nedbank', 'Standard Bank'];

  const handleRegistration = () => {
    if (!mobileNumber || !bank || !accountNumber) {
      showValidationAlert(MISSING_REQUIRED_FIELDS_ALERT);
      return;
    }
    setSuccessMessage('ShapID registered successfully!');
    setShowSuccessModal(true);
    // Reset form
    setMobileNumber('');
    setBank('');
    setAccountNumber('');
  };

  const handleSendMoney = () => {
    if (!recipientNumber || !sendAmount) {
      showValidationAlert(MISSING_REQUIRED_FIELDS_ALERT);
      return;
    }
    setSuccessMessage('Payment sent successfully!');
    setShowSuccessModal(true);
    // Reset form
    setRecipientNumber('');
    setSendAmount('');
  };

  const handleRequestPayment = () => {
    if (!payerNumber || !requestAmount || !requestDescription) {
      showValidationAlert(MISSING_REQUIRED_FIELDS_ALERT);
      return;
    }
    setSuccessMessage('Payment request sent successfully!');
    setShowSuccessModal(true);
    // Reset form
    setPayerNumber('');
    setRequestAmount('');
    setRequestDescription('');
  };

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-thin text-[#662E91] mb-6">PayShap</h1>
        <p className="text-lg font-light text-[#636363] mb-6">
          PayShap is South Africa's instant payment system that allows you to send and receive money instantly using just a mobile number.
        </p>

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 mb-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-thin transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#662E91] text-white'
                    : 'bg-[#F0EAF4] text-[#662E91] hover:bg-[#E5D9F2]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Registration Tab */}
      {activeTab === 'registration' && (
        <div className="max-w-4xl">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-border mb-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-[#662E91] rounded-full flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-thin text-[#662E91]">Register Your ShapID</h2>
                <p className="text-[#636363] font-light">Link your mobile number to create your ShapID</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  placeholder="071 234 5678"
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>

              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">
                  Bank
                </label>
                <div className="relative">
                  <select
                    value={bank}
                    onChange={(e) => setBank(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] appearance-none focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                  >
                    <option value="">Select Bank</option>
                    {banks.map((bankOption) => (
                      <option key={bankOption} value={bankOption}>{bankOption}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B8B8B] pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-thin text-[#662E91] mb-2">
                Account Number
              </label>
              <input
                type="text"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                placeholder="Enter your account number"
                className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
              />
            </div>

            <button
              onClick={handleRegistration}
              className="w-full bg-[#662E91] text-white py-3 rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin"
            >
              Register ShapID
            </button>
          </div>

          {/* Registration Steps Info */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
            <h3 className="text-xl font-thin text-[#662E91] mb-4">Registration Process</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-[#F0EAF4] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#662E91] font-thin text-sm">1</span>
                </div>
                <div>
                  <h4 className="text-lg font-thin text-[#662E91] mb-2">Access</h4>
                  <p className="text-[#636363] font-light">Open your banking app and navigate to the PayShap section.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-[#F0EAF4] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#662E91] font-thin text-sm">2</span>
                </div>
                <div>
                  <h4 className="text-lg font-thin text-[#662E91] mb-2">Create ShapID</h4>
                  <p className="text-[#636363] font-light">Link your mobile number to a transaction account.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-[#F0EAF4] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#662E91] font-thin text-sm">3</span>
                </div>
                <div>
                  <h4 className="text-lg font-thin text-[#662E91] mb-2">Select Primary</h4>
                  <p className="text-[#636363] font-light">Set your phone number as your Primary ShapID.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-[#F0EAF4] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#662E91] font-thin text-sm">4</span>
                </div>
                <div>
                  <h4 className="text-lg font-thin text-[#662E91] mb-2">Verification</h4>
                  <p className="text-[#636363] font-light">Confirm with OTP or biometric scan.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Send Money Tab */}
      {activeTab === 'send' && (
        <div className="max-w-4xl">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-border mb-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-[#662E91] rounded-full flex items-center justify-center">
                <Send className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-thin text-[#662E91]">Send Money</h2>
                <p className="text-[#636363] font-light">Transfer money instantly using a mobile number</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">
                  Recipient Mobile Number
                </label>
                <input
                  type="tel"
                  value={recipientNumber}
                  onChange={(e) => setRecipientNumber(e.target.value)}
                  placeholder="071 234 5678"
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>

              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">
                  Amount
                </label>
                <div className="flex items-center bg-[#662E91] rounded-xl overflow-hidden">
                  <div className="px-4 py-3 text-white font-thin">R</div>
                  <input
                    type="text"
                    value={sendAmount}
                    onChange={(e) => setSendAmount(e.target.value)}
                    placeholder="0.00"
                    className="flex-1 px-4 py-3 bg-[#662E91] text-white placeholder:text-white/70 text-sm font-light focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleSendMoney}
              className="w-full bg-[#662E91] text-white py-3 rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin"
            >
              Send Money
            </button>
          </div>

          {/* Send Money Steps Info */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
            <h3 className="text-xl font-thin text-[#662E91] mb-4">How It Works</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-[#F0EAF4] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#662E91] font-thin text-sm">1</span>
                </div>
                <div>
                  <h4 className="text-lg font-thin text-[#662E91] mb-2">Select Payment</h4>
                  <p className="text-[#636363] font-light">Choose "PayShap" in your banking app.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-[#F0EAF4] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#662E91] font-thin text-sm">2</span>
                </div>
                <div>
                  <h4 className="text-lg font-thin text-[#662E91] mb-2">Enter Details</h4>
                  <p className="text-[#636363] font-light">Enter the recipient's mobile number.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-[#F0EAF4] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#662E91] font-thin text-sm">3</span>
                </div>
                <div>
                  <h4 className="text-lg font-thin text-[#662E91] mb-2">Verify Recipient</h4>
                  <p className="text-[#636363] font-light">Confirm the recipient's name.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-[#F0EAF4] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#662E91] font-thin text-sm">4</span>
                </div>
                <div>
                  <h4 className="text-lg font-thin text-[#662E91] mb-2">Confirm</h4>
                  <p className="text-[#636363] font-light">Enter amount and PIN to authorize.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Request to Pay Tab */}
      {activeTab === 'request' && (
        <div className="max-w-4xl">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-border mb-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-[#662E91] rounded-full flex items-center justify-center">
                <Bell className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-thin text-[#662E91]">Request to Pay</h2>
                <p className="text-[#636363] font-light">Request payment from another PayShap user</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">
                  Payer Mobile Number
                </label>
                <input
                  type="tel"
                  value={payerNumber}
                  onChange={(e) => setPayerNumber(e.target.value)}
                  placeholder="071 234 5678"
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>

              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">
                  Amount
                </label>
                <div className="flex items-center bg-[#662E91] rounded-xl overflow-hidden">
                  <div className="px-4 py-3 text-white font-thin">R</div>
                  <input
                    type="text"
                    value={requestAmount}
                    onChange={(e) => setRequestAmount(e.target.value)}
                    placeholder="0.00"
                    className="flex-1 px-4 py-3 bg-[#662E91] text-white placeholder:text-white/70 text-sm font-light focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-thin text-[#662E91] mb-2">
                Description
              </label>
              <input
                type="text"
                value={requestDescription}
                onChange={(e) => setRequestDescription(e.target.value)}
                placeholder="What is this payment for?"
                className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
              />
            </div>

            <button
              onClick={handleRequestPayment}
              className="w-full bg-[#662E91] text-white py-3 rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin"
            >
              Send Payment Request
            </button>
          </div>

          {/* Request to Pay Steps Info */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
            <h3 className="text-xl font-thin text-[#662E91] mb-4">How It Works</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-[#F0EAF4] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#662E91] font-thin text-sm">1</span>
                </div>
                <div>
                  <h4 className="text-lg font-thin text-[#662E91] mb-2">Request Sent</h4>
                  <p className="text-[#636363] font-light">Send a request to the payer's ShapID.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-[#F0EAF4] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#662E91] font-thin text-sm">2</span>
                </div>
                <div>
                  <h4 className="text-lg font-thin text-[#662E91] mb-2">Push Notification</h4>
                  <p className="text-[#636363] font-light">Payer receives a secure notification.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-[#F0EAF4] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#662E91] font-thin text-sm">3</span>
                </div>
                <div>
                  <h4 className="text-lg font-thin text-[#662E91] mb-2">Approval</h4>
                  <p className="text-[#636363] font-light">Payer checks details and approves.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-[#F0EAF4] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#662E91] font-thin text-sm">4</span>
                </div>
                <div>
                  <h4 className="text-lg font-thin text-[#662E91] mb-2">Instant Settlement</h4>
                  <p className="text-[#636363] font-light">Payment is immediately transferred.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Receive Money Tab */}
      {activeTab === 'receive' && (
        <div className="max-w-4xl">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-border mb-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-[#662E91] rounded-full flex items-center justify-center">
                <ArrowRight className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-thin text-[#662E91]">Receive Money</h2>
                <p className="text-[#636363] font-light">How to receive PayShap payments</p>
              </div>
            </div>

            <div className="bg-[#F0EAF4] rounded-xl p-6 mb-6">
              <h3 className="text-lg font-thin text-[#662E91] mb-4">Your ShapID</h3>
              <p className="text-[#636363] font-light mb-2">Share this with people who want to send you money:</p>
              <div className="bg-white rounded-lg p-4 border border-[#662E91]">
                <p className="text-xl font-thin text-[#662E91] text-center">071 234 5678</p>
              </div>
            </div>

            <div className="text-center">
              <p className="text-[#636363] font-light">
                Payments sent to your ShapID will appear instantly in your bank account.
              </p>
            </div>
          </div>

          {/* Receive Money Steps Info */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
            <h3 className="text-xl font-thin text-[#662E91] mb-4">How It Works</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-thin text-[#662E91] mb-2">Share ID</h4>
                  <p className="text-[#636363] font-light">Share your registered mobile number (ShapID).</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-thin text-[#662E91] mb-2">Payment Initiated</h4>
                  <p className="text-[#636363] font-light">Sender initiates a PayShap transfer.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-thin text-[#662E91] mb-2">Instant Credit</h4>
                  <p className="text-[#636363] font-light">Funds reflect instantly in your account.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-lg font-thin text-[#662E91] mb-2">Confirmation</h4>
                  <p className="text-[#636363] font-light">Both parties receive instant confirmation.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>

            <h2 className="text-2xl font-thin text-[#662E91] mb-2">Success!</h2>
            <p className="text-[#636363] font-light mb-8">{successMessage}</p>

            <button
              onClick={() => setShowSuccessModal(false)}
              className="w-full bg-[#662E91] text-white py-3 rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

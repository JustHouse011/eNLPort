import { useState } from 'react';
import { ChevronDown, X, CheckCircle, Copy, Share2 } from 'lucide-react';
import bechaHeroImage from '../imports/2148956943-1.jpg';

type SendTab = 'how-it-works' | 'send';

export function SendPage() {
  const [activeTab, setActiveTab] = useState<SendTab>('how-it-works');
  const [amount, setAmount] = useState('');
  const [selectedAccount, setSelectedAccount] = useState('Becha Account');
  const [showResults, setShowResults] = useState(false);
  const [transactionCode, setTransactionCode] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  const generateTransactionCode = () => {
    // Generate a random 8-digit code
    const code = Math.floor(10000000 + Math.random() * 90000000).toString();
    return code;
  };

  const handleConfirm = () => {
    if (amount) {
      const code = generateTransactionCode();
      setTransactionCode(code);
      setShowResults(true);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(transactionCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleNewTransaction = () => {
    setShowResults(false);
    setAmount('');
    setTransactionCode('');
  };

  return (
    <div className="p-4 md:p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-thin text-[#662E91] mb-6">Send Money - Becha</h1>

        {/* Tabs */}
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab('how-it-works')}
            className={`px-6 py-2.5 rounded-xl text-sm font-thin transition-colors ${
              activeTab === 'how-it-works'
                ? 'bg-[#662E91] text-white'
                : 'bg-[#F0EAF4] text-[#662E91] hover:bg-[#E5D9F2]'
            }`}
          >
            How it Works
          </button>
          <button
            onClick={() => setActiveTab('send')}
            className={`px-6 py-2.5 rounded-xl text-sm font-thin transition-colors ${
              activeTab === 'send'
                ? 'bg-[#662E91] text-white'
                : 'bg-[#F0EAF4] text-[#662E91] hover:bg-[#E5D9F2]'
            }`}
          >
            Becha
          </button>
        </div>
      </div>

      {/* How It Works Tab */}
      {activeTab === 'how-it-works' && (
        <div className="max-w-4xl">
          {/* Hero Section */}
          <div className="relative overflow-hidden rounded-2xl p-8 sm:p-12 mb-8 text-white min-h-[300px] flex items-center">
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${bechaHeroImage})` }}
            />
            {/* Purple Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#662E91]/85 to-[#8B4DB8]/85" />

            <div className="relative z-10 max-w-2xl">
              <h2 className="text-3xl font-thin mb-6">
                <span className="font-bold">Becha your mpintshi!</span> - Send money fast, easy and secure with Becha.
              </h2>
              <button
                onClick={() => setActiveTab('send')}
                className="bg-white text-[#662E91] px-8 py-3 rounded-xl font-thin hover:bg-gray-100 transition-colors"
              >
                Try it Now!
              </button>
            </div>
          </div>

          {/* Info Card */}
          <div className="bg-white rounded-2xl p-6 border-2 border-[#662E91] shadow-sm mb-8">
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 rounded-full bg-[#662E91] flex items-center justify-center">
                  <span className="text-white font-bold text-lg">!</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-bold text-[#662E91] uppercase mb-1">*Please Note</p>
                <p className="text-sm font-thin text-[#636363]">
                  You can only send money to yourself and share the details with others.
                </p>
              </div>
            </div>
          </div>

          {/* How It Works Steps */}
          <div className="bg-white rounded-2xl p-8 border border-border">
            <h3 className="text-xl font-thin text-[#662E91] mb-6">How Becha Works</h3>
            <div className="space-y-6">
              <div className="flex flex-col gap-4 sm:flex-row">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#662E91] text-white flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h4 className="font-thin text-[#636363] mb-1">Select Your Account</h4>
                  <p className="text-sm font-light text-[#8B8B8B]">
                    Choose the account you want to send money from
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#662E91] text-white flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h4 className="font-thin text-[#636363] mb-1">Enter Amount</h4>
                  <p className="text-sm font-light text-[#8B8B8B]">
                    Specify the amount you want to send
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#662E91] text-white flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h4 className="font-thin text-[#636363] mb-1">Generate Code</h4>
                  <p className="text-sm font-light text-[#8B8B8B]">
                    Get a unique code to share with the recipient
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#662E91] text-white flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <h4 className="font-thin text-[#636363] mb-1">Share & Collect</h4>
                  <p className="text-sm font-light text-[#8B8B8B]">
                    Share the code with anyone - they can collect at any ATM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button className="px-8 py-3 bg-white border border-[#B698C5] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors">
              Back
            </button>
            <button
              onClick={() => setActiveTab('send')}
              className="px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
            >
              Becha
            </button>
          </div>
        </div>
      )}

      {/* Send Tab */}
      {activeTab === 'send' && !showResults && (
        <div className="max-w-4xl">
          {/* Pay From Section */}
          <div className="mb-6">
            <h3 className="text-sm font-thin text-[#662E91] mb-3">Pay from</h3>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-full bg-[#662E91] flex items-center justify-center">
                    <span className="text-white text-base font-thin">N</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 flex-1">
                    <div>
                      <p className="text-xs font-thin text-[#662E91] uppercase mb-1">Becha Account</p>
                      <p className="text-sm font-light text-[#636363] mb-0.5">Account 1026738902</p>
                      <p className="text-xs font-light text-[#8B8B8B]">Nthabeleng Likotsi</p>
                    </div>
                    <div>
                      <p className="text-xs font-thin text-[#636363] mb-1">Available Balance</p>
                      <p className="text-sm font-light text-[#636363]">R 2,168.57</p>
                    </div>
                    <div>
                      <p className="text-xs font-thin text-[#636363] mb-1">Current Balance</p>
                      <p className="text-sm font-light text-[#636363]">R 2,168.57</p>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-[#F0EAF4] rounded-lg transition-colors">
                    <X className="w-5 h-5 text-[#662E91]" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Amount Section */}
          <div className="mb-8">
            <h3 className="text-sm font-thin text-[#662E91] mb-3">Select Amount</h3>
            <div className="flex items-center bg-[#B698C5] rounded-xl overflow-hidden max-w-sm">
              <div className="px-6 py-4 text-white font-thin text-lg">R</div>
              <input
                type="text"
                placeholder="450.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="flex-1 px-6 py-4 bg-[#662E91] text-white placeholder:text-white/70 text-lg font-light focus:outline-none"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button
              onClick={() => setAmount('')}
              className="px-8 py-3 bg-white border border-[#B698C5] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              className="px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!amount}
            >
              Confirm
            </button>
          </div>

          {/* Info Note */}
          <div className="bg-white rounded-2xl p-6 border border-[#662E91] shadow-sm mt-8 max-w-2xl">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 rounded-full bg-[#662E91] flex items-center justify-center">
                  <span className="text-white font-bold text-lg">!</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-bold text-[#662E91] uppercase mb-1">Important</p>
                <p className="text-sm font-thin text-[#636363]">
                  After confirmation, you will receive a unique code that can be shared with anyone to collect the money at any ATM.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results Screen */}
      {activeTab === 'send' && showResults && (
        <div className="max-w-4xl">
          {/* Success Message */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-border mb-6 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
            </div>
            <h2 className="text-2xl font-thin text-[#662E91] mb-2">Money Sent Successfully!</h2>
            <p className="text-sm font-light text-[#8B8B8B]">
              Your Becha transaction has been completed
            </p>
          </div>

          {/* Transaction Details */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-border mb-6">
            <h3 className="text-lg font-thin text-[#662E91] mb-6">Transaction Details</h3>

            <div className="space-y-4">
              <div className="flex justify-between py-3 border-b border-border">
                <span className="text-sm font-light text-[#8B8B8B]">Amount Sent</span>
                <span className="text-sm font-thin text-[#636363]">R {parseFloat(amount).toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>

              <div className="flex justify-between py-3 border-b border-border">
                <span className="text-sm font-light text-[#8B8B8B]">From Account</span>
                <span className="text-sm font-thin text-[#636363]">Becha Account - 1026738902</span>
              </div>

              <div className="flex justify-between py-3 border-b border-border">
                <span className="text-sm font-light text-[#8B8B8B]">Date & Time</span>
                <span className="text-sm font-thin text-[#636363]">
                  {new Date().toLocaleDateString('en-ZA', { day: '2-digit', month: 'short', year: 'numeric' })} at {new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>

              <div className="flex justify-between py-3">
                <span className="text-sm font-light text-[#8B8B8B]">Transaction ID</span>
                <span className="text-sm font-thin text-[#636363]">TXN{Date.now().toString().slice(-8)}</span>
              </div>
            </div>
          </div>

          {/* Collection Code */}
          <div className="bg-gradient-to-br from-[#662E91] to-[#8B4DB8] rounded-2xl p-8 shadow-lg mb-6 text-white">
            <h3 className="text-lg font-thin mb-2 text-center">Collection Code</h3>
            <p className="text-sm font-light text-white/80 text-center mb-6">
              Share this code with the recipient to collect cash at any ATM
            </p>

            <div className="bg-white/10 rounded-xl p-6 mb-4 backdrop-blur-sm">
              <p className="text-5xl font-bold text-center tracking-wider mb-2 font-mono">
                {transactionCode}
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleCopyCode}
                className="flex-1 bg-white text-[#662E91] px-6 py-3 rounded-xl font-thin hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
              >
                <Copy className="w-5 h-5" />
                {copiedCode ? 'Copied!' : 'Copy Code'}
              </button>
              <button className="flex-1 bg-white/20 text-white px-6 py-3 rounded-xl font-thin hover:bg-white/30 transition-colors flex items-center justify-center gap-2 backdrop-blur-sm">
                <Share2 className="w-5 h-5" />
                Share Code
              </button>
            </div>
          </div>

          {/* Important Notice */}
          <div className="bg-white rounded-2xl p-6 border border-[#662E91] shadow-sm mb-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 rounded-full bg-[#662E91] flex items-center justify-center">
                  <span className="text-white font-bold text-lg">!</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-bold text-[#662E91] uppercase mb-1">Important</p>
                <ul className="text-sm font-thin text-[#636363] space-y-1 list-disc list-inside">
                  <li>This code is valid for 30 days</li>
                  <li>The recipient can collect this money at any ATM</li>
                  <li>Keep this code secure and only share with the intended recipient</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleNewTransaction}
              className="px-8 py-3 bg-white border border-[#B698C5] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
            >
              Becha More Money
            </button>
            <button
              onClick={() => setActiveTab('how-it-works')}
              className="px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

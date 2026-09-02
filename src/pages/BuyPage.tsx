import { useState, useRef } from 'react';
import { ChevronDown, CheckCircle, X } from 'lucide-react';
import {
  INVALID_AMOUNT_MESSAGE,
  INVALID_STAKE_AMOUNT_MESSAGE,
  INVALID_OTP_MESSAGE,
  PLEASE_ENTER_CELLPHONE_NUMBER_MESSAGE,
  PLEASE_ENTER_METER_NUMBER_MESSAGE,
  PLEASE_ENTER_SELECTION_MESSAGE,
  PLEASE_ENTER_YOUR_NUMBERS_MESSAGE,
  PLEASE_SELECT_BETTING_MARKET_MESSAGE,
  PLEASE_SELECT_LOTTO_TYPE_MESSAGE,
  PLEASE_SELECT_PREPAID_VALUE_MESSAGE,
  PLEASE_SELECT_VOUCHER_MESSAGE,
} from '../utils/validationMessages';
import { showValidationAlert } from '../utils/alertHelper';
import vodacomLogo from '../imports/images.jpeg';
import mtnLogo from '../imports/images.png';
import telkomLogo from '../imports/unnamed.jpg';
import cellcLogo from '../imports/Cell-C-PR-e1736424591250.jpg';
import holaLogo from '../imports/images__1_.jpeg';
import netflixLogo from '../imports/images__1_.png';
import showmaxLogo from '../imports/images__2_.png';
import dstvLogo from '../imports/dstv-1500-800.jpg';
import uberLogo from '../imports/images__3_.png';
import spotifyLogo from '../imports/images__4_.png';
import googlePlayLogo from '../imports/images-1.jpeg';
import playstationLogo from '../imports/images-1.png';
import pubgLogo from '../imports/images__1_-1.jpeg';

type BuyTab = 'airtime' | 'electricity' | 'voucher' | 'lotto' | 'sports';
type VoucherType = 'entertainment' | 'lifestyle' | 'betting';

export function BuyPage() {
  const [activeTab, setActiveTab] = useState<BuyTab>('airtime');
  const [selectedAccount, setSelectedAccount] = useState('becha');
  const [accountsOpen, setAccountsOpen] = useState(false);
  const [selectedNetwork, setSelectedNetwork] = useState('');
  const [bundleType, setBundleType] = useState('');
  const [bundleTypeOpen, setBundleTypeOpen] = useState(false);
  const [prepaidValueOpen, setPrepaidValueOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState('');
  const [cellNumber, setCellNumber] = useState('');
  const [voucherType, setVoucherType] = useState<VoucherType>('entertainment');
  const [selectedVoucher, setSelectedVoucher] = useState('');
  const [purchaseAmount, setPurchaseAmount] = useState('');
  const [sendingAsGift, setSendingAsGift] = useState(false);
  const [lottoType, setLottoType] = useState('Lotto');
  const [lottoNumbers, setLottoNumbers] = useState('');
  const [lottoAmount, setLottoAmount] = useState('');
  const [bettingMarket, setBettingMarket] = useState('');
  const [bettingSelection, setBettingSelection] = useState('');
  const [bettingStake, setBettingStake] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [meterNumber, setMeterNumber] = useState('');
  const [electricityToken, setElectricityToken] = useState('');
  const [voucherCode, setVoucherCode] = useState('');
  const [successDetails, setSuccessDetails] = useState({
    type: '',
    amount: '',
    network: '',
    recipient: '',
  });

  const accounts = [
    {
      id: 'becha',
      accountType: 'Nala Account',
      accountNumber: '1026738902',
      name: 'Nthabeleng Likotsi',
      balance: '2,168.57'
    },
    {
      id: 'nala',
      accountType: 'iMbewu Account',
      accountNumber: '5792',
      name: 'Nthabeleng Likotsi',
      balance: '1,850.00'
    },
    {
      id: 'owner',
      accountType: 'Owner Account',
      accountNumber: '7164',
      name: 'Bongani Nombamba',
      balance: '128,000.00'
    }
  ];

  const getSelectedAccountDetails = () => {
    return accounts.find(acc => acc.id === selectedAccount) || accounts[0];
  };

  const otpRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  const handleAirtimePurchase = () => {
    if (selectedNetwork && bundleType && selectedValue && cellNumber) {
      const networkName = networks.find(n => n.id === selectedNetwork)?.name || '';
      setSuccessDetails({
        type: bundleType,
        amount: selectedValue,
        network: networkName,
        recipient: cellNumber,
      });
      setShowSuccess(true);
    }
  };

  const handleNewPurchase = () => {
    setShowSuccess(false);
    setSelectedNetwork('');
    setBundleType('');
    setSelectedValue('');
    setCellNumber('');
    setSelectedVoucher('');
    setPurchaseAmount('');
    setMeterNumber('');
    setElectricityToken('');
    setVoucherCode('');
    setLottoType('Lotto');
    setLottoNumbers('');
    setLottoAmount('');
    setBettingMarket('');
    setBettingSelection('');
    setBettingStake('');
  };

  const handleElectricityPurchase = () => {
    if (!selectedValue) {
      showValidationAlert(PLEASE_SELECT_PREPAID_VALUE_MESSAGE);
      return;
    }
    if (!meterNumber) {
      showValidationAlert(PLEASE_ENTER_METER_NUMBER_MESSAGE);
      return;
    }
    if (!cellNumber) {
      showValidationAlert(PLEASE_ENTER_CELLPHONE_NUMBER_MESSAGE);
      return;
    }
    setShowOtpModal(true);
  };

  const handleVoucherPurchase = () => {
    if (!selectedVoucher) {
      showValidationAlert(PLEASE_SELECT_VOUCHER_MESSAGE);
      return;
    }
    if (!purchaseAmount || parseFloat(purchaseAmount) <= 0) {
      showValidationAlert(INVALID_AMOUNT_MESSAGE);
      return;
    }
    if (!cellNumber) {
      showValidationAlert(PLEASE_ENTER_CELLPHONE_NUMBER_MESSAGE);
      return;
    }
    setShowOtpModal(true);
  };

  const handleLottoPurchase = () => {
    if (!lottoType) {
      showValidationAlert(PLEASE_SELECT_LOTTO_TYPE_MESSAGE);
      return;
    }
    if (!lottoNumbers) {
      showValidationAlert(PLEASE_ENTER_YOUR_NUMBERS_MESSAGE);
      return;
    }
    if (!lottoAmount || parseFloat(lottoAmount) <= 0) {
      showValidationAlert(INVALID_AMOUNT_MESSAGE);
      return;
    }
    if (!cellNumber) {
      showValidationAlert(PLEASE_ENTER_CELLPHONE_NUMBER_MESSAGE);
      return;
    }
    setShowOtpModal(true);
  };

  const handleSportsPurchase = () => {
    if (!bettingMarket) {
      showValidationAlert(PLEASE_SELECT_BETTING_MARKET_MESSAGE);
      return;
    }
    if (!bettingSelection) {
      showValidationAlert(PLEASE_ENTER_SELECTION_MESSAGE);
      return;
    }
    if (!bettingStake || parseFloat(bettingStake) <= 0) {
      showValidationAlert(INVALID_STAKE_AMOUNT_MESSAGE);
      return;
    }
    if (!cellNumber) {
      showValidationAlert(PLEASE_ENTER_CELLPHONE_NUMBER_MESSAGE);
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

    if (activeTab === 'electricity') {
      const token = Math.floor(10000000000000000000 + Math.random() * 90000000000000000000).toString();
      setElectricityToken(token);
      setSuccessDetails({
        type: 'Electricity',
        amount: selectedValue,
        network: 'Prepaid Electricity',
        recipient: meterNumber,
      });
    } else if (activeTab === 'voucher') {
      const code = Math.random().toString(36).substring(2, 15).toUpperCase();
      setVoucherCode(code);
      const voucherName = vouchers.find(v => v.id === selectedVoucher)?.name || '';
      setSuccessDetails({
        type: `${voucherName} Voucher`,
        amount: `R ${purchaseAmount}`,
        network: voucherName,
        recipient: cellNumber,
      });
    } else if (activeTab === 'lotto') {
      const code = Math.random().toString(36).substring(2, 12).toUpperCase();
      setVoucherCode(code);
      setSuccessDetails({
        type: `${lottoType} Ticket`,
        amount: `R ${lottoAmount}`,
        network: lottoType,
        recipient: `${lottoNumbers} | ${cellNumber}`,
      });
    } else if (activeTab === 'sports') {
      const code = Math.random().toString(36).substring(2, 12).toUpperCase();
      setVoucherCode(code);
      setSuccessDetails({
        type: `${bettingMarket} Bet`,
        amount: `R ${bettingStake}`,
        network: bettingSelection,
        recipient: cellNumber,
      });
    }

    setShowOtpModal(false);
    setShowSuccess(true);
    setOtp(['', '', '', '']);
  };

  const tabs = [
    { id: 'airtime' as BuyTab, label: 'Airtime & Data' },
    { id: 'electricity' as BuyTab, label: 'Electricity' },
    { id: 'voucher' as BuyTab, label: 'Voucher' },
    { id: 'lotto' as BuyTab, label: 'Lotto' },
    { id: 'sports' as BuyTab, label: 'Sports Betting' },
  ];

  const networks = [
    { id: 'vodacom', name: 'Vodacom', color: '#E60000', logo: vodacomLogo },
    { id: 'mtn', name: 'MTN', color: '#FFCC00', logo: mtnLogo },
    { id: 'telkom', name: 'Telkom', color: '#0085CA', logo: telkomLogo },
    { id: 'cellc', name: 'Cell C', color: '#0095DA', logo: cellcLogo },
    { id: 'hola', name: 'Hola Data', color: '#FF69B4', logo: holaLogo },
  ];

  const bundleTypes = ['Airtime', 'Data'];

  const prepaidValues = [
    'R5',
    'R25',
    'R30',
    'R60',
    'R100',
    'R180',
    'R500',
  ];

  const vouchers = [
    { id: 'netflix', name: 'Netflix', color: '#E50914', logo: netflixLogo },
    { id: 'showmax', name: 'Spotify', color: '#FF0050', logo: showmaxLogo },
    { id: 'dstv', name: 'DSTV', color: '#0066CC', logo: dstvLogo },
    { id: 'uber', name: 'Play Station', color: '#5FB709', logo: uberLogo },
    { id: 'spotify', name: 'PUGB', color: '#1DB954', logo: spotifyLogo },
    { id: 'google-play', name: 'Showmax', color: '#01875F', logo: googlePlayLogo },
    { id: 'playstation', name: 'Uber Eats', color: '#003087', logo: playstationLogo },
    { id: 'pubg', name: 'Google Play', color: '#F2A900', logo: pubgLogo },
  ];

  const lottoTypes = ['Lotto', 'PowerBall', 'Daily Lotto'];
  const bettingMarkets = ['Soccer', 'Horse Racing', 'Basketball', 'Tennis'];

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-thin text-[#662E91] mb-6">Buy</h1>

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2.5 rounded-full text-sm font-thin transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#662E91] text-white'
                  : 'bg-[#F0EAF4] text-[#662E91] hover:bg-[#E5D9F2]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Airtime & Data Tab */}
      {activeTab === 'airtime' && !showSuccess && (
        <div className="max-w-4xl">
          {/* Pay From Section */}
          <div className="mb-6">
            <h3 className="text-sm font-thin text-[#662E91] mb-3">Pay from</h3>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4 flex-1 w-full md:items-center">
                  <div className="w-12 h-12 rounded-full bg-[#662E91] flex items-center justify-center">
                    <span className="text-white text-base font-thin">N</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
                    <div>
                      <p className="text-xs font-thin text-[#662E91] uppercase mb-1">Nala Account</p>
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
                </div>
                <ChevronDown className="w-5 h-5 text-[#8B8B8B]" />
              </div>
            </div>
          </div>

          {/* Purchase Form */}
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-border">
            {/* Choose Mobile Network */}
            <div className="mb-6">
              <label className="block text-sm font-thin text-[#662E91] mb-3">
                Choose Mobile Network
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
                {networks.map((network) => (
                  <button
                    key={network.id}
                    onClick={() => setSelectedNetwork(network.id)}
                    className={`p-4 bg-white border-2 rounded-xl transition-all hover:border-[#662E91] ${
                      selectedNetwork === network.id
                        ? 'border-[#662E91] ring-2 ring-[#B698C5]'
                        : 'border-border'
                    }`}
                  >
                    <div className="aspect-square flex items-center justify-center">
                      <div className="text-center w-full">
                        <div className="w-full h-16 mx-auto mb-2 flex items-center justify-center">
                          <img
                            src={network.logo}
                            alt={network.name}
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                        <p className="text-xs font-thin text-[#636363]">{network.name}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Bundle Type and Cell Number */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">
                  Select Bundle Type
                </label>
                <div className="relative">
                  <button
                    onClick={() => setBundleTypeOpen(!bundleTypeOpen)}
                    className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                  >
                    <span>{bundleType || 'Select Airtime or Data'}</span>
                    <ChevronDown className="w-5 h-5 text-[#8B8B8B]" />
                  </button>
                  {bundleTypeOpen && (
                    <div className="absolute z-50 w-full mt-1 bg-white border border-border rounded-xl shadow-lg overflow-hidden">
                      {bundleTypes.map((type) => (
                        <button
                          key={type}
                          onClick={() => {
                            setBundleType(type);
                            setBundleTypeOpen(false);
                          }}
                          className="w-full px-4 py-3 text-left text-sm font-light text-[#636363] hover:bg-[#B698C5] hover:text-white transition-colors"
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">
                  Cellphone Number
                </label>
                <input
                  type="text"
                  placeholder="083 022 5068"
                  value={cellNumber}
                  onChange={(e) => setCellNumber(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>
            </div>

            {/* Prepaid Value */}
            <div className="mb-6">
              <label className="block text-sm font-thin text-[#662E91] mb-2">
                Prepaid Value
              </label>
              <div className="relative">
                <button
                  onClick={() => setPrepaidValueOpen(!prepaidValueOpen)}
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                >
                  <span>{selectedValue || 'Select Amount'}</span>
                  <ChevronDown className="w-5 h-5 text-[#8B8B8B]" />
                </button>
                {prepaidValueOpen && (
                  <div className="absolute z-50 w-full mt-1 bg-white border border-border rounded-xl shadow-lg overflow-hidden max-h-64 overflow-y-auto">
                    {prepaidValues.map((value, index) => (
                      <button
                        key={value}
                        onClick={() => {
                          setSelectedValue(value);
                          setPrepaidValueOpen(false);
                        }}
                        className={`w-full px-4 py-3 text-left text-sm font-light transition-colors ${
                          index === 0 && !selectedValue
                            ? 'bg-[#B698C5] text-white'
                            : selectedValue === value
                            ? 'bg-[#B698C5] text-white'
                            : 'text-[#636363] hover:bg-[#F0EAF4]'
                        }`}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                onClick={() => {
                  setSelectedNetwork('');
                  setBundleType('');
                  setSelectedValue('');
                  setCellNumber('');
                }}
                className="px-8 py-3 bg-white border border-[#B698C5] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAirtimePurchase}
                disabled={!selectedNetwork || !bundleType || !selectedValue || !cellNumber}
                className="px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Purchase
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Screen */}
      {(activeTab === 'airtime' || activeTab === 'lotto' || activeTab === 'sports') && showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 sm:p-8">
          <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Success Message */}
            <div className="text-center mb-6">
              <div className="flex justify-center mb-4">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
              </div>
              <h2 className="text-2xl font-thin text-[#662E91] mb-2">
                {activeTab === 'lotto' && 'Lotto Purchase Successful!'}
                {activeTab === 'sports' && 'Sports Betting Purchase Successful!'}
                {activeTab === 'airtime' && 'Purchase Successful!'}
              </h2>
              <p className="text-sm font-light text-[#8B8B8B]">
                {activeTab === 'lotto' && `Your ${lottoType.toLowerCase()} ticket has been purchased successfully`}
                {activeTab === 'sports' && `Your ${bettingMarket.toLowerCase()} bet has been placed successfully`}
                {activeTab === 'airtime' && `Your ${successDetails.type.toLowerCase()} has been purchased successfully`}
              </p>
            </div>

            {/* Transaction Details */}
            <div className="bg-[#F8F9FA] rounded-xl p-6 mb-6">
              <h3 className="text-lg font-thin text-[#662E91] mb-4">Purchase Details</h3>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm font-light text-[#8B8B8B]">Type</span>
                  <span className="text-sm font-thin text-[#636363]">{successDetails.type}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm font-light text-[#8B8B8B]">Network</span>
                  <span className="text-sm font-thin text-[#636363]">{successDetails.network}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm font-light text-[#8B8B8B]">Amount</span>
                  <span className="text-sm font-thin text-[#636363]">{successDetails.amount}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm font-light text-[#8B8B8B]">Recipient</span>
                  <span className="text-sm font-thin text-[#636363]">{successDetails.recipient}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm font-light text-[#8B8B8B]">Date & Time</span>
                  <span className="text-sm font-thin text-[#636363]">
                    {new Date().toLocaleDateString('en-ZA', { day: '2-digit', month: 'short', year: 'numeric' })} at {new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm font-light text-[#8B8B8B]">Transaction ID</span>
                  <span className="text-sm font-thin text-[#636363]">TXN{Date.now().toString().slice(-8)}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                onClick={handleNewPurchase}
                className="flex-1 px-8 py-3 bg-white border border-[#B698C5] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
              >
                New Purchase
              </button>
              <button
                onClick={() => setShowSuccess(false)}
                className="flex-1 px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lotto Tab */}
      {activeTab === 'lotto' && (
        <div className="max-w-4xl">
          <div className="mb-6">
            <h3 className="text-sm font-thin text-[#662E91] mb-3">Pay from</h3>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4 flex-1 w-full md:items-center">
                  <div className="w-12 h-12 rounded-full bg-[#662E91] flex items-center justify-center">
                    <span className="text-white text-base font-thin">N</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
                    <div>
                      <p className="text-xs font-thin text-[#662E91] uppercase mb-1">Nala Account</p>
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
                </div>
                <ChevronDown className="w-5 h-5 text-[#8B8B8B]" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Lotto Type</label>
                <div className="space-y-2">
                  {lottoTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => setLottoType(type)}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-colors border ${lottoType === type ? 'border-[#662E91] bg-[#F0EAF4]' : 'border-border bg-white hover:border-[#662E91]'}`}
                    >
                      <span className="text-sm font-light text-[#636363]">{type}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Lotto Numbers</label>
                <input
                  type="text"
                  placeholder="e.g. 05 12 23 28 34 40"
                  value={lottoNumbers}
                  onChange={(e) => setLottoNumbers(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Stake Amount</label>
                <div className="flex items-center bg-[#B698C5] rounded-xl overflow-hidden max-w-xs">
                  <div className="px-4 py-3 text-white font-thin">R</div>
                  <input
                    type="text"
                    placeholder="0.00"
                    value={lottoAmount}
                    onChange={(e) => setLottoAmount(e.target.value)}
                    className="flex-1 px-4 py-3 bg-[#B698C5] text-white placeholder:text-white/70 text-sm font-light focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Cellphone Number</label>
                <input
                  type="text"
                  placeholder="083 022 5068"
                  value={cellNumber}
                  onChange={(e) => setCellNumber(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                onClick={() => {
                  setLottoType('Lotto');
                  setLottoNumbers('');
                  setLottoAmount('');
                  setCellNumber('');
                }}
                className="px-8 py-3 bg-white border border-[#B698C5] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleLottoPurchase}
                className="px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
              >
                Purchase Ticket
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sports Betting Tab */}
      {activeTab === 'sports' && (
        <div className="max-w-4xl">
          <div className="mb-6">
            <h3 className="text-sm font-thin text-[#662E91] mb-3">Pay from</h3>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4 flex-1 w-full md:items-center">
                  <div className="w-12 h-12 rounded-full bg-[#662E91] flex items-center justify-center">
                    <span className="text-white text-base font-thin">N</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
                    <div>
                      <p className="text-xs font-thin text-[#662E91] uppercase mb-1">Nala Account</p>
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
                </div>
                <ChevronDown className="w-5 h-5 text-[#8B8B8B]" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Betting Market</label>
                <div className="space-y-2">
                  {bettingMarkets.map((market) => (
                    <button
                      key={market}
                      onClick={() => setBettingMarket(market)}
                      className={`w-full text-left px-4 py-3 rounded-xl transition-colors border ${bettingMarket === market ? 'border-[#662E91] bg-[#F0EAF4]' : 'border-border bg-white hover:border-[#662E91]'}`}
                    >
                      <span className="text-sm font-light text-[#636363]">{market}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Selection</label>
                <input
                  type="text"
                  placeholder="e.g. Kaizer Chiefs to win"
                  value={bettingSelection}
                  onChange={(e) => setBettingSelection(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Stake Amount</label>
                <div className="flex items-center bg-[#B698C5] rounded-xl overflow-hidden max-w-xs">
                  <div className="px-4 py-3 text-white font-thin">R</div>
                  <input
                    type="text"
                    placeholder="0.00"
                    value={bettingStake}
                    onChange={(e) => setBettingStake(e.target.value)}
                    className="flex-1 px-4 py-3 bg-[#B698C5] text-white placeholder:text-white/70 text-sm font-light focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Cellphone Number</label>
                <input
                  type="text"
                  placeholder="083 022 5068"
                  value={cellNumber}
                  onChange={(e) => setCellNumber(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                onClick={() => {
                  setBettingMarket('');
                  setBettingSelection('');
                  setBettingStake('');
                  setCellNumber('');
                }}
                className="px-8 py-3 bg-white border border-[#B698C5] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSportsPurchase}
                className="px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
              >
                Place Bet
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Electricity Tab */}
      {activeTab === 'electricity' && (
        <div className="max-w-4xl">
          {/* Pay From Section */}
          <div className="mb-6">
            <h3 className="text-sm font-thin text-[#662E91] mb-3">Pay from</h3>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4 flex-1 w-full md:items-center">
                  <div className="w-12 h-12 rounded-full bg-[#662E91] flex items-center justify-center">
                    <span className="text-white text-base font-thin">N</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
                    <div>
                      <p className="text-xs font-thin text-[#662E91] uppercase mb-1">Nala Account</p>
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
                </div>
                <ChevronDown className="w-5 h-5 text-[#8B8B8B]" />
              </div>
            </div>
          </div>

          {/* Electricity Form */}
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">
                  Prepaid Value
                </label>
                <div className="relative">
                  <button
                    onClick={() => setPrepaidValueOpen(!prepaidValueOpen)}
                    className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                  >
                    <span className={selectedValue ? 'text-[#636363]' : 'text-[#8B8B8B]'}>{selectedValue || 'Select Prepaid Value'}</span>
                    <ChevronDown className="w-5 h-5 text-[#8B8B8B]" />
                  </button>
                  {prepaidValueOpen && (
                    <div className="absolute z-50 w-full mt-1 bg-white border border-border rounded-xl shadow-lg overflow-hidden max-h-64 overflow-y-auto">
                      {prepaidValues.map((value) => (
                        <button
                          key={value}
                          onClick={() => {
                            setSelectedValue(value);
                            setPrepaidValueOpen(false);
                          }}
                          className={`w-full px-4 py-3 text-left text-sm font-light transition-colors ${
                            selectedValue === value
                              ? 'bg-[#B698C5] text-white'
                              : 'text-[#636363] hover:bg-[#F0EAF4]'
                          }`}
                        >
                          {value}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">
                  Meter Number
                </label>
                <input
                  type="text"
                  placeholder="774420195829"
                  value={meterNumber}
                  onChange={(e) => setMeterNumber(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-thin text-[#662E91] mb-2">
                Cellphone Number
              </label>
              <input
                type="text"
                placeholder="083 022 5068"
                value={cellNumber}
                onChange={(e) => setCellNumber(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                onClick={() => {
                  setSelectedValue('');
                  setMeterNumber('');
                  setCellNumber('');
                }}
                className="px-8 py-3 bg-white border border-[#B698C5] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleElectricityPurchase}
                className="px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
              >
                Purchase
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Voucher Tab */}
      {activeTab === 'voucher' && (
        <div className="max-w-4xl">
          {/* Voucher Type Selection */}
          <div className="mb-6">
            <h3 className="text-sm font-thin text-[#662E91] mb-3">Select Voucher Type</h3>
            <div className="flex flex-col sm:flex-row gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="voucherType"
                  checked={voucherType === 'entertainment'}
                  onChange={() => setVoucherType('entertainment')}
                  className="w-4 h-4 text-[#662E91] border-gray-300 focus:ring-[#B698C5]"
                />
                <span className="text-sm font-thin text-[#636363]">Entertainment</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="voucherType"
                  checked={voucherType === 'lifestyle'}
                  onChange={() => setVoucherType('lifestyle')}
                  className="w-4 h-4 text-[#662E91] border-gray-300 focus:ring-[#B698C5]"
                />
                <span className="text-sm font-thin text-[#636363]">Lifestyle</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="voucherType"
                  checked={voucherType === 'betting'}
                  onChange={() => setVoucherType('betting')}
                  className="w-4 h-4 text-[#662E91] border-gray-300 focus:ring-[#B698C5]"
                />
                <span className="text-sm font-thin text-[#636363]">Betting</span>
              </label>
            </div>
          </div>

          {/* Pay From Section */}
          <div className="mb-6">
            <h3 className="text-sm font-thin text-[#662E91] mb-3">Pay from</h3>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4 flex-1 w-full md:items-center">
                  <div className="w-12 h-12 rounded-full bg-[#662E91] flex items-center justify-center">
                    <span className="text-white text-base font-thin">N</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
                    <div>
                      <p className="text-xs font-thin text-[#662E91] uppercase mb-1">Nala Account</p>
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
                </div>
                <ChevronDown className="w-5 h-5 text-[#8B8B8B]" />
              </div>
            </div>
          </div>

          {/* Voucher Form */}
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-border">
            {/* Select Your Voucher */}
            <div className="mb-6">
              <label className="block text-sm font-thin text-[#662E91] mb-3">
                Select Your Voucher
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {vouchers.map((voucher) => (
                  <button
                    key={voucher.id}
                    onClick={() => setSelectedVoucher(voucher.id)}
                    className={`p-4 bg-white border-2 rounded-xl transition-all hover:border-[#662E91] ${
                      selectedVoucher === voucher.id
                        ? 'border-[#662E91] ring-2 ring-[#B698C5]'
                        : 'border-border'
                    }`}
                  >
                    <div className="aspect-square flex items-center justify-center">
                      <div className="text-center w-full">
                        <div className="w-full h-16 mx-auto mb-2 flex items-center justify-center">
                          <img
                            src={voucher.logo}
                            alt={voucher.name}
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                        <p className="text-xs font-thin text-[#636363]">{voucher.name}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Purchase Amount */}
            <div className="mb-6">
              <label className="block text-sm font-thin text-[#662E91] mb-2">
                Purchase up to any amount
              </label>
              <div className="flex items-center bg-[#B698C5] rounded-xl overflow-hidden max-w-xs">
                <div className="px-4 py-3 text-white font-thin">R</div>
                <input
                  type="text"
                  placeholder="0.00"
                  value={purchaseAmount}
                  onChange={(e) => setPurchaseAmount(e.target.value)}
                  className="flex-1 px-4 py-3 bg-[#B698C5] text-white placeholder:text-white/70 text-sm font-light focus:outline-none"
                />
              </div>
            </div>

            {/* Sending as Gift Toggle */}
            <div className="mb-6">
              <label className="flex items-center gap-3 cursor-pointer w-fit">
                <span className="text-sm font-thin text-[#662E91]">Sending as Gift?</span>
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={sendingAsGift}
                    onChange={(e) => setSendingAsGift(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#B698C5]"></div>
                </div>
              </label>
            </div>

            {/* Cellphone Number */}
            <div className="mb-6">
              <label className="block text-sm font-thin text-[#662E91] mb-2">
                Cellphone Number
              </label>
              <input
                type="text"
                placeholder="083 227 8899"
                value={cellNumber}
                onChange={(e) => setCellNumber(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
              />
              <p className="text-xs font-light text-[#8B8B8B] mt-2">
                Please make sure that you have entered the correct details before proceeding.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                onClick={() => {
                  setSelectedVoucher('');
                  setPurchaseAmount('');
                  setCellNumber('');
                  setSendingAsGift(false);
                }}
                className="px-8 py-3 bg-white border border-[#B698C5] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleVoucherPurchase}
                className="px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
              >
                Purchase
              </button>
            </div>
          </div>
        </div>
      )}

      {/* OTP Modal */}
      {showOtpModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 sm:p-8">
          <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-thin text-[#662E91]">Verify Purchase</h2>
              <button onClick={() => setShowOtpModal(false)} className="text-[#8B8B8B] hover:text-[#662E91]">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mb-6">
              <p className="text-sm text-[#636363] font-light mb-6">Please enter the 4-digit OTP sent to your registered device to confirm this purchase.</p>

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
                    className="w-14 h-14 text-center text-2xl font-thin border-2 border-[#B698C5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#662E91] text-[#662E91]"
                  />
                ))}
              </div>

              <p className="text-xs text-[#8B8B8B] text-center font-light">Hint: Use any 4-digit code for testing</p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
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
      )}

      {/* Electricity Success Modal */}
      {activeTab === 'electricity' && showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 sm:p-8">
          <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="text-center mb-6">
              <div className="flex justify-center mb-4">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
              </div>
              <h2 className="text-2xl font-thin text-[#662E91] mb-2">Electricity Purchase Successful!</h2>
              <p className="text-sm font-light text-[#8B8B8B]">
                Your electricity has been purchased successfully
              </p>
            </div>

            <div className="bg-[#F8F9FA] rounded-xl p-6 mb-6">
              <h3 className="text-lg font-thin text-[#662E91] mb-4">Purchase Details</h3>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm font-light text-[#8B8B8B]">Amount</span>
                  <span className="text-sm font-thin text-[#636363]">{selectedValue}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm font-light text-[#8B8B8B]">Meter Number</span>
                  <span className="text-sm font-thin text-[#636363]">{meterNumber}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm font-light text-[#8B8B8B]">Notification Number</span>
                  <span className="text-sm font-thin text-[#636363]">{cellNumber}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm font-light text-[#8B8B8B]">Date & Time</span>
                  <span className="text-sm font-thin text-[#636363]">
                    {new Date().toLocaleDateString('en-ZA', { day: '2-digit', month: 'short', year: 'numeric' })} at {new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm font-light text-[#8B8B8B]">Transaction ID</span>
                  <span className="text-sm font-thin text-[#636363]">TXN{Date.now().toString().slice(-8)}</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-white rounded-lg border-2 border-dashed border-[#B698C5]">
                <p className="text-xs font-thin text-[#662E91] mb-2 uppercase text-center">Electricity Token</p>
                <p className="text-base font-thin text-[#662E91] text-center break-all">{electricityToken}</p>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                onClick={handleNewPurchase}
                className="flex-1 px-8 py-3 bg-white border border-[#B698C5] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
              >
                New Purchase
              </button>
              <button
                onClick={() => setShowSuccess(false)}
                className="flex-1 px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Voucher Success Modal */}
      {activeTab === 'voucher' && showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 sm:p-8">
          <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="text-center mb-6">
              <div className="flex justify-center mb-4">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
              </div>
              <h2 className="text-2xl font-thin text-[#662E91] mb-2">Voucher Purchase Successful!</h2>
              <p className="text-sm font-light text-[#8B8B8B]">
                Your {successDetails.network} voucher has been purchased successfully
              </p>
            </div>

            <div className="bg-[#F8F9FA] rounded-xl p-6 mb-6">
              <h3 className="text-lg font-thin text-[#662E91] mb-4">Purchase Details</h3>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm font-light text-[#8B8B8B]">Voucher</span>
                  <span className="text-sm font-thin text-[#636363]">{successDetails.network}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm font-light text-[#8B8B8B]">Amount</span>
                  <span className="text-sm font-thin text-[#636363]">{successDetails.amount}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm font-light text-[#8B8B8B]">Sent To</span>
                  <span className="text-sm font-thin text-[#636363]">{cellNumber}{sendingAsGift ? ' (Gift)' : ''}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm font-light text-[#8B8B8B]">Date & Time</span>
                  <span className="text-sm font-thin text-[#636363]">
                    {new Date().toLocaleDateString('en-ZA', { day: '2-digit', month: 'short', year: 'numeric' })} at {new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-sm font-light text-[#8B8B8B]">Transaction ID</span>
                  <span className="text-sm font-thin text-[#636363]">TXN{Date.now().toString().slice(-8)}</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-white rounded-lg border-2 border-dashed border-[#B698C5]">
                <p className="text-xs font-thin text-[#662E91] mb-2 uppercase text-center">Voucher Code</p>
                <p className="text-lg font-thin text-[#662E91] text-center tracking-wider">{voucherCode}</p>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                onClick={handleNewPurchase}
                className="flex-1 px-8 py-3 bg-white border border-[#B698C5] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
              >
                New Purchase
              </button>
              <button
                onClick={() => setShowSuccess(false)}
                className="flex-1 px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


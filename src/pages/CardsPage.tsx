import { useState } from 'react';
import { MoreHorizontal, Plus, ChevronDown, X, Lock, CreditCard, Eye, EyeOff, ShieldOff, Copy } from 'lucide-react';

interface CardRowProps {
  accountType: string;
  cardHolder: string;
  cardNumber: string;
  accountDebit: string;
  status: string;
  expiryDate: string;
  avatarBg: string;
  avatarText: string;
  avatarTextColor: string;
  onOrderCard: () => void;
  onShowLimits: () => void;
  onCancelCard: () => void;
  onShowMore: () => void;
}

function CardRow({ accountType, cardHolder, cardNumber, accountDebit, status, expiryDate, avatarBg, avatarText, avatarTextColor, onOrderCard, onShowLimits, onCancelCard, onShowMore }: CardRowProps) {
  return (
    <div className="mb-6">
      <h2 className="text-base md:text-lg font-thin text-[#662E91] mb-3">{accountType}</h2>

      <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-border">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
          <div className="flex items-start gap-4 md:items-center md:flex-1">
            {/* Avatar */}
            <div className={`w-12 h-12 rounded-full ${avatarBg} flex items-center justify-center flex-shrink-0`}>
              <span className={`${avatarTextColor} text-base font-thin uppercase`}>{avatarText}</span>
            </div>

            {/* Card Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-12 flex-1">
              <div>
                <p className="text-xs font-thin text-[#636363] mb-1">Card Holder</p>
                <p className="text-sm font-light text-[#636363]">{cardHolder}</p>
              </div>

              <div>
                <p className="text-xs font-thin text-[#636363] mb-1">Card Details</p>
                <p className="text-sm font-light text-[#636363] mb-0.5">{cardNumber}</p>
                <p className="text-xs font-light text-[#8B8B8B]">{accountDebit}</p>
              </div>

              <div>
                <p className="text-xs font-thin text-[#636363] mb-1">Card Status</p>
                <p className="text-sm font-light text-[#636363] mb-0.5">{status}</p>
                <p className="text-xs font-light text-[#8B8B8B]">Expires - {expiryDate}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 justify-start md:justify-end">
              <button
                onClick={onShowLimits}
                className="px-3 md:px-4 py-2 bg-[#F0EAF4] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#E5D9F2] transition-colors flex items-center gap-1"
              >
                Limits
                <MoreHorizontal className="w-3 h-3" />
              </button>
              <button
                onClick={onCancelCard}
                className="px-3 md:px-4 py-2 bg-[#F0EAF4] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#E5D9F2] transition-colors flex items-center gap-1"
              >
                Cancel
                <MoreHorizontal className="w-3 h-3" />
              </button>
              <button
                onClick={onShowMore}
                className="px-3 md:px-4 py-2 bg-[#F0EAF4] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#E5D9F2] transition-colors flex items-center gap-1"
              >
                More
                <MoreHorizontal className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Order New Card Button */}
        <div className="flex justify-end">
          <button
            onClick={onOrderCard}
            className="px-4 py-2 bg-white border border-[#662E91] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors flex items-center gap-2"
          >
            Order New Card
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function CardsPage() {
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showLimitsModal, setShowLimitsModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showMoreModal, setShowMoreModal] = useState(false);
  const [showCancelSuccess, setShowCancelSuccess] = useState(false);
  const [showViewPinModal, setShowViewPinModal] = useState(false);
  const [showChangePinModal, setShowChangePinModal] = useState(false);
  const [showBlockCardModal, setShowBlockCardModal] = useState(false);
  const [showBlockSuccess, setShowBlockSuccess] = useState(false);
  const [showPinChangeSuccess, setShowPinChangeSuccess] = useState(false);
  const [showVirtualForm, setShowVirtualForm] = useState(false);
  const [showVirtualSuccess, setShowVirtualSuccess] = useState(false);
  const [showVirtualCvv, setShowVirtualCvv] = useState(false);
  const [virtualAccount, setVirtualAccount] = useState('Nala Account');
  const [virtualName, setVirtualName] = useState('');
  const [virtualCardNumber, setVirtualCardNumber] = useState('');
  const [virtualCvv, setVirtualCvv] = useState('');
  const [virtualExpiry, setVirtualExpiry] = useState('');
  const [virtualLifetime, setVirtualLifetime] = useState('12');
  const [virtualAtmLimit, setVirtualAtmLimit] = useState('2000');
  const [virtualPosLimit, setVirtualPosLimit] = useState('8000');
  const [virtualOnlineLimit, setVirtualOnlineLimit] = useState('5000');
  const [virtualCopyStatus, setVirtualCopyStatus] = useState<'idle' | 'number' | 'cvv'>('idle');
  const [streetNumber, setStreetNumber] = useState('');
  const [streetName, setStreetName] = useState('');
  const [suburb, setSuburb] = useState('');
  const [city, setCity] = useState('');
  const [province, setProvince] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [atmLimit, setAtmLimit] = useState('5000');
  const [posLimit, setPosLimit] = useState('20000');
  const [onlineLimit, setOnlineLimit] = useState('10000');
  const [showPin, setShowPin] = useState(false);
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmNewPin, setConfirmNewPin] = useState('');

  const handleOrderCard = () => {
    setShowOrderForm(true);
  };

  const handleCancel = () => {
    setShowOrderForm(false);
    setStreetNumber('');
    setStreetName('');
    setSuburb('');
    setCity('');
    setProvince('');
    setPostalCode('');
  };

  const handleSubmit = () => {
    const today = new Date();
    const delivery = new Date(today);
    delivery.setDate(delivery.getDate() + 7);
    const deliveryDateStr = delivery.toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' });
    setDeliveryDate(deliveryDateStr);
    setShowOrderForm(false);
    setShowSuccess(true);
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
    setStreetNumber('');
    setStreetName('');
    setSuburb('');
    setCity('');
    setProvince('');
    setPostalCode('');
  };

  const handleShowLimits = () => {
    setShowLimitsModal(true);
  };

  const handleSaveLimits = () => {
    setShowLimitsModal(false);
  };

  const handleCancelCard = () => {
    setShowCancelModal(true);
  };

  const confirmCancelCard = () => {
    setShowCancelModal(false);
    setShowCancelSuccess(true);
  };

  const handleShowMore = () => {
    setShowMoreModal(true);
  };

  const handleViewPin = () => {
    setShowMoreModal(false);
    setShowViewPinModal(true);
  };

  const handleChangePin = () => {
    setShowMoreModal(false);
    setShowChangePinModal(true);
  };

  const handleBlockCard = () => {
    setShowMoreModal(false);
    setShowBlockCardModal(true);
  };

  const handleOpenVirtual = () => {
    setShowVirtualForm(true);
    setVirtualName('');
    setVirtualLifetime('12');
    setVirtualAtmLimit('2000');
    setVirtualPosLimit('8000');
    setVirtualOnlineLimit('5000');
    setVirtualCopyStatus('idle');
    setShowVirtualCvv(false);
  };

  const copyToClipboard = async (text: string, type: 'number' | 'cvv') => {
    try {
      await navigator.clipboard.writeText(text);
      setVirtualCopyStatus(type);
      window.setTimeout(() => setVirtualCopyStatus('idle'), 2000);
    } catch {
      setVirtualCopyStatus('idle');
    }
  };

  const generateVirtualDetails = () => {
    const rand = (len: number) => Array.from({ length: len }, () => Math.floor(Math.random() * 10)).join('');
    const number = `4052${rand(12)}`;
    const cvv = rand(3);
    const expiryDate = new Date();
    expiryDate.setMonth(expiryDate.getMonth() + Number(virtualLifetime));
    const expiryStr = expiryDate.toLocaleDateString('en-GB', { month: '2-digit', year: '2-digit' });
    setVirtualCardNumber(number);
    setVirtualCvv(cvv);
    setVirtualExpiry(expiryStr);
  };

  const handleCreateVirtual = () => {
    // in real app we'd call API here
    generateVirtualDetails();
    setShowVirtualForm(false);
    setShowVirtualSuccess(true);
    setShowVirtualCvv(false);
    setVirtualCopyStatus('idle');
  };

  const handleCloseVirtualSuccess = () => {
    setShowVirtualSuccess(false);
    setVirtualCardNumber('');
    setVirtualCvv('');
    setVirtualExpiry('');
    setShowVirtualCvv(false);
    setVirtualCopyStatus('idle');
  };

  const confirmBlockCard = () => {
    setShowBlockCardModal(false);
    setShowBlockSuccess(true);
  };

  const handlePinChangeSubmit = () => {
    if (newPin === confirmNewPin && newPin.length === 4) {
      setShowChangePinModal(false);
      setShowPinChangeSuccess(true);
      setCurrentPin('');
      setNewPin('');
      setConfirmNewPin('');
    }
  };

  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
        <div className="bg-white rounded-2xl p-12 max-w-2xl w-full shadow-2xl">
          <div className="text-center">
            <div className="w-20 h-20 bg-[#22c55e] rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <h2 className="text-3xl font-thin text-[#662E91] mb-4">Card Order Successful!</h2>

            <p className="text-lg text-[#636363] font-light mb-8">
              Your new card has been ordered successfully and will be delivered to:
            </p>

            <div className="bg-[#F0EAF4] rounded-xl p-6 mb-8 text-left">
              <p className="text-sm font-thin text-[#662E91] mb-2">Delivery Address:</p>
              <p className="text-base font-light text-[#636363]">
                {streetNumber} {streetName}
              </p>
              <p className="text-base font-light text-[#636363]">
                {suburb}, {city}
              </p>
              <p className="text-base font-light text-[#636363]">
                {province}, {postalCode}
              </p>
              <p className="text-sm font-thin text-[#662E91] mt-4">
                Expected Delivery: {deliveryDate}
              </p>
            </div>

            <p className="text-sm text-[#8B8B8B] font-light mb-8">
              You will receive a notification once your card has been dispatched. Please allow 5-7 business days for delivery.
            </p>

            <button
              onClick={handleCloseSuccess}
              className="w-full bg-[#662E91] text-white py-4 rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin text-base"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showOrderForm) {
    return (
      <div className="p-4 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-4xl font-thin text-[#662E91]">Order New Card</h1>
        </div>

        {/* Account Selection */}
        <div className="mb-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <div className="w-12 h-12 rounded-full bg-[#662E91] flex items-center justify-center">
                  <span className="text-white text-base font-thin">E</span>
                </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 flex-1">
                  <div>
                    <p className="text-xs font-thin text-[#662E91] uppercase mb-1">NALA ACCOUNT</p>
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

        {/* Address Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8">
          {/* Left Column */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-thin text-[#662E91] mb-2">Street Number</label>
              <input
                type="text"
                placeholder="eg 4"
                value={streetNumber}
                onChange={(e) => setStreetNumber(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
              />
            </div>

            <div>
              <label className="block text-sm font-thin text-[#662E91] mb-2">Suburb</label>
              <input
                type="text"
                placeholder="Enter Suburb"
                value={suburb}
                onChange={(e) => setSuburb(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
              />
            </div>

            <div>
              <label className="block text-sm font-thin text-[#662E91] mb-2">Province</label>
              <div className="relative">
                <select
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] appearance-none focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                >
                  <option value="">Select Province</option>
                  <option value="Gauteng">Gauteng</option>
                  <option value="Western Cape">Western Cape</option>
                  <option value="KwaZulu-Natal">KwaZulu-Natal</option>
                  <option value="Eastern Cape">Eastern Cape</option>
                  <option value="Free State">Free State</option>
                  <option value="Limpopo">Limpopo</option>
                  <option value="Mpumalanga">Mpumalanga</option>
                  <option value="Northern Cape">Northern Cape</option>
                  <option value="North West">North West</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B8B8B] pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-thin text-[#662E91] mb-2">Street Name</label>
              <input
                type="text"
                placeholder="Enter Street Name"
                value={streetName}
                onChange={(e) => setStreetName(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
              />
            </div>

            <div>
              <label className="block text-sm font-thin text-[#662E91] mb-2">City</label>
              <input
                type="text"
                placeholder="Enter City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
              />
            </div>

            <div>
              <label className="block text-sm font-thin text-[#662E91] mb-2">Postal Code</label>
              <input
                type="text"
                placeholder="Postal Code"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleCancel}
            className="px-8 py-3 bg-white border border-[#662E91] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
          >
            Order Card
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-4xl font-thin text-[#662E91]">My Bank Cards</h1>
      </div>

      {/* Cards Section */}
      <div className="space-y-6">
        <div className="flex justify-end mb-2">
          <button
            onClick={handleOpenVirtual}
            className="px-4 py-2 bg-[#F8F4FB] border border-[#662E91] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors flex items-center gap-2"
          >
            Create Virtual Card
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <CardRow
          accountType="Nala Account"
          cardHolder="Mr Bongani Nombamba"
          cardNumber="4052**********902"
          accountDebit="Nala Account Debit"
          status="Active"
          expiryDate="28 Oct 2025"
          avatarBg="bg-[#662E91]"
          avatarText="BN"
          avatarTextColor="text-white"
          onOrderCard={handleOrderCard}
          onShowLimits={handleShowLimits}
          onCancelCard={handleCancelCard}
          onShowMore={handleShowMore}
        />
        <CardRow
          accountType="Owner Account"
          cardHolder="Mr Bongani Nombamba"
          cardNumber="4052**********716"
          accountDebit="Owner Account Debit"
          status="Active"
          expiryDate="30 Nov 2025"
          avatarBg="bg-[#7C3AED]"
          avatarText="O"
          avatarTextColor="text-white"
          onOrderCard={handleOrderCard}
          onShowLimits={handleShowLimits}
          onCancelCard={handleCancelCard}
          onShowMore={handleShowMore}
        />
      </div>

      {/* Limits Modal */}
      {showLimitsModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-thin text-[#662E91]">Card Limits</h2>
              <button onClick={() => setShowLimitsModal(false)} className="text-[#8B8B8B] hover:text-[#662E91]">
                <X className="w-6 h-6" />
              </button>
            </div>

            <p className="text-sm text-[#636363] font-light mb-6">Set daily transaction limits for your card to enhance security and manage spending.</p>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">ATM Withdrawal Limit (Daily)</label>
                <div className="flex items-center bg-white border border-border rounded-xl overflow-hidden">
                  <div className="px-4 py-3 text-[#662E91] font-thin">R</div>
                  <input
                    type="text"
                    value={atmLimit}
                    onChange={(e) => setAtmLimit(e.target.value)}
                    className="flex-1 px-4 py-3 text-sm font-light text-[#636363] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">POS Purchase Limit (Daily)</label>
                <div className="flex items-center bg-white border border-border rounded-xl overflow-hidden">
                  <div className="px-4 py-3 text-[#662E91] font-thin">R</div>
                  <input
                    type="text"
                    value={posLimit}
                    onChange={(e) => setPosLimit(e.target.value)}
                    className="flex-1 px-4 py-3 text-sm font-light text-[#636363] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Online Purchase Limit (Daily)</label>
                <div className="flex items-center bg-white border border-border rounded-xl overflow-hidden">
                  <div className="px-4 py-3 text-[#662E91] font-thin">R</div>
                  <input
                    type="text"
                    value={onlineLimit}
                    onChange={(e) => setOnlineLimit(e.target.value)}
                    className="flex-1 px-4 py-3 text-sm font-light text-[#636363] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setShowLimitsModal(false)}
                className="flex-1 px-6 py-3 bg-white border border-[#662E91] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveLimits}
                className="flex-1 px-6 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Virtual Card Form */}
      {showVirtualForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-thin text-[#662E91]">Create Virtual Card</h2>
              <button onClick={() => setShowVirtualForm(false)} className="text-[#8B8B8B] hover:text-[#662E91]">
                <X className="w-6 h-6" />
              </button>
            </div>

            <p className="text-sm text-[#636363] font-light mb-6">Virtual cards are instant, digital-only cards linked to your account for online payments. You can set spending limits and an automatic expiry.</p>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Select Account</label>
                <div className="relative">
                  <select
                    value={virtualAccount}
                    onChange={(e) => setVirtualAccount(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] appearance-none focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                  >
                    <option>Nala Account</option>
                    <option>Owner Account</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Card Nickname (optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Shopping Card"
                  value={virtualName}
                  onChange={(e) => setVirtualName(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-thin text-[#662E91] mb-2">Auto-expire after</label>
                  <select
                    value={virtualLifetime}
                    onChange={(e) => setVirtualLifetime(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] appearance-none focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                  >
                    <option value="1">1 month</option>
                    <option value="3">3 months</option>
                    <option value="6">6 months</option>
                    <option value="12">12 months</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-thin text-[#662E91] mb-2">Daily online limit</label>
                  <div className="flex items-center bg-white border border-border rounded-xl overflow-hidden">
                    <span className="px-4 py-3 text-[#662E91] font-thin">R</span>
                    <input
                      type="text"
                      value={virtualOnlineLimit}
                      onChange={(e) => setVirtualOnlineLimit(e.target.value.replace(/\D/g, ''))}
                      className="flex-1 px-4 py-3 text-sm font-light text-[#636363] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-thin text-[#662E91] mb-2">Daily ATM limit</label>
                  <div className="flex items-center bg-white border border-border rounded-xl overflow-hidden">
                    <span className="px-4 py-3 text-[#662E91] font-thin">R</span>
                    <input
                      type="text"
                      value={virtualAtmLimit}
                      onChange={(e) => setVirtualAtmLimit(e.target.value.replace(/\D/g, ''))}
                      className="flex-1 px-4 py-3 text-sm font-light text-[#636363] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-thin text-[#662E91] mb-2">Daily POS limit</label>
                  <div className="flex items-center bg-white border border-border rounded-xl overflow-hidden">
                    <span className="px-4 py-3 text-[#662E91] font-thin">R</span>
                    <input
                      type="text"
                      value={virtualPosLimit}
                      onChange={(e) => setVirtualPosLimit(e.target.value.replace(/\D/g, ''))}
                      className="flex-1 px-4 py-3 text-sm font-light text-[#636363] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setShowVirtualForm(false)}
                className="flex-1 px-6 py-3 bg-white border border-[#662E91] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateVirtual}
                className="flex-1 px-6 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
              >
                Create Card
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Virtual Card Success Modal */}
      {showVirtualSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl p-12 max-w-2xl w-full shadow-2xl">
            <div className="text-center">
              <div className="w-20 h-20 bg-[#22c55e] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <h2 className="text-3xl font-thin text-[#662E91] mb-4">Virtual Card Created</h2>

              <p className="text-lg text-[#636363] font-light mb-6">Your virtual card is ready for online payments. Below are the card details — copy what you need now. The CVV is only visible in this session.</p>

              <div className="bg-[#F0EAF4] rounded-xl p-6 mb-6 text-left">
                <div className="flex flex-col gap-3">
                  <div>
                    <p className="text-sm font-thin text-[#662E91] mb-1">Card Nickname</p>
                    <p className="text-base font-light text-[#636363]">{virtualName || 'Virtual Card'}</p>
                  </div>
                  <div>
                    <p className="text-sm font-thin text-[#662E91] mb-1">Linked Account</p>
                    <p className="text-base font-light text-[#636363]">{virtualAccount}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="text-sm font-thin text-[#662E91] mb-1">Card Number</p>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <p className="text-base font-light text-[#636363] break-all">{virtualCardNumber ? `${virtualCardNumber.slice(0,4)} ${virtualCardNumber.slice(4,8)} ${virtualCardNumber.slice(8,12)} ${virtualCardNumber.slice(12)}` : '•••• •••• •••• ••••'}</p>
                      <button
                        onClick={() => copyToClipboard(virtualCardNumber, 'number')}
                        className="inline-flex items-center gap-2 rounded-lg border border-[#662E91] bg-white px-4 py-2 text-sm font-thin text-[#662E91] hover:bg-[#F0EAF4] transition-colors"
                      >
                        <Copy className="w-4 h-4" />
                        {virtualCopyStatus === 'number' ? 'Copied!' : 'Copy Number'}
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-thin text-[#662E91] mb-1">CVV</p>
                        <p className="text-base font-light text-[#636363] tracking-widest">{showVirtualCvv ? virtualCvv : '•••'}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          disabled={showVirtualCvv}
                          onClick={() => setShowVirtualCvv(true)}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#662E91] bg-white px-4 py-2 text-sm font-thin text-[#662E91] hover:bg-[#F0EAF4] disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          {showVirtualCvv ? 'Revealed' : 'Reveal CVV'}
                        </button>
                        <button
                          onClick={() => copyToClipboard(virtualCvv, 'cvv')}
                          disabled={!showVirtualCvv}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#662E91] bg-white px-4 py-2 text-sm font-thin text-[#662E91] hover:bg-[#F0EAF4] disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
                        >
                          <Copy className="w-4 h-4" />
                          {virtualCopyStatus === 'cvv' ? 'Copied!' : 'Copy CVV'}
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-[#8B8B8B]">This CVV is only visible in this session and will be hidden once you close this window.</p>
                  </div>
                  <div>
                    <p className="text-sm font-thin text-[#662E91] mb-1">Expiry</p>
                    <p className="text-base font-light text-[#636363]">{virtualExpiry || '--/--'}</p>
                  </div>
                  <div>
                    <p className="text-sm font-thin text-[#662E91] mb-1">Daily Limits</p>
                    <p className="text-base font-light text-[#636363]">ATM: R{virtualAtmLimit} • POS: R{virtualPosLimit} • Online: R{virtualOnlineLimit}</p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleCloseVirtualSuccess}
              className="w-full bg-[#662E91] text-white py-4 rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin text-base"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Cancel Card Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-thin text-[#662E91]">Cancel Card</h2>
              <button onClick={() => setShowCancelModal(false)} className="text-[#8B8B8B] hover:text-[#662E91]">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-red-600" />
              </div>
              <p className="text-sm text-[#636363] font-light text-center mb-4">
                Are you sure you want to cancel this card? This action cannot be undone and the card will be permanently deactivated.
              </p>
              <div className="bg-[#FFF3F3] rounded-xl p-4">
                <p className="text-xs font-light text-red-600 text-center">
                  Once cancelled, you will need to order a new card to access this account.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 px-6 py-3 bg-white border border-[#662E91] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
              >
                Keep Card
              </button>
              <button
                onClick={confirmCancelCard}
                className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg text-sm font-thin hover:bg-red-700 transition-colors"
              >
                Cancel Card
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Success Modal */}
      {showCancelSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-thin text-[#662E91] mb-4">Card Cancelled Successfully</h2>
              <p className="text-sm text-[#636363] font-light mb-6">
                Your card has been cancelled and deactivated. You can order a new card at any time.
              </p>
              <button
                onClick={() => setShowCancelSuccess(false)}
                className="w-full px-6 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* More Options Modal */}
      {showMoreModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-thin text-[#662E91]">Card Options</h2>
              <button onClick={() => setShowMoreModal(false)} className="text-[#8B8B8B] hover:text-[#662E91]">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-2">
              <button onClick={handleViewPin} className="w-full flex items-center gap-4 p-4 bg-white border border-border rounded-xl hover:bg-[#F0EAF4] transition-colors text-left">
                <CreditCard className="w-5 h-5 text-[#662E91]" />
                <div>
                  <p className="text-sm font-thin text-[#662E91]">View PIN</p>
                  <p className="text-xs font-light text-[#8B8B8B]">View your card PIN securely</p>
                </div>
              </button>

              <button onClick={handleChangePin} className="w-full flex items-center gap-4 p-4 bg-white border border-border rounded-xl hover:bg-[#F0EAF4] transition-colors text-left">
                <Lock className="w-5 h-5 text-[#662E91]" />
                <div>
                  <p className="text-sm font-thin text-[#662E91]">Change PIN</p>
                  <p className="text-xs font-light text-[#8B8B8B]">Update your card PIN</p>
                </div>
              </button>

              <button onClick={handleBlockCard} className="w-full flex items-center gap-4 p-4 bg-white border border-border rounded-xl hover:bg-[#F0EAF4] transition-colors text-left">
                <ShieldOff className="w-5 h-5 text-[#662E91]" />
                <div>
                  <p className="text-sm font-thin text-[#662E91]">Temporarily Block Card</p>
                  <p className="text-xs font-light text-[#8B8B8B]">Block card temporarily if lost</p>
                </div>
              </button>
            </div>

            <button
              onClick={() => setShowMoreModal(false)}
              className="w-full mt-6 px-6 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* View PIN Modal */}
      {showViewPinModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-thin text-[#662E91]">View PIN</h2>
              <button onClick={() => { setShowViewPinModal(false); setShowPin(false); }} className="text-[#8B8B8B] hover:text-[#662E91]">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mb-6">
              <div className="w-16 h-16 bg-[#F0EAF4] rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="w-8 h-8 text-[#662E91]" />
              </div>
              <p className="text-sm text-[#636363] font-light text-center mb-6">
                Your card PIN is displayed below. Please ensure no one is watching your screen.
              </p>

              <div className="bg-[#F0EAF4] rounded-xl p-6 mb-4">
                <p className="text-xs text-[#8B8B8B] text-center mb-2">Card PIN</p>
                <div className="flex items-center justify-center gap-4">
                  <p className="text-4xl font-thin text-[#662E91] tracking-widest">
                    {showPin ? '1234' : '••••'}
                  </p>
                  <button
                    onClick={() => setShowPin(!showPin)}
                    className="text-[#662E91] hover:text-[#7d3aaa] transition-colors"
                  >
                    {showPin ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <p className="text-xs font-light text-yellow-800 text-center">
                  Never share your PIN with anyone. eNL Mutual Bank will never ask for your PIN.
                </p>
              </div>
            </div>

            <button
              onClick={() => { setShowViewPinModal(false); setShowPin(false); }}
              className="w-full px-6 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Change PIN Modal */}
      {showChangePinModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-thin text-[#662E91]">Change PIN</h2>
              <button onClick={() => { setShowChangePinModal(false); setCurrentPin(''); setNewPin(''); setConfirmNewPin(''); }} className="text-[#8B8B8B] hover:text-[#662E91]">
                <X className="w-6 h-6" />
              </button>
            </div>

            <p className="text-sm text-[#636363] font-light mb-6">
              Enter your current PIN and choose a new 4-digit PIN for your card.
            </p>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Current PIN</label>
                <input
                  type="password"
                  maxLength={4}
                  value={currentPin}
                  onChange={(e) => setCurrentPin(e.target.value.replace(/\D/g, ''))}
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-center text-2xl tracking-widest font-thin text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#662E91]"
                  placeholder="••••"
                />
              </div>

              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">New PIN</label>
                <input
                  type="password"
                  maxLength={4}
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ''))}
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-center text-2xl tracking-widest font-thin text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#662E91]"
                  placeholder="••••"
                />
              </div>

              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Confirm New PIN</label>
                <input
                  type="password"
                  maxLength={4}
                  value={confirmNewPin}
                  onChange={(e) => setConfirmNewPin(e.target.value.replace(/\D/g, ''))}
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-center text-2xl tracking-widest font-thin text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#662E91]"
                  placeholder="••••"
                />
              </div>
            </div>

            {newPin && confirmNewPin && newPin !== confirmNewPin && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4">
                <p className="text-xs text-red-600 text-center">PINs do not match</p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => { setShowChangePinModal(false); setCurrentPin(''); setNewPin(''); setConfirmNewPin(''); }}
                className="flex-1 px-6 py-3 bg-white border border-[#662E91] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handlePinChangeSubmit}
                disabled={!currentPin || !newPin || !confirmNewPin || newPin !== confirmNewPin || newPin.length !== 4}
                className="flex-1 px-6 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Change PIN
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PIN Change Success Modal */}
      {showPinChangeSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-thin text-[#662E91] mb-4">PIN Changed Successfully</h2>
              <p className="text-sm text-[#636363] font-light mb-6">
                Your card PIN has been updated. Please use your new PIN for all future transactions.
              </p>
              <button
                onClick={() => setShowPinChangeSuccess(false)}
                className="w-full px-6 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Temporarily Block Card Modal */}
      {showBlockCardModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-thin text-[#662E91]">Temporarily Block Card</h2>
              <button onClick={() => setShowBlockCardModal(false)} className="text-[#8B8B8B] hover:text-[#662E91]">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mb-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldOff className="w-8 h-8 text-orange-600" />
              </div>
              <p className="text-sm text-[#636363] font-light text-center mb-4">
                Temporarily blocking your card will prevent all transactions until you unblock it. This is useful if you've misplaced your card.
              </p>
              <div className="bg-[#FFF8E1] rounded-xl p-4">
                <p className="text-xs font-light text-orange-800 text-center">
                  You can unblock your card at any time from the Card Options menu.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setShowBlockCardModal(false)}
                className="flex-1 px-6 py-3 bg-white border border-[#662E91] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmBlockCard}
                className="flex-1 px-6 py-3 bg-orange-600 text-white rounded-lg text-sm font-thin hover:bg-orange-700 transition-colors"
              >
                Block Card
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Block Card Success Modal */}
      {showBlockSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldOff className="w-8 h-8 text-orange-600" />
              </div>
              <h2 className="text-2xl font-thin text-[#662E91] mb-4">Card Blocked Successfully</h2>
              <p className="text-sm text-[#636363] font-light mb-6">
                Your card has been temporarily blocked. All transactions on this card are now disabled. You can unblock it anytime from Card Options.
              </p>
              <button
                onClick={() => setShowBlockSuccess(false)}
                className="w-full px-6 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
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

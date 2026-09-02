import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Plus, Trash2, CheckCircle, X } from 'lucide-react';
import {
  INVALID_AMOUNT_MESSAGE,
  INVALID_OTP_MESSAGE,
  MISSING_REQUIRED_FIELDS_ALERT,
  PLEASE_FILL_BILL_DETAILS_MESSAGE,
  PLEASE_SELECT_RECIPIENT_AND_REFERENCE_AND_AMOUNT_MESSAGE,
} from '../utils/validationMessages';
import { showValidationAlert } from '../utils/alertHelper';
import { PayShapPage } from './PayShapPage';
import { ScanToPayPage } from './ScanToPayPage';

type PaymentTab = 'beneficiary' | 'public-biller' | 'statement' | 'new-beneficiary' | 'once-off' | 'payshap' | 'scan';

interface Beneficiary {
  id: number;
  name: string;
  reference: string;
  dueDate: string;
  lastPaid: string;
  accountNumber?: string;
  bank?: string;
}

const publicBillers = [
  { id: 1, name: 'MultiChoice', instructions: 'Enter your MultiChoice account or reference number', billerCode: 'MC-1001' },
  { id: 2, name: 'SARS', instructions: 'Enter your SARS tax reference', billerCode: 'SARS-1002' },
  { id: 3, name: 'Municipality', instructions: 'Enter your municipal account number', billerCode: 'MUN-1003' },
  { id: 4, name: 'Water Board', instructions: 'Enter your water service reference number', billerCode: 'WTR-1004' },
  { id: 5, name: 'DSTV', instructions: 'Enter your DSTV smartcard or account number', billerCode: 'DSTV-1005' },
];

interface PaymentsPageProps {
  defaultTab?: PaymentTab;
}

export function PaymentsPage({ defaultTab = 'beneficiary' }: PaymentsPageProps) {
  const [activeTab, setActiveTab] = useState<PaymentTab>(defaultTab);
  const [proofOfPaymentOpen, setProofOfPaymentOpen] = useState(false);
  const [selectedProofMethod, setSelectedProofMethod] = useState('');

  // Form states
  const [beneficiaryName, setBeneficiaryName] = useState('');
  const [bank, setBank] = useState('');
  const [onceOffBank, setOnceOffBank] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [branchCode, setBranchCode] = useState('');
  const [beneficiaryRef, setBeneficiaryRef] = useState('');
  const [yourRef, setYourRef] = useState('');
  const [amount, setAmount] = useState('');
  const [accountType, setAccountType] = useState('Cheque Account');
  const [selectedPublicBiller, setSelectedPublicBiller] = useState<typeof publicBillers[number] | undefined>(publicBillers[0]);
  const [publicBillerQuery, setPublicBillerQuery] = useState(publicBillers[0].name);
  const [publicBillerDropdownOpen, setPublicBillerDropdownOpen] = useState(false);
  const [publicAccountReference, setPublicAccountReference] = useState('');
  const [publicAmount, setPublicAmount] = useState('');
  const [statementCompanyName, setStatementCompanyName] = useState('');
  const [statementAccountNumber, setStatementAccountNumber] = useState('');
  const publicBillerDropdownRef = useRef<HTMLDivElement | null>(null);
  const [statementReference, setStatementReference] = useState('');
  const [statementAmount, setStatementAmount] = useState('');
  const [statementDate, setStatementDate] = useState(new Date().toISOString().slice(0, 10));
  const [saveStatementRecipient, setSaveStatementRecipient] = useState(true);

  // Modal states
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<Beneficiary | null>(null);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentOtp, setPaymentOtp] = useState(['', '', '', '']);
  const [otpStep, setOtpStep] = useState(false);

  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([
    { id: 1, name: 'Nthabeleng Likotsi', reference: 'Ref: BY', dueDate: 'March 2025', lastPaid: 'Paid: R1800 on 16 December 2025', accountNumber: '1234567890', bank: 'FNB' },
    { id: 2, name: 'Kamogelo Dlamini', reference: 'Ref: BY', dueDate: 'March 2025', lastPaid: 'Paid: R1800 on 14 December 2025', accountNumber: '9876543210', bank: 'Standard Bank' },
    { id: 3, name: 'Fundile Ntuli', reference: 'Ref: BY', dueDate: 'March 2025', lastPaid: 'Paid: R1800 on 12 December 2025', accountNumber: '5555666677', bank: 'Nedbank' },
    { id: 4, name: 'Phindile Khumalo', reference: 'Ref: BY', dueDate: 'March 2025', lastPaid: 'Paid: R1800 on 10 December 2025', accountNumber: '8888999900', bank: 'ABSA' },
    { id: 5, name: 'Thabo Mthembu', reference: 'Ref: BY', dueDate: 'March 2025', lastPaid: 'Paid: R1800 on 08 December 2025', accountNumber: '1111222233', bank: 'Capitec' },
  ]);

  const tabs = [
    { id: 'beneficiary' as PaymentTab, label: 'Pay Beneficiary' },
    { id: 'public-biller' as PaymentTab, label: 'Pay Bill' },
    { id: 'statement' as PaymentTab, label: 'Add Bill' },
    { id: 'once-off' as PaymentTab, label: 'Once-off Payment' },
    { id: 'payshap' as PaymentTab, label: 'PayShap' },
    { id: 'scan' as PaymentTab, label: 'Scan To Pay' },
  ];

  const proofMethods = ['Email', 'Phone Number'];

  const handlePayBeneficiary = (beneficiary: Beneficiary) => {
    setSelectedBeneficiary(beneficiary);
    setPaymentAmount('');
    setOtpStep(false);
    setShowPaymentModal(true);
  };

  const handlePublicBillerSubmit = () => {
    if (!selectedPublicBiller || !publicAccountReference.trim() || !publicAmount || parseFloat(publicAmount) <= 0) {
      showValidationAlert(PLEASE_SELECT_RECIPIENT_AND_REFERENCE_AND_AMOUNT_MESSAGE);
      return;
    }
    setPublicAccountReference('');
    setPublicAmount('');
    setSelectedPublicBiller(publicBillers[0]);
    setPublicBillerQuery(publicBillers[0].name);
    setShowSuccessModal(true);
  };

  const handleStatementSubmit = () => {
    if (!statementCompanyName.trim() || !statementAccountNumber.trim() || !statementReference.trim() || !statementAmount || parseFloat(statementAmount) <= 0 || !statementDate) {
      showValidationAlert(PLEASE_FILL_BILL_DETAILS_MESSAGE);
      return;
    }

    if (saveStatementRecipient) {
      const newBeneficiary: Beneficiary = {
        id: beneficiaries.length + 1,
        name: statementCompanyName,
        reference: `Ref: ${statementReference}`,
        dueDate: statementDate,
        lastPaid: 'Scheduled payment',
        accountNumber: statementAccountNumber,
        bank: 'Public Biller',
      };
      setBeneficiaries([...beneficiaries, newBeneficiary]);
    }

    setStatementCompanyName('');
    setStatementAccountNumber('');
    setStatementReference('');
    setStatementAmount('');
    setStatementDate(new Date().toISOString().slice(0, 10));
    setSaveStatementRecipient(true);
    setShowSuccessModal(true);
  };

  const handleEditBeneficiary = (beneficiary: Beneficiary) => {
    setSelectedBeneficiary(beneficiary);
    setBeneficiaryName(beneficiary.name);
    setAccountNumber(beneficiary.accountNumber || '');
    setBank(beneficiary.bank || '');
    setShowEditModal(true);
  };

  const handleDeleteBeneficiary = (beneficiary: Beneficiary) => {
    setSelectedBeneficiary(beneficiary);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (selectedBeneficiary) {
      setBeneficiaries(beneficiaries.filter(b => b.id !== selectedBeneficiary.id));
      setShowDeleteModal(false);
      setSelectedBeneficiary(null);
    }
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
    setShowPaymentModal(false);
    setShowSuccessModal(true);
    setPaymentOtp(['', '', '', '']);
    setPaymentAmount('');
  };

  const handleSaveEdit = () => {
    if (selectedBeneficiary) {
      setBeneficiaries(beneficiaries.map(b =>
        b.id === selectedBeneficiary.id
          ? { ...b, name: beneficiaryName, accountNumber, bank }
          : b
      ));
      setShowEditModal(false);
      setSelectedBeneficiary(null);
    }
  };

  const handleNewBeneficiary = () => {
    if (!beneficiaryName || !accountNumber || !bank || !amount) {
      showValidationAlert(MISSING_REQUIRED_FIELDS_ALERT);
      return;
    }

    const newBeneficiary: Beneficiary = {
      id: beneficiaries.length + 1,
      name: beneficiaryName,
      reference: beneficiaryRef || 'Ref: N/A',
      dueDate: new Date().toLocaleDateString('en-ZA', { month: 'long', year: 'numeric' }),
      lastPaid: `Not paid yet`,
      accountNumber,
      bank,
    };

    setBeneficiaries([...beneficiaries, newBeneficiary]);

    // Reset form
    setBeneficiaryName('');
    setBank('');
    setAccountNumber('');
    setBranchCode('');
    setBeneficiaryRef('');
    setYourRef('');
    setAmount('');

    setShowSuccessModal(true);
  };

  const handleOnceOffPayment = () => {
    if (!beneficiaryName || !branchCode || !amount) {
      showValidationAlert(MISSING_REQUIRED_FIELDS_ALERT);
      return;
    }
    setShowSuccessModal(true);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (publicBillerDropdownRef.current && !publicBillerDropdownRef.current.contains(event.target as Node)) {
        setPublicBillerDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredPublicBillers = publicBillers.filter((biller) =>
    biller.name.toLowerCase().includes(publicBillerQuery.toLowerCase()) ||
    biller.billerCode.toLowerCase().includes(publicBillerQuery.toLowerCase())
  );

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-4xl font-thin text-[#662E91] mb-6">Payments</h1>

        {/* Tabs - Scrollable on mobile */}
        <div className="flex gap-3 mb-6 overflow-x-auto pb-2 -mx-4 md:mx-0 px-4 md:px-0 md:flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2.5 rounded-full text-sm font-thin transition-colors whitespace-nowrap flex-shrink-0 ${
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

      {/* Pay Beneficiary Tab - List View */}
      {activeTab === 'beneficiary' && (
        <div>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <h2 className="text-lg md:text-xl font-thin text-[#662E91]">Nala Account</h2>
            <button
              onClick={() => setActiveTab('new-beneficiary')}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-[#662E91] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors w-full md:w-auto justify-center md:justify-start"
            >
              Add New Beneficiary
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-border divide-y divide-border">
            {beneficiaries.map((beneficiary) => (
              <div key={beneficiary.id} className="p-4 md:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 hover:bg-[#F8F9FA] transition-colors">
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-thin text-[#662E91] mb-2">{beneficiary.dueDate}</p>
                  <p className="text-lg font-thin text-[#662E91] mb-1 break-words">{beneficiary.name}</p>
                  <p className="text-sm font-light text-[#636363] mb-0.5">{beneficiary.reference}</p>
                  <p className="text-sm font-light text-[#8B8B8B]">{beneficiary.lastPaid}</p>
                </div>

                <div className="flex items-center gap-2 md:gap-3 w-full md:w-auto">
                  <button
                    onClick={() => handlePayBeneficiary(beneficiary)}
                    className="flex-1 md:flex-initial px-3 md:px-6 py-2 bg-[#F0EAF4] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#E5D9F2] transition-colors"
                  >
                    PAY
                  </button>
                  <button
                    onClick={() => handleEditBeneficiary(beneficiary)}
                    className="flex-1 md:flex-initial px-3 md:px-6 py-2 bg-[#F0EAF4] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#E5D9F2] transition-colors"
                  >
                    EDIT
                  </button>
                  <button
                    onClick={() => handleDeleteBeneficiary(beneficiary)}
                    className="w-10 h-10 bg-[#662E91] text-white rounded-full flex items-center justify-center hover:bg-[#7d3aaa] transition-colors flex-shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'public-biller' && (
        <div className="max-w-4xl">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h2 className="text-lg md:text-xl font-thin text-[#662E91]">Pay Public Recipient</h2>
              <p className="text-sm text-[#8B8B8B] mt-2">Select a public biller, enter the account or reference number, then confirm payment.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 mb-6" ref={publicBillerDropdownRef}>
            <label className="block text-sm font-thin text-[#662E91] mb-2">Select Recipient</label>
            <div className="relative">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={publicBillerQuery}
                  onFocus={() => setPublicBillerDropdownOpen(true)}
                  onChange={(e) => {
                    const value = e.target.value;
                    setPublicBillerQuery(value);
                    const exactMatch = publicBillers.find((biller) => biller.name.toLowerCase() === value.toLowerCase());
                    setSelectedPublicBiller(exactMatch);
                    setPublicBillerDropdownOpen(true);
                  }}
                  placeholder="Search or choose a recipient"
                  className="flex-1 px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
                <button
                  type="button"
                  onClick={() => setPublicBillerDropdownOpen((open) => !open)}
                  className="px-3 py-3 bg-white border border-border rounded-xl text-[#662E91] hover:bg-[#F0EAF4] transition-colors"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
              {publicBillerDropdownOpen && (
                <div className="absolute left-0 right-0 z-50 mt-2 max-h-56 overflow-y-auto rounded-2xl border border-border bg-white shadow-lg">
                  {filteredPublicBillers.length > 0 ? (
                    filteredPublicBillers.map((biller) => (
                      <button
                        key={biller.id}
                        type="button"
                        onClick={() => {
                          setSelectedPublicBiller(biller);
                          setPublicBillerQuery(biller.name);
                          setPublicBillerDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-3 hover:bg-[#F0EAF4] transition-colors text-sm font-light text-[#636363]"
                      >
                        <div className="font-medium text-[#662E91]">{biller.name}</div>
                        <div className="text-xs text-[#8B8B8B]">{biller.billerCode}</div>
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-sm text-[#8B8B8B]">No recipients found.</div>
                  )}
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-border bg-white p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-lg font-thin text-[#662E91] mb-2">{selectedPublicBiller?.name ?? 'No recipient selected'}</p>
                  <p className="text-sm font-light text-[#636363]">{selectedPublicBiller?.instructions ?? 'Start typing to search for a public recipient.'}</p>
                </div>
                {selectedPublicBiller && <CheckCircle className="w-5 h-5 text-[#22c55e] mt-1" />}
              </div>
              {selectedPublicBiller ? (
                <p className="text-xs text-[#8B8B8B] mt-4">Biller Code: {selectedPublicBiller.billerCode}</p>
              ) : null}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
            <div className="grid grid-cols-1 gap-6 mb-6">
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Account / Reference Number</label>
                <input
                  type="text"
                  value={publicAccountReference}
                  onChange={(e) => setPublicAccountReference(e.target.value)}
                  placeholder="Enter account or reference number"
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>

              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Amount</label>
                <div className="flex items-center bg-[#662E91] rounded-xl overflow-hidden">
                  <div className="px-4 py-3 text-white font-thin">R</div>
                  <input
                    type="text"
                    value={publicAmount}
                    onChange={(e) => setPublicAmount(e.target.value)}
                    placeholder="0.00"
                    className="flex-1 px-4 py-3 bg-[#662E91] text-white placeholder:text-white/70 text-sm font-light focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => {
                  setPublicAccountReference('');
                  setPublicAmount('');
                  setSelectedPublicBiller(publicBillers[0]);
                  setPublicBillerQuery(publicBillers[0].name);
                }}
                className="px-8 py-3 bg-white border border-[#B698C5] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handlePublicBillerSubmit}
                className="px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
              >
                Confirm Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'statement' && (
        <div className="max-w-4xl">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h2 className="text-lg md:text-xl font-thin text-[#662E91]">Add Bill from Statement</h2>
              <p className="text-sm text-[#8B8B8B] mt-2">Use your bill details to add a recipient, choose an amount, select a date, and submit payment.</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 md:p-8 shadow-sm border border-border">
            <div className="grid grid-cols-1 gap-6 mb-6">
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Company Name</label>
                <input
                  type="text"
                  value={statementCompanyName}
                  onChange={(e) => setStatementCompanyName(e.target.value)}
                  placeholder="Enter company name"
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <label className="block text-sm font-thin text-[#662E91] mb-2">Account / Reference Number</label>
                  <input
                    type="text"
                    value={statementAccountNumber}
                    onChange={(e) => setStatementAccountNumber(e.target.value)}
                    placeholder="Enter account or reference number"
                    className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-thin text-[#662E91] mb-2">Billing Reference</label>
                  <input
                    type="text"
                    value={statementReference}
                    onChange={(e) => setStatementReference(e.target.value)}
                    placeholder="Enter billing reference"
                    className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <label className="block text-sm font-thin text-[#662E91] mb-2">Amount</label>
                  <div className="flex items-center bg-[#662E91] rounded-xl overflow-hidden">
                    <div className="px-4 py-3 text-white font-thin">R</div>
                    <input
                      type="text"
                      value={statementAmount}
                      onChange={(e) => setStatementAmount(e.target.value)}
                      placeholder="0.00"
                      className="flex-1 px-4 py-3 bg-[#662E91] text-white placeholder:text-white/70 text-sm font-light focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-thin text-[#662E91] mb-2">Payment Date</label>
                  <input
                    type="date"
                    value={statementDate}
                    onChange={(e) => setStatementDate(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                  />
                </div>
              </div>

              <label className="inline-flex items-center gap-3 text-sm text-[#636363]">
                <input
                  type="checkbox"
                  checked={saveStatementRecipient}
                  onChange={(e) => setSaveStatementRecipient(e.target.checked)}
                  className="h-4 w-4 rounded border border-border text-[#662E91] focus:ring-[#662E91]"
                />
                Save this company as a recipient
              </label>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => {
                  setStatementCompanyName('');
                  setStatementAccountNumber('');
                  setStatementReference('');
                  setStatementAmount('');
                  setStatementDate(new Date().toISOString().slice(0, 10));
                  setSaveStatementRecipient(true);
                  setActiveTab('beneficiary');
                }}
                className="px-8 py-3 bg-white border border-[#B698C5] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleStatementSubmit}
                className="px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
              >
                Submit Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Forms for Other Tabs */}
      {(activeTab === 'new-beneficiary' || activeTab === 'once-off') && (
        <div className="max-w-4xl">
          {/* Pay From Section */}
          <div className="mb-6">
            <h3 className="text-sm font-thin text-[#662E91] mb-3">Pay from</h3>
            <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-border">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col md:flex-row md:items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-full bg-[#662E91] flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-base font-thin">N</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 flex-1">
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

          {/* Payment Form */}
          <div className="bg-white rounded-2xl p-4 md:p-8 shadow-sm border border-border">
            <div className="mb-6">
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">
                  Beneficiary Name
                </label>
                <input
                  type="text"
                  value={beneficiaryName}
                  onChange={(e) => setBeneficiaryName(e.target.value)}
                  placeholder="Beneficiary Name"
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>
            </div>

            {activeTab === 'new-beneficiary' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
                <div>
                  <label className="block text-sm font-thin text-[#662E91] mb-2">
                    Account Number
                  </label>
                  <input
                    type="text"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    placeholder="Account Number"
                    className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-thin text-[#662E91] mb-2">
                    Branch Code
                  </label>
                  <input
                    type="text"
                    value={branchCode}
                    onChange={(e) => setBranchCode(e.target.value)}
                    placeholder="Branch Code"
                    className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">
                  Beneficiary Reference
                </label>
                <input
                  type="text"
                  value={beneficiaryRef}
                  onChange={(e) => setBeneficiaryRef(e.target.value)}
                  placeholder="Beneficiary Reference"
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>

              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">
                  Your Reference
                </label>
                <input
                  type="text"
                  value={yourRef}
                  onChange={(e) => setYourRef(e.target.value)}
                  placeholder="Your Reference"
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>
            </div>

            {activeTab === 'new-beneficiary' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
                <div>
                  <label className="block text-sm font-thin text-[#662E91] mb-2">
                    Account Type
                  </label>
                  <div className="relative">
                    <select
                      value={accountType}
                      onChange={(e) => setAccountType(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] appearance-none focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                    >
                      <option>Cheque Account</option>
                      <option>Savings Account</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B8B8B] pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-thin text-[#662E91] mb-2">
                    Choose Proof of Payment Method
                  </label>
                  <div className="relative">
                    <button
                      onClick={() => setProofOfPaymentOpen(!proofOfPaymentOpen)}
                      className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                    >
                      <span>{selectedProofMethod || 'Select Proof of Payment Method'}</span>
                      <ChevronDown className="w-5 h-5 text-[#8B8B8B]" />
                    </button>
                    {proofOfPaymentOpen && (
                      <div className="absolute z-50 w-full mt-1 bg-white border border-border rounded-xl shadow-lg overflow-hidden">
                        {proofMethods.map((method) => (
                          <button
                            key={method}
                            onClick={() => {
                              setSelectedProofMethod(method);
                              setProofOfPaymentOpen(false);
                            }}
                            className="w-full px-4 py-3 text-left text-sm font-light text-[#636363] hover:bg-[#B698C5] hover:text-white transition-colors"
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'once-off' && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-thin text-[#662E91] mb-2">
                      Choose Bank
                    </label>
                    <div className="relative">
                      <select
                        value={onceOffBank}
                        onChange={(e) => setOnceOffBank(e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] appearance-none focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                      >
                        <option value="">Select Bank</option>
                        <option value="ABSA">ABSA</option>
                        <option value="Capitec">Capitec</option>
                        <option value="FNB">FNB</option>
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B8B8B] pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-thin text-[#662E91] mb-2">
                      Branch Code
                    </label>
                    <input
                      type="text"
                      value={branchCode}
                      onChange={(e) => setBranchCode(e.target.value)}
                      placeholder="883372"
                      className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-thin text-[#662E91] mb-2">
                      Choose Proof of Payment Method
                    </label>
                    <div className="relative">
                      <button
                        onClick={() => setProofOfPaymentOpen(!proofOfPaymentOpen)}
                        className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                      >
                        <span>{selectedProofMethod || 'Select Proof of Payment Method'}</span>
                        <ChevronDown className="w-5 h-5 text-[#8B8B8B]" />
                      </button>
                      {proofOfPaymentOpen && (
                        <div className="absolute z-50 w-full mt-1 bg-white border border-border rounded-xl shadow-lg overflow-hidden">
                          {proofMethods.map((method) => (
                            <button
                              key={method}
                              onClick={() => {
                                setSelectedProofMethod(method);
                                setProofOfPaymentOpen(false);
                              }}
                              className="w-full px-4 py-3 text-left text-sm font-light text-[#636363] hover:bg-[#B698C5] hover:text-white transition-colors"
                            >
                              {method}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-thin text-[#662E91] mb-2">
                      Amount
                    </label>
                    <div className="flex items-center bg-[#662E91] rounded-xl overflow-hidden">
                      <div className="px-4 py-3 text-white font-thin">R</div>
                      <input
                        type="text"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="900.00"
                        className="flex-1 px-4 py-3 bg-[#662E91] text-white placeholder:text-white/70 text-sm font-light focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'new-beneficiary' && (
              <div className="mb-6">
                <label className="block text-sm font-thin text-[#662E91] mb-2">
                  Amount
                </label>
                <div className="flex items-center bg-[#B698C5] rounded-xl overflow-hidden max-w-xs">
                  <div className="px-4 py-3 text-white font-thin">R</div>
                  <input
                    type="text"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="flex-1 px-4 py-3 bg-[#B698C5] text-white placeholder:text-white/70 text-sm font-light focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => {
                  setBeneficiaryName('');
                  setBank('');
                  setAccountNumber('');
                  setBranchCode('');
                  setBeneficiaryRef('');
                  setYourRef('');
                  setAmount('');
                  setActiveTab('beneficiary');
                }}
                className="px-8 py-3 bg-white border border-[#B698C5] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={activeTab === 'new-beneficiary' ? handleNewBeneficiary : handleOnceOffPayment}
                className="px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
              >
                {activeTab === 'new-beneficiary' ? 'Add Beneficiary' : 'Make Payment'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PayShap and Scan To Pay */}
      {activeTab === 'payshap' && <PayShapPage />}
      {activeTab === 'scan' && <ScanToPayPage />}

      {/* Payment Modal */}
      {showPaymentModal && selectedBeneficiary && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-thin text-[#662E91]">Pay Beneficiary</h2>
              <button onClick={() => setShowPaymentModal(false)}>
                <X className="w-6 h-6 text-[#8B8B8B]" />
              </button>
            </div>

            {!otpStep ? (
              <>
                <div className="mb-6">
                  <p className="text-sm font-light text-[#636363] mb-2">Paying to:</p>
                  <p className="text-lg font-thin text-[#662E91]">{selectedBeneficiary.name}</p>
                  <p className="text-sm font-light text-[#8B8B8B]">{selectedBeneficiary.bank} - {selectedBeneficiary.accountNumber}</p>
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

                <button
                  onClick={handlePaymentNext}
                  className="w-full bg-[#662E91] text-white py-3 rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin"
                >
                  Next
                </button>
              </>
            ) : (
              <>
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
                        className="w-12 h-12 text-center text-xl font-thin bg-white border-2 border-[#662E91] rounded-xl text-[#662E91] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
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
              </>
            )}
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && selectedBeneficiary && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-thin text-[#662E91]">Edit Beneficiary</h2>
              <button onClick={() => setShowEditModal(false)}>
                <X className="w-6 h-6 text-[#8B8B8B]" />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Name</label>
                <input
                  type="text"
                  value={beneficiaryName}
                  onChange={(e) => setBeneficiaryName(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Bank</label>
                <input
                  type="text"
                  value={bank}
                  onChange={(e) => setBank(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Account Number</label>
                <input
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 bg-white border border-border text-[#636363] py-3 rounded-lg hover:bg-[#F0EAF4] transition-colors font-thin"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="flex-1 bg-[#662E91] text-white py-3 rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedBeneficiary && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <h2 className="text-2xl font-thin text-[#662E91] mb-4">Delete Beneficiary</h2>
            <p className="text-[#636363] font-light mb-6">
              Are you sure you want to delete <strong>{selectedBeneficiary.name}</strong>? This action cannot be undone.
            </p>

            <div className="flex gap-4">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 bg-white border border-border text-[#636363] py-3 rounded-lg hover:bg-[#F0EAF4] transition-colors font-thin"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors font-thin"
              >
                Delete
              </button>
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
            <p className="text-[#636363] font-light mb-8">
              {activeTab === 'beneficiary' ? 'Payment completed successfully' : activeTab === 'new-beneficiary' ? 'Beneficiary added successfully' : activeTab === 'public-biller' ? 'Public bill payment completed successfully' : activeTab === 'statement' ? 'Add Bill submitted successfully' : 'Payment processed successfully'}
            </p>

            <button
              onClick={() => {
                setShowSuccessModal(false);
                setActiveTab('beneficiary');
              }}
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

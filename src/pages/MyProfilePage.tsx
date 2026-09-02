import { useState } from 'react';
import {
  User,
  Lock,
  Bell,
  Globe,
  Shield,
  Smartphone,
  FileText,
  CreditCard,
  Eye,
  EyeOff,
  ChevronRight,
  ChevronDown,
  Check,
  X,
  Mail,
  Phone,
  MapPin,
  Camera
} from 'lucide-react';

type SettingsTab = 'personal' | 'security' | 'notifications' | 'preferences' | 'privacy' | 'documents';

export function MyProfilePage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('personal');
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Personal Info State
  const [firstName, setFirstName] = useState('Bongani');
  const [lastName, setLastName] = useState('Nombamba');
  const [email, setEmail] = useState('bongani.nombamba@enlbank.com');
  const [phone, setPhone] = useState('083 022 5068');
  const [address, setAddress] = useState('123 Main Street, Sandton, Johannesburg, 2196');
  const [dateOfBirth, setDateOfBirth] = useState('1985-09-27');
  const [idNumber, setIdNumber] = useState('8509275448084');

  // Notification Settings
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [transactionAlerts, setTransactionAlerts] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);
  const [securityAlerts, setSecurityAlerts] = useState(true);

  // Preferences
  const [language, setLanguage] = useState('English');
  const [currency, setCurrency] = useState('ZAR');
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [biometricsEnabled, setBiometricsEnabled] = useState(true);

  // Privacy Settings
  const [shareDataForMarketing, setShareDataForMarketing] = useState(false);
  const [shareDataWithPartners, setShareDataWithPartners] = useState(false);
  const [profileVisibility, setProfileVisibility] = useState('private');

  const tabs = [
    { id: 'personal' as SettingsTab, label: 'Personal Info', icon: User },
    { id: 'security' as SettingsTab, label: 'Security', icon: Lock },
    { id: 'notifications' as SettingsTab, label: 'Notifications', icon: Bell },
    { id: 'preferences' as SettingsTab, label: 'Preferences', icon: Globe },
    { id: 'privacy' as SettingsTab, label: 'Privacy', icon: Shield },
    { id: 'documents' as SettingsTab, label: 'Documents', icon: FileText },
  ];

  const handleChangePassword = () => {
    console.log('Password changed');
    setShowPasswordModal(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleSavePersonalInfo = () => {
    console.log('Personal info saved');
  };

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-thin text-[#662E91] mb-2">My Profile</h1>
        <p className="text-sm text-[#8B8B8B] font-light">Manage your account settings and preferences</p>
      </div>

      {/* Profile Summary Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-border mb-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#662E91] to-[#B698C5] flex items-center justify-center">
              <span className="text-white text-3xl font-thin">BN</span>
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#662E91] rounded-full flex items-center justify-center hover:bg-[#7d3aaa] transition-colors">
              <Camera className="w-4 h-4 text-white" />
            </button>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-thin text-[#662E91] mb-1">{firstName} {lastName}</h2>
            <p className="text-sm font-light text-[#8B8B8B] mb-2">{email}</p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#8B8B8B]" />
                <span className="text-sm font-light text-[#636363]">{phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#8B8B8B]" />
                <span className="text-sm font-light text-[#636363]">Johannesburg, ZA</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs font-light text-[#8B8B8B] mb-1">Customer Since</p>
            <p className="text-base font-thin text-[#662E91]">January 2020</p>
            <div className="mt-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-thin">
                <Check className="w-3 h-3" />
                Verified
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-3 mb-8 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-thin transition-colors whitespace-nowrap ${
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

      {/* Personal Info Tab */}
      {activeTab === 'personal' && (
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
          <h3 className="text-xl font-thin text-[#662E91] mb-6">Personal Information</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-thin text-[#662E91] mb-2">First Name</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
              />
            </div>

            <div>
              <label className="block text-sm font-thin text-[#662E91] mb-2">Last Name</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
              />
            </div>

            <div>
              <label className="block text-sm font-thin text-[#662E91] mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
              />
            </div>

            <div>
              <label className="block text-sm font-thin text-[#662E91] mb-2">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
              />
            </div>

            <div>
              <label className="block text-sm font-thin text-[#662E91] mb-2">Date of Birth</label>
              <input
                type="date"
                value={dateOfBirth}
                disabled
                className="w-full px-4 py-3 bg-[#F8F9FA] border border-border rounded-xl text-sm font-light text-[#8B8B8B] cursor-not-allowed"
              />
              <p className="text-xs font-light text-[#8B8B8B] mt-1">Contact support to update your date of birth</p>
            </div>

            <div>
              <label className="block text-sm font-thin text-[#662E91] mb-2">ID Number</label>
              <input
                type="text"
                value={idNumber}
                disabled
                className="w-full px-4 py-3 bg-[#F8F9FA] border border-border rounded-xl text-sm font-light text-[#8B8B8B] cursor-not-allowed"
              />
              <p className="text-xs font-light text-[#8B8B8B] mt-1">Contact support to update your ID number</p>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-thin text-[#662E91] mb-2">Physical Address</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleSavePersonalInfo}
              className="px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
            >
              Save Changes
            </button>
            <button className="px-8 py-3 bg-white border border-border text-[#636363] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Security Tab */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          {/* Change Password */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#F0EAF4] flex items-center justify-center">
                  <Lock className="w-6 h-6 text-[#662E91]" />
                </div>
                <div>
                  <h3 className="text-base font-thin text-[#662E91] mb-1">Password</h3>
                  <p className="text-sm font-light text-[#8B8B8B]">Last changed 3 months ago</p>
                </div>
              </div>
              <button
                onClick={() => setShowPasswordModal(true)}
                className="px-6 py-2 bg-[#F0EAF4] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#E5D9F2] transition-colors"
              >
                Change Password
              </button>
            </div>
          </div>

          {/* Change PIN */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#F0EAF4] flex items-center justify-center">
                  <Shield className="w-6 h-6 text-[#662E91]" />
                </div>
                <div>
                  <h3 className="text-base font-thin text-[#662E91] mb-1">Transaction PIN</h3>
                  <p className="text-sm font-light text-[#8B8B8B]">4-digit PIN for authorizing transactions</p>
                </div>
              </div>
              <button
                onClick={() => setShowPinModal(true)}
                className="px-6 py-2 bg-[#F0EAF4] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#E5D9F2] transition-colors"
              >
                Change PIN
              </button>
            </div>
          </div>

          {/* Two-Factor Authentication */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#F0EAF4] flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-[#662E91]" />
                </div>
                <div>
                  <h3 className="text-base font-thin text-[#662E91] mb-1">Two-Factor Authentication</h3>
                  <p className="text-sm font-light text-[#8B8B8B]">Add an extra layer of security to your account</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={twoFactorEnabled}
                  onChange={(e) => setTwoFactorEnabled(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#662E91]"></div>
              </label>
            </div>
          </div>

          {/* Biometric Authentication */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#F0EAF4] flex items-center justify-center">
                  <User className="w-6 h-6 text-[#662E91]" />
                </div>
                <div>
                  <h3 className="text-base font-thin text-[#662E91] mb-1">Biometric Login</h3>
                  <p className="text-sm font-light text-[#8B8B8B]">Use fingerprint or face recognition to login</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={biometricsEnabled}
                  onChange={(e) => setBiometricsEnabled(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#662E91]"></div>
              </label>
            </div>
          </div>

          {/* Active Sessions */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
            <h3 className="text-lg font-thin text-[#662E91] mb-4">Active Sessions</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-xl">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-[#662E91]" />
                  <div>
                    <p className="text-sm font-thin text-[#636363]">Chrome on Windows</p>
                    <p className="text-xs font-light text-[#8B8B8B]">Johannesburg, South Africa • Active now</p>
                  </div>
                </div>
                <span className="text-xs font-thin text-green-600">Current Session</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-xl">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-[#662E91]" />
                  <div>
                    <p className="text-sm font-thin text-[#636363]">Mobile App on Android</p>
                    <p className="text-xs font-light text-[#8B8B8B]">Johannesburg, South Africa • 2 hours ago</p>
                  </div>
                </div>
                <button className="text-sm text-red-600 hover:underline">End Session</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === 'notifications' && (
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
          <h3 className="text-xl font-thin text-[#662E91] mb-6">Notification Preferences</h3>

          <div className="space-y-6">
            <div>
              <h4 className="text-base font-thin text-[#662E91] mb-4">Channel Preferences</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-xl">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-[#662E91]" />
                    <div>
                      <p className="text-sm font-thin text-[#636363]">Email Notifications</p>
                      <p className="text-xs font-light text-[#8B8B8B]">Receive notifications via email</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={emailNotifications}
                      onChange={(e) => setEmailNotifications(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#662E91]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-xl">
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#662E91]" />
                    <div>
                      <p className="text-sm font-thin text-[#636363]">SMS Notifications</p>
                      <p className="text-xs font-light text-[#8B8B8B]">Receive notifications via SMS</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={smsNotifications}
                      onChange={(e) => setSmsNotifications(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#662E91]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-xl">
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5 text-[#662E91]" />
                    <div>
                      <p className="text-sm font-thin text-[#636363]">Push Notifications</p>
                      <p className="text-xs font-light text-[#8B8B8B]">Receive notifications on your device</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pushNotifications}
                      onChange={(e) => setPushNotifications(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#662E91]"></div>
                  </label>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h4 className="text-base font-thin text-[#662E91] mb-4">Notification Types</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-xl">
                  <div>
                    <p className="text-sm font-thin text-[#636363]">Transaction Alerts</p>
                    <p className="text-xs font-light text-[#8B8B8B]">Get notified about all transactions</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={transactionAlerts}
                      onChange={(e) => setTransactionAlerts(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#662E91]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-xl">
                  <div>
                    <p className="text-sm font-thin text-[#636363]">Security Alerts</p>
                    <p className="text-xs font-light text-[#8B8B8B]">Important security updates and warnings</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={securityAlerts}
                      onChange={(e) => setSecurityAlerts(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#662E91]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-xl">
                  <div>
                    <p className="text-sm font-thin text-[#636363]">Marketing Emails</p>
                    <p className="text-xs font-light text-[#8B8B8B]">Promotional offers and updates</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={marketingEmails}
                      onChange={(e) => setMarketingEmails(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#662E91]"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button className="px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors">
              Save Preferences
            </button>
          </div>
        </div>
      )}

      {/* Preferences Tab */}
      {activeTab === 'preferences' && (
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
          <h3 className="text-xl font-thin text-[#662E91] mb-6">Account Preferences</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-thin text-[#662E91] mb-2">Language</label>
              <div className="relative">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] appearance-none focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                >
                  <option value="English">English</option>
                  <option value="Afrikaans">Afrikaans</option>
                  <option value="Zulu">isiZulu</option>
                  <option value="Xhosa">isiXhosa</option>
                  <option value="Sotho">Sesotho</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B8B8B] pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-thin text-[#662E91] mb-2">Currency</label>
              <div className="relative">
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] appearance-none focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                >
                  <option value="ZAR">ZAR (South African Rand)</option>
                  <option value="USD">USD (US Dollar)</option>
                  <option value="EUR">EUR (Euro)</option>
                  <option value="GBP">GBP (British Pound)</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B8B8B] pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="text-base font-thin text-[#662E91] mb-4">Statement Preferences</h4>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="radio" name="statement" defaultChecked className="w-4 h-4 text-[#662E91]" />
                <span className="text-sm font-light text-[#636363]">Monthly statements via email</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="radio" name="statement" className="w-4 h-4 text-[#662E91]" />
                <span className="text-sm font-light text-[#636363]">Quarterly statements via email</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="radio" name="statement" className="w-4 h-4 text-[#662E91]" />
                <span className="text-sm font-light text-[#636363]">No automatic statements</span>
              </label>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors">
              Save Preferences
            </button>
          </div>
        </div>
      )}

      {/* Privacy Tab */}
      {activeTab === 'privacy' && (
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
          <h3 className="text-xl font-thin text-[#662E91] mb-6">Privacy Settings</h3>

          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-xl">
              <div>
                <p className="text-sm font-thin text-[#636363] mb-1">Share data for marketing purposes</p>
                <p className="text-xs font-light text-[#8B8B8B]">Allow us to use your data for personalized offers</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={shareDataForMarketing}
                  onChange={(e) => setShareDataForMarketing(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#662E91]"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-xl">
              <div>
                <p className="text-sm font-thin text-[#636363] mb-1">Share data with partners</p>
                <p className="text-xs font-light text-[#8B8B8B]">Share anonymized data with trusted partners</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={shareDataWithPartners}
                  onChange={(e) => setShareDataWithPartners(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#662E91]"></div>
              </label>
            </div>

            <div className="p-4 bg-[#F8F9FA] rounded-xl">
              <p className="text-sm font-thin text-[#636363] mb-3">Profile Visibility</p>
              <div className="space-y-2">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="visibility"
                    value="private"
                    checked={profileVisibility === 'private'}
                    onChange={(e) => setProfileVisibility(e.target.value)}
                    className="w-4 h-4 text-[#662E91]"
                  />
                  <span className="text-sm font-light text-[#636363]">Private - Only visible to you</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="visibility"
                    value="contacts"
                    checked={profileVisibility === 'contacts'}
                    onChange={(e) => setProfileVisibility(e.target.value)}
                    className="w-4 h-4 text-[#662E91]"
                  />
                  <span className="text-sm font-light text-[#636363]">Contacts - Visible to your saved contacts</span>
                </label>
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h4 className="text-base font-thin text-[#662E91] mb-4">Data Management</h4>
              <div className="space-y-3">
                <button className="w-full px-6 py-3 bg-white border border-border rounded-xl text-sm font-thin text-[#636363] hover:border-[#662E91] transition-colors text-left flex items-center justify-between">
                  <span>Download my data</span>
                  <ChevronRight className="w-5 h-5 text-[#8B8B8B]" />
                </button>
                <button className="w-full px-6 py-3 bg-white border border-border rounded-xl text-sm font-thin text-[#636363] hover:border-[#662E91] transition-colors text-left flex items-center justify-between">
                  <span>Request data deletion</span>
                  <ChevronRight className="w-5 h-5 text-[#8B8B8B]" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button className="px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors">
              Save Privacy Settings
            </button>
          </div>
        </div>
      )}

      {/* Documents Tab */}
      {activeTab === 'documents' && (
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
          <h3 className="text-xl font-thin text-[#662E91] mb-6">Documents & Statements</h3>

          <div className="space-y-4">
            <div className="p-4 bg-[#F8F9FA] rounded-xl flex items-center justify-between hover:bg-[#F0EAF4] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-[#662E91]" />
                <div>
                  <p className="text-sm font-thin text-[#636363]">Bank Statement - December 2025</p>
                  <p className="text-xs font-light text-[#8B8B8B]">Generated on 01 Jan 2026</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors">
                Download
              </button>
            </div>

            <div className="p-4 bg-[#F8F9FA] rounded-xl flex items-center justify-between hover:bg-[#F0EAF4] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-[#662E91]" />
                <div>
                  <p className="text-sm font-thin text-[#636363]">Bank Statement - November 2025</p>
                  <p className="text-xs font-light text-[#8B8B8B]">Generated on 01 Dec 2025</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors">
                Download
              </button>
            </div>

            <div className="p-4 bg-[#F8F9FA] rounded-xl flex items-center justify-between hover:bg-[#F0EAF4] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-[#662E91]" />
                <div>
                  <p className="text-sm font-thin text-[#636363]">Tax Certificate 2025</p>
                  <p className="text-xs font-light text-[#8B8B8B]">Generated on 15 Jan 2026</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors">
                Download
              </button>
            </div>

            <div className="p-4 bg-[#F8F9FA] rounded-xl flex items-center justify-between hover:bg-[#F0EAF4] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-[#662E91]" />
                <div>
                  <p className="text-sm font-thin text-[#636363]">Card Agreement</p>
                  <p className="text-xs font-light text-[#8B8B8B]">Last updated 12 Jan 2020</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors">
                Download
              </button>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <h4 className="text-base font-thin text-[#662E91] mb-4">Request Custom Statement</h4>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-light text-[#636363] mb-2">Start Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>
              <div>
                <label className="block text-sm font-light text-[#636363] mb-2">End Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                />
              </div>
            </div>
            <button className="px-8 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors">
              Generate Statement
            </button>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-thin text-[#662E91]">Change Password</h2>
              <button onClick={() => setShowPasswordModal(false)}>
                <X className="w-6 h-6 text-[#8B8B8B]" />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Current Password</label>
                <div className="relative">
                  <input
                    type={showCurrentPassword ? 'text' : 'password'}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#B698C5] pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2"
                  >
                    {showCurrentPassword ? (
                      <EyeOff className="w-5 h-5 text-[#8B8B8B]" />
                    ) : (
                      <Eye className="w-5 h-5 text-[#8B8B8B]" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">New Password</label>
                <div className="relative">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#B698C5] pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2"
                  >
                    {showNewPassword ? (
                      <EyeOff className="w-5 h-5 text-[#8B8B8B]" />
                    ) : (
                      <Eye className="w-5 h-5 text-[#8B8B8B]" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-thin text-[#662E91] mb-2">Confirm New Password</label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-border rounded-xl text-sm font-light text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#B698C5] pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-5 h-5 text-[#8B8B8B]" />
                    ) : (
                      <Eye className="w-5 h-5 text-[#8B8B8B]" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setShowPasswordModal(false)}
                className="flex-1 px-6 py-3 bg-white border border-border text-[#636363] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleChangePassword}
                className="flex-1 px-6 py-3 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
              >
                Update Password
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

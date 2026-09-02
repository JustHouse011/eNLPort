import { Lock, Bell, Globe, Shield, Eye, EyeOff, Smartphone, Mail, User, Phone } from 'lucide-react';
import { useState } from 'react';

export function AccountSettingsPage() {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-border px-4 sm:px-8 py-4 sticky top-0 z-10">
        <h1 className="text-2xl font-thin text-[#636363]">
          Account <span className="text-[#662E91] font-thin">Settings</span>
        </h1>
        <p className="text-sm text-[#8B8B8B] font-light mt-1">Manage your account preferences and security</p>
      </div>

      {/* Main Content */}
      <div className="p-4 md:p-8 max-w-5xl mx-auto">
        <div className="space-y-6">
          {/* Personal Information */}
          <div className="bg-white rounded-xl p-6 border border-border">
            <div className="flex items-center gap-2 mb-6">
              <User className="w-5 h-5 text-[#662E91]" />
              <h2 className="text-lg font-thin text-[#636363]">Personal Information</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-thin text-[#636363] mb-2">Full Name</label>
                <input
                  type="text"
                  defaultValue="Bongani Nombamba"
                  className="w-full px-4 py-3 border border-[#636363] rounded-lg bg-white text-[#636363] outline-none focus:border-[#662E91] transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-thin text-[#636363] mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B8B8B]" />
                  <input
                    type="email"
                    defaultValue="bongani.nombamba@enlbank.com"
                    className="w-full pl-12 pr-4 py-3 border border-[#636363] rounded-lg bg-white text-[#636363] outline-none focus:border-[#662E91] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-thin text-[#636363] mb-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B8B8B]" />
                  <input
                    type="tel"
                    defaultValue="+27 82 555 1234"
                    className="w-full pl-12 pr-4 py-3 border border-[#636363] rounded-lg bg-white text-[#636363] outline-none focus:border-[#662E91] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-thin text-[#636363] mb-2">Username</label>
                <input
                  type="text"
                  defaultValue="bongani"
                  className="w-full px-4 py-3 border border-[#636363] rounded-lg bg-white text-[#636363] outline-none focus:border-[#662E91] transition-colors"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button className="px-6 py-3 bg-[#662E91] text-white rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin">
                Save Changes
              </button>
            </div>
          </div>

          {/* Security Settings */}
          <div className="bg-white rounded-xl p-6 border border-border">
            <div className="flex items-center gap-2 mb-6">
              <Shield className="w-5 h-5 text-[#662E91]" />
              <h2 className="text-lg font-thin text-[#636363]">Security</h2>
            </div>

            {/* Change Password */}
            <div className="mb-6 pb-6 border-b border-border">
              <h3 className="text-base font-thin text-[#636363] mb-4">Change Password</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-thin text-[#636363] mb-2">Current Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B8B8B]" />
                    <input
                      type={showCurrentPassword ? 'text' : 'password'}
                      className="w-full pl-12 pr-12 py-3 border border-[#636363] rounded-lg bg-white text-[#636363] outline-none focus:border-[#662E91] transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8B8B8B] hover:text-[#662E91] transition-colors"
                    >
                      {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-thin text-[#636363] mb-2">New Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B8B8B]" />
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        className="w-full pl-12 pr-12 py-3 border border-[#636363] rounded-lg bg-white text-[#636363] outline-none focus:border-[#662E91] transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8B8B8B] hover:text-[#662E91] transition-colors"
                      >
                        {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-thin text-[#636363] mb-2">Confirm Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B8B8B]" />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        className="w-full pl-12 pr-12 py-3 border border-[#636363] rounded-lg bg-white text-[#636363] outline-none focus:border-[#662E91] transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8B8B8B] hover:text-[#662E91] transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                </div>

                <button className="px-6 py-3 bg-[#662E91] text-white rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin">
                  Update Password
                </button>
              </div>
            </div>

            {/* Two-Factor Authentication */}
            <div>
              <h3 className="text-base font-thin text-[#636363] mb-4">Two-Factor Authentication</h3>
              <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-lg">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-[#662E91]" />
                  <div>
                    <p className="font-thin text-[#636363]">Enable 2FA</p>
                    <p className="text-sm text-[#8B8B8B] font-light">Add an extra layer of security to your account</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={twoFactorEnabled}
                    onChange={(e) => setTwoFactorEnabled(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#662E91]"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="bg-white rounded-xl p-6 border border-border">
            <div className="flex items-center gap-2 mb-6">
              <Bell className="w-5 h-5 text-[#662E91]" />
              <h2 className="text-lg font-thin text-[#636363]">Notification Preferences</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-lg">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#662E91]" />
                  <div>
                    <p className="font-thin text-[#636363]">Email Notifications</p>
                    <p className="text-sm text-[#8B8B8B] font-light">Receive account updates via email</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={emailNotifications}
                    onChange={(e) => setEmailNotifications(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#662E91]"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-lg">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-[#662E91]" />
                  <div>
                    <p className="font-thin text-[#636363]">SMS Notifications</p>
                    <p className="text-sm text-[#8B8B8B] font-light">Receive transaction alerts via SMS</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={smsNotifications}
                    onChange={(e) => setSmsNotifications(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#662E91]"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-[#F8F9FA] rounded-lg">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-[#662E91]" />
                  <div>
                    <p className="font-thin text-[#636363]">Push Notifications</p>
                    <p className="text-sm text-[#8B8B8B] font-light">Receive app notifications on your device</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={pushNotifications}
                    onChange={(e) => setPushNotifications(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#662E91]"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Language & Region */}
          <div className="bg-white rounded-xl p-6 border border-border">
            <div className="flex items-center gap-2 mb-6">
              <Globe className="w-5 h-5 text-[#662E91]" />
              <h2 className="text-lg font-thin text-[#636363]">Language & Region</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-thin text-[#636363] mb-2">Language</label>
                <select className="w-full px-4 py-3 border border-[#636363] rounded-lg bg-white text-[#636363] outline-none focus:border-[#662E91] transition-colors">
                  <option value="en">English</option>
                  <option value="zu">isiZulu</option>
                  <option value="xh">isiXhosa</option>
                  <option value="af">Afrikaans</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-thin text-[#636363] mb-2">Currency</label>
                <select className="w-full px-4 py-3 border border-[#636363] rounded-lg bg-white text-[#636363] outline-none focus:border-[#662E91] transition-colors">
                  <option value="ZAR">ZAR (R)</option>
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button className="px-6 py-3 bg-[#662E91] text-white rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin">
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

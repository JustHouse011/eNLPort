import { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Instagram, Linkedin, Facebook, CheckCircle2, ThumbsUp, FileText, ShieldCheck } from 'lucide-react';
import backgroundImage from '../imports/ForgotPassword-4-3/e42c1b1f83369619a01d86c4e55e818ba31c76a6.png';
import logoSvg from '../imports/new_logo_full_colour.svg';

interface LoginPageProps {
  onLogin: () => void;
  onForgotPassword: () => void;
  onBackToLanding: () => void;
}

export function LoginPage({ onLogin, onForgotPassword, onBackToLanding }: LoginPageProps) {
  const [step, setStep] = useState<'login' | 'forgot' | 'otp' | 'new-password' | 'success'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [resetOption, setResetOption] = useState<'password' | 'username'>('password');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const otpRefs = [useRef<HTMLInputElement | null>(null), useRef<HTMLInputElement | null>(null), useRef<HTMLInputElement | null>(null), useRef<HTMLInputElement | null>(null)];

  useEffect(() => {
    if (step === 'otp') {
      otpRefs[0].current?.focus();
    }
  }, [step]);

  const handleSubmitLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.toLowerCase() === 'bongani' || username === 'bongani.nombamba@enlbank.com') {
      onLogin();
    }
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('otp');
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const nextOtp = [...otp];
    nextOtp[index] = value;
    setOtp(nextOtp);
    if (value && index < 3) {
      otpRefs[index + 1].current?.focus();
    }
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.join('').length === 4) {
      setStep('new-password');
    }
  };

  const handleNewPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || newPassword !== confirmPassword) {
      return;
    }
    setStep('success');
  };

  const renderHeader = () => (
    <header className="flex items-center justify-between pb-6 border-b border-[#E5E7EB]">
      <img src={logoSvg} alt="eNL Mutual Bank" className="h-10" />
      <button
        type="button"
        onClick={onBackToLanding}
        className="rounded-full border border-[#662E91] px-5 py-2 text-sm font-semibold text-[#662E91] transition hover:bg-[#F6EEFF]"
      >
        Sign Up
      </button>
    </header>
  );

  const screenTitle = () => {
    switch (step) {
      case 'login':
        return 'Login';
      case 'forgot':
        return 'Forgot Password';
      case 'otp':
        return 'Check Your Email';
      case 'new-password':
        return 'Set New Password';
      case 'success':
        return 'Successful!';
      default:
        return 'Login';
    }
  };

  const RightPanelGlassBox = ({ title }: { title: string }) => (
    <div className="w-full max-w-[28rem] rounded-[13px] border border-[#662E91]/40 bg-[#662E91]/20 p-5 shadow-[0_32px_64px_rgba(15,23,42,0.22)] backdrop-blur-xl text-white">
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white whitespace-nowrap">{title}</h2>
        <p className="mt-3 text-sm text-slate-200">Fast onboarding with secure document capture, tailored guidance, and bank-grade protection.</p>
      </div>
      <div className="space-y-4">
        <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
          <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-[#662E91]/25 text-white">
            <ThumbsUp className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-white">Fast approvals</p>
            <p className="mt-1 text-sm text-white">Move through your onboarding steps quickly with clear progress and instant checks.</p>
          </div>
        </div>
        <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
          <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-[#662E91]/25 text-white">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-white">Document-ready</p>
            <p className="mt-1 text-sm text-white">Upload IDs, permits, or business documents securely in a few easy steps.</p>
          </div>
        </div>
        <div className="flex items-start gap-4 rounded-[13px] border border-[#662E91]/25 bg-[#662E91]/18 p-4 backdrop-blur-sm text-white">
          <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-[#662E91]/25 text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-white">Secure data</p>
            <p className="mt-1 text-sm text-white">We keep your information protected through every onboarding stage.</p>
          </div>
        </div>
      </div>
    </div>
  );

  const screenSubtitle = () => {
    switch (step) {
      case 'login':
        return 'Welcome Back';
      case 'forgot':
        return 'What do want to reset?';
      case 'otp':
        return 'We have sent a 4-digit code to the registered email ID. Please use it below to proceed further.';
      case 'new-password':
        return 'Create a new password. Ensure it differs from previous ones for security.';
      case 'success':
        return 'Your password has been changed. Click continue to login';
      default:
        return '';
    }
  };

  const renderFooterButton = () => {
    const buttonText = step === 'new-password' ? 'Update' : step === 'success' ? 'Login' : 'Next';
    return (
      <button
        type={step === 'success' ? 'button' : 'submit'}
        onClick={step === 'success' ? onLogin : undefined}
        className="w-full rounded-[18px] bg-[#662E91] px-6 py-4 text-base font-semibold text-white shadow-[0_16px_30px_rgba(102,46,145,0.16)] transition duration-200 hover:bg-[#7d3aaa]"
      >
        {buttonText}
      </button>
    );
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-white">
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-10 lg:px-14 py-10">
        <div className="relative w-full max-w-xl">
          <div className="absolute inset-0 rounded-[32px] bg-[#F6F0FF] opacity-60" />
          <div className="relative rounded-[32px] border border-[#F0E9FF] bg-white p-10 sm:p-12 shadow-[0_24px_60px_rgba(102,46,145,0.08)]">
            {renderHeader()}
            <div className="mt-10">
              <div className="mb-10">
                <h1 className="text-4xl font-semibold tracking-tight text-[#662E91]">{screenTitle()}</h1>
                <p className="mt-3 max-w-xl text-sm text-[#8B8B8B]">{screenSubtitle()}</p>
              </div>

              {step === 'login' && (
                <form onSubmit={handleSubmitLogin} className="space-y-6">
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-[#4B5563]">
                      Email or Username <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Enter Email or Username"
                      className="w-full rounded-[20px] border border-[#D1D5DB] bg-[#FBFBFC] px-5 py-4 text-sm text-[#111827] outline-none transition duration-200 focus:border-[#662E91] focus:ring-1 focus:ring-[#662E91]/20"
                      required
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-[#4B5563]">
                      Password <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter Password"
                        className="w-full rounded-[20px] border border-[#D1D5DB] bg-[#FBFBFC] px-5 py-4 pr-12 text-sm text-[#111827] outline-none transition duration-200 focus:border-[#662E91] focus:ring-1 focus:ring-[#662E91]/20"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#662E91] transition-colors"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  {renderFooterButton()}

                  <div className="mt-6 text-sm text-[#6B7280]">
                    Forgot Password?{' '}
                    <button
                      type="button"
                      onClick={() => setStep('forgot')}
                      className="font-semibold text-[#662E91] hover:underline"
                    >
                      Reset
                    </button>
                  </div>
                </form>
              )}

              {step === 'forgot' && (
                <form onSubmit={handleForgotSubmit} className="space-y-6">
                  <button
                    type="button"
                    onClick={() => setStep('login')}
                    className="text-sm font-semibold text-[#662E91] hover:underline"
                  >
                    Back to Login
                  </button>

                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row gap-4 rounded-[20px] border border-[#E9E5F7] bg-[#FAF8FF] p-4">
                      <label className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="resetOption"
                          value="password"
                          checked={resetOption === 'password'}
                          onChange={() => setResetOption('password')}
                          className="h-4 w-4 text-[#662E91] accent-[#662E91]"
                        />
                        <span className="text-sm text-[#363636]">Password</span>
                      </label>
                      <label className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="resetOption"
                          value="username"
                          checked={resetOption === 'username'}
                          onChange={() => setResetOption('username')}
                          className="h-4 w-4 text-[#662E91] accent-[#662E91]"
                        />
                        <span className="text-sm text-[#363636]">Username</span>
                      </label>
                    </div>

                    <div className="space-y-3">
                      <label className="block text-sm font-medium text-[#4B5563]">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter Email"
                        className="w-full rounded-[20px] border border-[#D1D5DB] bg-[#FBFBFC] px-5 py-4 text-sm text-[#111827] outline-none transition duration-200 focus:border-[#662E91] focus:ring-1 focus:ring-[#662E91]/20"
                        required
                      />
                    </div>

                    <div className="space-y-3">
                      <label className="block text-sm font-medium text-[#4B5563]">
                        Cell Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter Cell Number"
                        className="w-full rounded-[20px] border border-[#D1D5DB] bg-[#FBFBFC] px-5 py-4 text-sm text-[#111827] outline-none transition duration-200 focus:border-[#662E91] focus:ring-1 focus:ring-[#662E91]/20"
                        required
                      />
                    </div>
                  </div>

                  {renderFooterButton()}
                </form>
              )}

              {step === 'otp' && (
                <form onSubmit={handleOtpSubmit} className="space-y-10">
                  <div className="flex justify-center gap-4">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        id={`otp-${index}`}
                        ref={otpRefs[index]}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value.replace(/[^0-9]/g, ''))}
                        className="h-16 w-16 rounded-[16px] border border-[#662E91] bg-white text-center text-2xl font-semibold text-[#662E91] outline-none transition duration-200 focus:border-[#662E91] focus:ring-2 focus:ring-[#662E91]/20"
                      />
                    ))}
                  </div>

                  {renderFooterButton()}
                </form>
              )}

              {step === 'new-password' && (
                <form onSubmit={handleNewPasswordSubmit} className="space-y-6">
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-[#4B5563]">
                      New Password <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Enter new password"
                        className="w-full rounded-[20px] border border-[#D1D5DB] bg-[#FBFBFC] px-5 py-4 pr-12 text-sm text-[#111827] outline-none transition duration-200 focus:border-[#662E91] focus:ring-1 focus:ring-[#662E91]/20"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#662E91] transition-colors"
                      >
                        {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-[#4B5563]">
                      Confirm New Password <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm password"
                        className="w-full rounded-[20px] border border-[#D1D5DB] bg-[#FBFBFC] px-5 py-4 pr-12 text-sm text-[#111827] outline-none transition duration-200 focus:border-[#662E91] focus:ring-1 focus:ring-[#662E91]/20"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#662E91] transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  {renderFooterButton()}
                </form>
              )}

              {step === 'success' && (
                <div className="space-y-10 text-center">
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#662E91] text-[#662E91]">
                    <CheckCircle2 size={40} />
                  </div>
                  {renderFooterButton()}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="hidden lg:flex lg:w-1/2 items-center justify-center overflow-hidden relative">
        <img
          src={backgroundImage}
          alt="Login background"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/50 to-transparent" />
        <div className="relative z-10 flex min-h-full w-full items-center justify-center p-4">
          <RightPanelGlassBox title="Banking You for a Purpose" />
        </div>
      </div>
    </div>
  );
}

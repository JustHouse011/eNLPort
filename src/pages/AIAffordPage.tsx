import { useState } from 'react';
import { ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';

interface AIAffordPageProps {
  onNavigate: (item: string) => void;
}

// Gauge Chart Component
function GaugeChart({ percentage, color }: { percentage: number; color: string }) {
  const angle = (percentage / 100) * 180 - 90;
  const radius = 80;
  const x = 100 + radius * Math.cos((angle * Math.PI) / 180);
  const y = 100 + radius * Math.sin((angle * Math.PI) / 180);

  return (
    <svg width="200" height="140" viewBox="0 0 200 140" className="mx-auto">
      {/* Background arc */}
      <path
        d="M 20 100 A 80 80 0 0 1 180 100"
        fill="none"
        stroke="#E5E7EB"
        strokeWidth="8"
      />
      {/* Progress arc */}
      <path
        d="M 20 100 A 80 80 0 0 1 180 100"
        fill="none"
        stroke={color}
        strokeWidth="8"
        strokeDasharray={`${(percentage / 100) * 251.3} 251.3`}
      />
      {/* Needle */}
      <line x1="100" y1="100" x2={x} y2={y} stroke={color} strokeWidth="3" />
      <circle cx="100" cy="100" r="6" fill={color} />
      {/* Center text */}
      <text x="100" y="125" textAnchor="middle" className="text-sm font-bold" fill={color}>
        {percentage.toFixed(1)}%
      </text>
    </svg>
  );
}

export function AIAffordPage({ onNavigate }: AIAffordPageProps) {
  const [currentBalance, setCurrentBalance] = useState('62000');
  const [monthlyIncome, setMonthlyIncome] = useState('35000');
  const [monthlyExpenses, setMonthlyExpenses] = useState('18000');
  const [oneTimeExpenses, setOneTimeExpenses] = useState('1200');
  const [purchaseAmount, setPurchaseAmount] = useState('2000');

  const balanceValue = parseFloat(currentBalance) || 0;
  const incomeValue = parseFloat(monthlyIncome) || 0;
  const expensesValue = parseFloat(monthlyExpenses) || 0;
  const oneTimeValue = parseFloat(oneTimeExpenses) || 0;
  const purchaseValue = parseFloat(purchaseAmount) || 0;

  const disposableIncome = Math.max(incomeValue - expensesValue, 0);
  const remainingBalance = Math.max(balanceValue - purchaseValue - oneTimeValue, 0);
  const purchaseImpactBalance = balanceValue > 0 ? (purchaseValue / balanceValue) * 100 : 100;
  const purchaseImpactDisposable = disposableIncome > 0 ? (purchaseValue / disposableIncome) * 100 : 100;
  const affordabilityScore = Math.min(Math.max(100 - (purchaseImpactBalance * 0.5 + purchaseImpactDisposable * 0.5), 0), 100);
  const gaugeValue = affordabilityScore;

  const canAfford = balanceValue >= purchaseValue + oneTimeValue && purchaseImpactDisposable < 75 && disposableIncome > 0;
  const warningBalance = balanceValue < purchaseValue + oneTimeValue;
  const recommendationText = warningBalance
    ? 'Your available balance will be lower than the planned spend once this purchase is applied.'
    : canAfford
    ? 'Your purchase is reasonable compared to income and savings.'
    : 'This purchase may stretch your monthly budget and reduce cushions.';

  const bulletPoints = [
    warningBalance
      ? 'Balance after this purchase is below your safe reserve.'
      : 'Balance remains above the amount needed for this purchase.',
    disposableIncome === 0
      ? 'Your income and expenses are equal; build more buffer before large purchases.'
      : `Purchase is ${purchaseImpactDisposable.toFixed(1)}% of your disposable income.`,
    purchaseImpactBalance < 20
      ? 'The purchase uses less than 20% of your current balance.'
      : 'This purchase uses a larger portion of your current savings.',
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-white border-b border-border px-8 py-4 sticky top-0 z-10">
        <div className="flex items-center gap-4 mb-2">
          <button
            onClick={() => onNavigate('ai-insights')}
            className="p-2 hover:bg-[#F0EAF4] rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#662E91]" />
          </button>
          <div>
            <h1 className="text-2xl font-thin text-[#636363]">
              Affordability <span className="text-[#662E91] font-thin">Check</span>
            </h1>
            <p className="text-sm text-[#8B8B8B] font-light mt-1">Enter your details and get a tailored affordability analysis</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 md:p-8">
        <div className="grid grid-cols-1 xl:grid-cols-[1.4fr_1fr] gap-8 mb-8">
          <div className="bg-white rounded-2xl p-8 border border-border">
            <h2 className="text-lg font-thin text-[#662E91] mb-6">Your financial profile</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { label: 'Current Balance', value: currentBalance, setValue: setCurrentBalance },
                { label: 'Monthly Income', value: monthlyIncome, setValue: setMonthlyIncome },
                { label: 'Monthly Expenses', value: monthlyExpenses, setValue: setMonthlyExpenses },
                { label: 'Other One-Time Costs', value: oneTimeExpenses, setValue: setOneTimeExpenses },
                { label: 'Purchase Amount', value: purchaseAmount, setValue: setPurchaseAmount },
              ].map((field) => (
                <label key={field.label} className="block text-sm font-light text-[#636363]">
                  <span className="block mb-2">{field.label}</span>
                  <input
                    type="number"
                    min="0"
                    step="100"
                    value={field.value}
                    onChange={(e) => field.setValue(e.target.value)}
                    className="w-full rounded-2xl border border-[#D1D5DB] px-4 py-3 text-sm font-light text-[#363636] focus:border-[#662E91] focus:ring-2 focus:ring-[#E5D9F2] outline-none"
                  />
                </label>
              ))}
            </div>
            <div className="mt-6 text-sm font-light text-[#8B8B8B]">
              <p className="mb-2">Tip: enter your fixed monthly bills, food, transport, and any planned one-time expenses so the eNL Assistant can assess affordability realistically.</p>
              <p>We analyse both your savings position and monthly cash flow to produce a balanced recommendation.</p>
            </div>
          </div>

          <div className="bg-[#F0EAF4] rounded-2xl p-8 border border-[#B698C5]">
            <h2 className="text-lg font-thin text-[#662E91] mb-6">Quick metrics</h2>
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-5 border border-border">
                <p className="text-sm font-light text-[#8B8B8B] mb-2">Disposable Income</p>
                <p className="text-2xl font-thin text-[#662E91]">R{disposableIncome.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-border">
                <p className="text-sm font-light text-[#8B8B8B] mb-2">Remaining Balance</p>
                <p className="text-2xl font-thin text-[#B698C5]">R{remainingBalance.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-border">
                <p className="text-sm font-light text-[#8B8B8B] mb-2">Budget impact</p>
                <p className="text-2xl font-thin text-[#ef4444]">{purchaseImpactDisposable.toFixed(1)}%</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-2xl p-8 border border-border flex flex-col items-center">
            <h3 className="text-base font-thin text-[#662E91] mb-4">Affordability Gauge</h3>
            <GaugeChart percentage={gaugeValue} color={canAfford ? '#22c55e' : '#f97316'} />
            <p className="text-xs font-light text-[#8B8B8B] mt-4 text-center">
              This score combines savings impact and monthly budget pressure.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-border">
            <h3 className="text-base font-thin text-[#662E91] mb-6">Detailed results</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-light text-[#636363]">Purchase vs balance</span>
                  <span className="text-sm font-thin text-[#ef4444]">{purchaseImpactBalance.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-[#F0EAF4] rounded-full h-3">
                  <div className="bg-[#ef4444] h-3 rounded-full" style={{ width: `${Math.min(purchaseImpactBalance, 100)}%` }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-light text-[#636363]">Buy vs disposable income</span>
                  <span className="text-sm font-thin text-[#ef4444]">{purchaseImpactDisposable.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-[#F0EAF4] rounded-full h-3">
                  <div className="bg-[#ef4444] h-3 rounded-full" style={{ width: `${Math.min(purchaseImpactDisposable, 100)}%` }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-light text-[#636363]">One-time costs included</span>
                  <span className="text-sm font-thin text-[#662E91]">R{oneTimeValue.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="w-full bg-[#F0EAF4] rounded-full h-3">
                  <div className="bg-[#662E91] h-3 rounded-full" style={{ width: `${balanceValue > 0 ? Math.min((oneTimeValue / balanceValue) * 100, 100) : 0}%` }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`rounded-2xl p-8 mb-8 border-2 ${
          canAfford 
            ? 'bg-green-50 border-green-300' 
            : 'bg-orange-50 border-orange-300'
        }`}>
          <div className="flex items-start gap-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
              canAfford 
                ? 'bg-green-200' 
                : 'bg-orange-200'
            }`}>
              {canAfford ? (
                <CheckCircle className="w-6 h-6 text-green-700" />
              ) : (
                <AlertCircle className="w-6 h-6 text-orange-700" />
              )}
            </div>
            <div>
              <h2 className={`text-lg font-thin mb-2 ${
                canAfford 
                  ? 'text-green-700' 
                  : 'text-orange-700'
              }`}>
                {canAfford 
                  ? 'This purchase looks affordable for your current profile' 
                  : 'Your current cash flow suggests caution'
                }
              </h2>
              <p className={`text-sm font-light ${
                canAfford 
                  ? 'text-green-600' 
                  : 'text-orange-600'
              }`}>
                {recommendationText}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 border border-border">
            <p className="text-sm font-light text-[#8B8B8B] mb-3">Score</p>
            <p className="text-3xl font-thin text-[#662E91] mb-3">{gaugeValue.toFixed(0)}</p>
            <p className="text-xs font-light text-[#8B8B8B]">
              A higher score means better affordability with less budget strain.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-border">
            <p className="text-sm font-light text-[#8B8B8B] mb-3">Cash Cushion</p>
            <p className="text-2xl font-thin text-[#B698C5] mb-3">
              R{remainingBalance.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <p className="text-xs font-light text-[#8B8B8B]">
              This is how much is left after the planned purchase and one-time costs.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-border">
            <p className="text-sm font-light text-[#8B8B8B] mb-3">Monthly Pressure</p>
            <p className="text-2xl font-thin text-[#ef4444] mb-3">{purchaseImpactDisposable.toFixed(1)}%</p>
            <p className="text-xs font-light text-[#8B8B8B]">
              Percentage of disposable income required to cover the purchase.
            </p>
          </div>
        </div>

        <div className="bg-[#F0EAF4] rounded-2xl p-6 border border-[#B698C5] mb-8">
          <h3 className="text-base font-thin text-[#662E91] mb-3">eNL Assistant Analysis</h3>
          <p className="text-sm font-light text-[#636363] mb-4">
            Based on your income and expenses, this page gives you an affordability score and a simple recommendation. Adjust the values above to see how different purchase sizes or costs affect your outcome.
          </p>
          <ul className="space-y-2 text-sm font-light text-[#636363]">
            {bulletPoints.map((point, index) => (
              <li key={index}>• {point}</li>
            ))}
          </ul>
        </div>

        <button
          onClick={() => onNavigate('ai-insights')}
          className="px-8 py-3 bg-white border border-[#B698C5] text-[#662E91] rounded-lg text-sm font-thin hover:bg-[#F0EAF4] transition-colors"
        >
          Back to Insights
        </button>
      </div>
    </div>
  );
}

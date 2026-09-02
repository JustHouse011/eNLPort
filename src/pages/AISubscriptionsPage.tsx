import { ArrowLeft, Repeat } from 'lucide-react';

interface Transaction {
  name: string;
  type: string;
  date: string;
  amount: number;
  isDebit: boolean;
}

interface AISubscriptionsPageProps {
  transactions: Transaction[];
  onNavigate: (item: string) => void;
}

// Donut Chart Component
function DonutChart({ data }: { data: { label: string; value: number; color: string }[] }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = -90;
  const radius = 80;
  const innerRadius = 50;
  
  const slices = data.map((item, index) => {
    const sliceAngle = (item.value / total) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + sliceAngle;
    currentAngle = endAngle;
    
    const startOuter = {
      x: 100 + radius * Math.cos((startAngle * Math.PI) / 180),
      y: 100 + radius * Math.sin((startAngle * Math.PI) / 180),
    };
    
    const endOuter = {
      x: 100 + radius * Math.cos((endAngle * Math.PI) / 180),
      y: 100 + radius * Math.sin((endAngle * Math.PI) / 180),
    };

    const startInner = {
      x: 100 + innerRadius * Math.cos((startAngle * Math.PI) / 180),
      y: 100 + innerRadius * Math.sin((startAngle * Math.PI) / 180),
    };
    
    const endInner = {
      x: 100 + innerRadius * Math.cos((endAngle * Math.PI) / 180),
      y: 100 + innerRadius * Math.sin((endAngle * Math.PI) / 180),
    };
    
    const largeArc = sliceAngle > 180 ? 1 : 0;
    
    const path = `M ${startOuter.x} ${startOuter.y} A ${radius} ${radius} 0 ${largeArc} 1 ${endOuter.x} ${endOuter.y} L ${endInner.x} ${endInner.y} A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${startInner.x} ${startInner.y} Z`;
    
    return (
      <path
        key={index}
        d={path}
        fill={item.color}
        stroke="white"
        strokeWidth="2"
      />
    );
  });
  
  return (
    <svg width="200" height="200" viewBox="0 0 200 200" className="mx-auto">
      {slices}
      <text x="100" y="100" textAnchor="middle" dy="0.3em" className="text-sm font-bold" fill="#662E91">
        R{(total).toLocaleString('en-ZA', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
      </text>
      <text x="100" y="115" textAnchor="middle" dy="0.3em" className="text-xs" fill="#8B8B8B">
        /month
      </text>
    </svg>
  );
}

export function AISubscriptionsPage({ transactions, onNavigate }: AISubscriptionsPageProps) {
  // Simulate detected recurring subscriptions
  const possibleSubscriptions = [
    {
      name: 'Entertainment Service',
      category: 'Subscriptions',
      estimatedMonthly: 99.99,
      lastDebit: '12 Dec 2025',
      frequency: 'Monthly',
      description: 'Potential streaming or media subscription',
      color: '#662E91'
    },
    {
      name: 'Cloud Storage',
      category: 'Digital Services',
      estimatedMonthly: 49.99,
      lastDebit: '11 Dec 2025',
      frequency: 'Monthly',
      description: 'Possible cloud backup or storage service',
      color: '#B698C5'
    },
    {
      name: 'Software License',
      category: 'Productivity',
      estimatedMonthly: 19.99,
      lastDebit: '10 Dec 2025',
      frequency: 'Monthly',
      description: 'Potential productivity tool or software subscription',
      color: '#E5D9F2'
    }
  ];

  const totalMonthlySubscriptions = possibleSubscriptions.reduce((sum, sub) => sum + sub.estimatedMonthly, 0);
  const donutData = possibleSubscriptions.map(sub => ({
    label: sub.name,
    value: sub.estimatedMonthly,
    color: sub.color
  }));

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
              Subscriptions <span className="text-[#662E91] font-thin">Analysis</span>
            </h1>
            <p className="text-sm text-[#8B8B8B] font-light mt-1">Track your recurring payments</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 md:p-8">
        {/* Main Insight */}
        <div className="bg-gradient-to-br from-[#662E91] to-[#8B4DB8] rounded-2xl p-8 mb-8 text-white">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
              <Repeat className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-thin mb-2">Your Recurring Payments</h2>
              <p className="text-base font-thin mb-2">
                We've identified <span className="font-bold">{possibleSubscriptions.length} potential recurring payments</span> in your transaction history.
              </p>
              <p className="text-sm font-light text-white/90">
                Estimated monthly cost: <span className="font-bold">R{totalMonthlySubscriptions.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Donut Chart */}
          <div className="bg-white rounded-2xl p-8 border border-border flex flex-col items-center">
            <h3 className="text-base font-thin text-[#662E91] mb-4">Subscription Distribution</h3>
            <DonutChart data={donutData} />
            <div className="mt-6 w-full space-y-2">
              {possibleSubscriptions.map((sub, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: sub.color }}></div>
                    <span className="font-light text-[#636363]">{sub.name}</span>
                  </div>
                  <span className="font-thin text-[#662E91]">R{sub.estimatedMonthly.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Summary Card */}
          <div className="bg-white rounded-2xl p-8 border border-border">
            <h3 className="text-lg font-thin text-[#662E91] mb-6">Monthly Breakdown</h3>
            <div className="space-y-6">
              {possibleSubscriptions.map((sub, i) => {
                const percentage = (sub.estimatedMonthly / totalMonthlySubscriptions) * 100;
                return (
                  <div key={i}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-light text-[#636363]">{sub.name}</span>
                      <span className="text-sm font-thin text-[#662E91]">{percentage.toFixed(0)}%</span>
                    </div>
                    <div className="w-full bg-[#F0EAF4] rounded-full h-2">
                      <div 
                        className="bg-[#662E91] h-2 rounded-full" 
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <p className="text-xs font-light text-[#8B8B8B] mt-1">
                      R{sub.estimatedMonthly.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/month
                    </p>
                  </div>
                );
              })}
              <div className="border-t border-border pt-4 mt-4">
                <div className="flex justify-between">
                  <span className="text-sm font-light text-[#636363]">Total Monthly Cost</span>
                  <span className="text-base font-thin text-[#662E91]">
                    R{totalMonthlySubscriptions.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subscriptions List */}
        <div className="mb-8">
          <h3 className="text-lg font-thin text-[#662E91] mb-4">Detected Subscriptions</h3>
          <div className="space-y-4">
            {possibleSubscriptions.map((subscription, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 border border-border hover:border-[#662E91] hover:shadow-sm transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-base font-thin text-[#662E91]">{subscription.name}</h4>
                    <p className="text-sm font-light text-[#8B8B8B]">{subscription.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-thin text-[#662E91]">
                      R{subscription.estimatedMonthly.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs font-light text-[#8B8B8B]">{subscription.frequency}</p>
                  </div>
                </div>
                <p className="text-sm font-light text-[#636363] mb-3">{subscription.description}</p>
                <p className="text-xs font-light text-[#8B8B8B]">Last detected: {subscription.lastDebit}</p>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insight */}
        <div className="bg-[#F0EAF4] rounded-2xl p-6 border border-[#B698C5] mb-8">
          <h3 className="text-base font-thin text-[#662E91] mb-3">Smart Tip</h3>
          <p className="text-sm font-light text-[#636363]">
            Reviewing subscriptions regularly can help optimise spending. Consider cancelling services you no longer use, or looking for annual billing options that might offer savings.
          </p>
        </div>

        {/* Action Tip */}
        <div className="bg-white rounded-2xl p-6 border border-border mb-8">
          <h3 className="text-base font-thin text-[#662E91] mb-3">Next Steps</h3>
          <ul className="space-y-2 text-sm font-light text-[#636363]">
            <li>• Review each subscription and confirm you actively use it</li>
            <li>• Look for services you may have forgotten about</li>
            <li>• Consider consolidating similar services</li>
            <li>• Contact providers about annual plans or discounts</li>
          </ul>
        </div>

        {/* Back Button */}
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


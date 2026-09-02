import { ArrowLeft, TrendingDown } from 'lucide-react';

interface Transaction {
  name: string;
  type: string;
  date: string;
  amount: number;
  isDebit: boolean;
}

interface AISpendingPageProps {
  transactions: Transaction[];
  onNavigate: (item: string) => void;
}

// Simple SVG Pie Chart Component
function PieChart({ data }: { data: { label: string; value: number; color: string }[] }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = -90;
  
  const slices = data.map((item, index) => {
    const sliceAngle = (item.value / total) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + sliceAngle;
    currentAngle = endAngle;
    
    const start = {
      x: 100 + 80 * Math.cos((startAngle * Math.PI) / 180),
      y: 100 + 80 * Math.sin((startAngle * Math.PI) / 180),
    };
    
    const end = {
      x: 100 + 80 * Math.cos((endAngle * Math.PI) / 180),
      y: 100 + 80 * Math.sin((endAngle * Math.PI) / 180),
    };
    
    const largeArc = sliceAngle > 180 ? 1 : 0;
    
    const path = `M 100 100 L ${start.x} ${start.y} A 80 80 0 ${largeArc} 1 ${end.x} ${end.y} Z`;
    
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
      <circle cx="100" cy="100" r="45" fill="white" />
      <text x="100" y="100" textAnchor="middle" dy="0.3em" className="text-xs font-bold" fill="#662E91">
        {((data[0]?.value || 0) / total * 100).toFixed(0)}%
      </text>
    </svg>
  );
}

// Simple SVG Bar Chart Component
function BarChart({ data }: { data: { label: string; value: number; color: string }[] }) {
  const maxValue = Math.max(...data.map(d => d.value));
  const barWidth = 40;
  const spacing = 20;
  
  return (
    <svg width="100%" height="250" viewBox="0 0 400 250" className="mt-4">
      {/* Y-axis */}
      <line x1="40" y1="20" x2="40" y2="200" stroke="#E5E7EB" strokeWidth="2" />
      {/* X-axis */}
      <line x1="40" y1="200" x2="400" y2="200" stroke="#E5E7EB" strokeWidth="2" />
      
      {/* Grid lines and labels */}
      {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
        const y = 200 - ratio * 180;
        const value = maxValue * ratio;
        return (
          <g key={i}>
            <line x1="35" y1={y} x2="400" y2={y} stroke="#F0EAF4" strokeWidth="1" />
            <text x="25" y={y + 4} textAnchor="end" className="text-xs" fill="#8B8B8B">
              R{(value / 1000).toFixed(0)}k
            </text>
          </g>
        );
      })}
      
      {/* Bars */}
      {data.map((item, i) => {
        const x = 60 + i * (barWidth + spacing);
        const height = (item.value / maxValue) * 180;
        const y = 200 - height;
        
        return (
          <g key={i}>
            <rect x={x} y={y} width={barWidth} height={height} fill={item.color} rx="4" />
            <text x={x + barWidth / 2} y="220" textAnchor="middle" className="text-xs" fill="#636363">
              {item.label.split(' ')[0]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function AISpendingPage({ transactions, onNavigate }: AISpendingPageProps) {
  // Calculate total debit spending
  const totalSpending = transactions
    .filter(t => t.isDebit)
    .reduce((sum, t) => sum + t.amount, 0);

  // Identify top spending category
  const spendingByType: { [key: string]: number } = {};
  transactions.filter(t => t.isDebit).forEach(t => {
    spendingByType[t.type] = (spendingByType[t.type] || 0) + t.amount;
  });

  const topCategory = Object.entries(spendingByType).sort((a, b) => b[1] - a[1])[0];
  const topCategoryName = topCategory?.[0] || 'Transfers';
  const topCategoryAmount = topCategory?.[1] || 0;

  // Calculate percentage
  const topCategoryPercentage = Math.round((topCategoryAmount / totalSpending) * 100);

  // Prepare chart data
  const chartData = Object.entries(spendingByType)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([category, amount], i) => ({
      label: category,
      value: amount,
      color: ['#662E91', '#B698C5', '#E5D9F2', '#D4AFDA', '#C5A0D1'][i] || '#662E91',
    }));

  const pieData = Object.entries(spendingByType)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([category, amount], i) => ({
      label: category,
      value: amount,
      color: ['#662E91', '#B698C5', '#E5D9F2', '#D4AFDA'][i] || '#662E91',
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
              Spending <span className="text-[#662E91] font-thin">Analysis</span>
            </h1>
            <p className="text-sm text-[#8B8B8B] font-light mt-1">Understanding your money outflow</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 md:p-8">
        {/* Main Insight */}
        <div className="bg-gradient-to-br from-[#662E91] to-[#8B4DB8] rounded-2xl p-8 mb-8 text-white">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
              <TrendingDown className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-thin mb-2">Your Spending Pattern</h2>
              <p className="text-base font-thin mb-4">
                You've spent <span className="font-bold">R{totalSpending.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> recently. Most of your spending is linked to <span className="font-bold">{topCategoryName}</span> ({topCategoryPercentage}% of total).
              </p>
              <p className="text-sm font-light text-white/90">
                This represents a significant portion of your recent activity.
              </p>
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Bar Chart */}
          <div className="bg-white rounded-2xl p-6 border border-border">
            <h3 className="text-base font-thin text-[#662E91] mb-4">Spending by Category</h3>
            <BarChart data={chartData} />
          </div>

          {/* Pie Chart */}
          <div className="bg-white rounded-2xl p-6 border border-border flex flex-col items-center">
            <h3 className="text-base font-thin text-[#662E91] mb-4">Category Distribution</h3>
            <PieChart data={pieData} />
            <div className="mt-6 w-full space-y-2">
              {pieData.map((item, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="font-light text-[#636363]">{item.label}</span>
                  </div>
                  <span className="font-thin text-[#662E91]">{((item.value / totalSpending) * 100).toFixed(0)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Total Spending Card */}
          <div className="bg-white rounded-2xl p-6 border border-border">
            <p className="text-sm font-light text-[#8B8B8B] mb-2">Total Spending</p>
            <p className="text-3xl font-thin text-[#662E91] mb-4">
              R{totalSpending.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <div className="w-full bg-[#F0EAF4] rounded-full h-2">
              <div className="bg-[#662E91] h-2 rounded-full" style={{ width: '75%' }}></div>
            </div>
            <p className="text-xs font-light text-[#8B8B8B] mt-2">Based on recent transactions</p>
          </div>

          {/* Top Category Card */}
          <div className="bg-white rounded-2xl p-6 border border-border">
            <p className="text-sm font-light text-[#8B8B8B] mb-2">Highest Category</p>
            <p className="text-3xl font-thin text-[#B698C5] mb-2">{topCategoryName}</p>
            <p className="text-lg font-thin text-[#636363] mb-4">
              R{topCategoryAmount.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <div className="w-full bg-[#F0EAF4] rounded-full h-2">
              <div className="bg-[#B698C5] h-2 rounded-full" style={{ width: '60%' }}></div>
            </div>
          </div>
        </div>

        {/* AI Insight */}
        <div className="bg-[#F0EAF4] rounded-2xl p-6 border border-[#B698C5] mb-8">
          <h3 className="text-base font-thin text-[#662E91] mb-3">💡 eNL Assistant Insight</h3>
          <p className="text-sm font-light text-[#636363]">
            Your spending pattern suggests consistent lifestyle behaviour rather than irregular spending. This stability indicates predictable financial commitments, which can help with budgeting and financial planning.
          </p>
        </div>

        {/* Spending Breakdown */}
        <div className="bg-white rounded-2xl p-6 border border-border mb-8">
          <h3 className="text-lg font-thin text-[#662E91] mb-6">Category Breakdown</h3>
          <div className="space-y-4">
            {Object.entries(spendingByType)
              .sort((a, b) => b[1] - a[1])
              .map(([category, amount]) => {
                const percentage = (amount / totalSpending) * 100;
                return (
                  <div key={category}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-light text-[#636363]">{category}</span>
                      <span className="text-sm font-thin text-[#662E91]">
                        R{amount.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="w-full bg-[#F0EAF4] rounded-full h-2">
                      <div 
                        className="bg-[#662E91] h-2 rounded-full" 
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
          </div>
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

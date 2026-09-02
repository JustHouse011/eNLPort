import { ChevronRight, Zap, TrendingDown, Repeat } from 'lucide-react';

interface AIInsightsPageProps {
  onNavigate: (item: string) => void;
}

export function AIInsightsPage({ onNavigate }: AIInsightsPageProps) {
  const insights = [
    {
      id: 'spending',
      icon: TrendingDown,
      title: 'Why am I spending more this month?',
      description: 'Analyze your spending patterns',
    },
    {
      id: 'afford',
      icon: Zap,
      title: 'Can I afford a R2,000 purchase?',
      description: 'Check purchase affordability',
    },
    {
      id: 'subscriptions',
      icon: Repeat,
      title: 'What subscriptions am I paying for?',
      description: 'Identify recurring payments',
    },
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-white dark:bg-[#071226] border-b border-border dark:border-[#243764] px-8 py-4 sticky top-0 z-10">
        <h1 className="text-2xl font-thin text-[#636363] dark:text-[#F8FAFC]">
          eNL Assistant <span className="text-[#662E91] dark:text-[#7c86ff] font-thin">Insights</span>
        </h1>
        <p className="text-sm text-[#8B8B8B] dark:text-[#E5E7EB] font-light mt-1">Get intelligent analysis of your finances</p>
      </div>

      {/* Main Content */}
      <div className="p-4 md:p-8">
        {/* Introduction */}
        <div className="bg-gradient-to-br from-[#662E91]/10 to-[#B698C5]/10 rounded-2xl p-8 mb-8 border border-[#B698C5]/30 dark:border-[#243764]">
          <h2 className="text-lg font-thin text-[#662E91] dark:text-[#7c86ff] mb-3">Welcome to eNL Assistant Insights</h2>
          <p className="text-sm font-light text-[#636363] dark:text-[#E5E7EB]">
            Powered by intelligent transaction analysis, our eNL Assistant provides personalized insights into your spending habits, affordability, and financial patterns. Explore the options below to get started.
          </p>
        </div>

        {/* Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {insights.map((insight) => {
            const Icon = insight.icon;
            return (
              <button
                key={insight.id}
                onClick={() => {
                  if (insight.id === 'spending') onNavigate('ai-spending');
                  if (insight.id === 'afford') onNavigate('ai-afford');
                  if (insight.id === 'subscriptions') onNavigate('ai-subscriptions');
                }}
                className="bg-white dark:bg-[#0f1a3a] rounded-2xl p-6 border border-border dark:border-[#243764] hover:border-[#662E91] hover:shadow-md transition-all text-left group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#F0EAF4] dark:bg-[#11204a] flex items-center justify-center group-hover:bg-[#E5D9F2] dark:group-hover:bg-[#22325c] transition-colors">
                    <Icon className="w-5 h-5 text-[#662E91] dark:text-[#7c86ff]" />
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#B698C5] dark:text-[#8f9be6] group-hover:text-[#662E91] transition-colors" />
                </div>
                <h3 className="text-base font-thin text-[#636363] dark:text-[#F8FAFC] mb-2 group-hover:text-[#662E91] transition-colors">
                  {insight.title}
                </h3>
                <p className="text-sm font-light text-[#8B8B8B] dark:text-[#E5E7EB]">{insight.description}</p>
              </button>
            );
          })}
        </div>

        {/* Info Note */}
        <div className="mt-8 bg-white dark:bg-[#0f1a3a] rounded-2xl p-6 border border-border dark:border-[#243764]">
          <p className="text-sm font-light text-[#636363] dark:text-[#E5E7EB]">
            💡 All insights are generated using your transaction history and available balance. This analysis is for informational purposes and does not constitute financial advice.
          </p>
        </div>
      </div>
    </div>
  );
}

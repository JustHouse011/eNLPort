import { Download, FileText, Calendar, Filter } from 'lucide-react';
import { useState } from 'react';

export function ViewStatementsPage() {
  const [selectedAccount, setSelectedAccount] = useState('all');
  const [selectedYear, setSelectedYear] = useState('2025');

  const statements = [
    { id: 1, account: 'Nala Account', accountNumber: '**** 2847', month: 'December', year: '2025', date: '2025-12-31', size: '245 KB' },
    { id: 2, account: 'iMbewu Account', accountNumber: '**** 5792', month: 'December', year: '2025', date: '2025-12-31', size: '189 KB' },
    { id: 3, account: 'Owner Account', accountNumber: '**** 7164', month: 'December', year: '2025', date: '2025-12-31', size: '210 KB' },
    { id: 4, account: 'Nala Account', accountNumber: '**** 2847', month: 'November', year: '2025', date: '2025-11-30', size: '312 KB' },
    { id: 5, account: 'iMbewu Account', accountNumber: '**** 5792', month: 'November', year: '2025', date: '2025-11-30', size: '276 KB' },
    { id: 6, account: 'Owner Account', accountNumber: '**** 7164', month: 'November', year: '2025', date: '2025-11-30', size: '225 KB' },
    { id: 7, account: 'Nala Account', accountNumber: '**** 2847', month: 'October', year: '2025', date: '2025-10-31', size: '298 KB' },
    { id: 8, account: 'iMbewu Account', accountNumber: '**** 5792', month: 'October', year: '2025', date: '2025-10-31', size: '221 KB' },
    { id: 9, account: 'Owner Account', accountNumber: '**** 7164', month: 'October', year: '2025', date: '2025-10-31', size: '235 KB' },
  ];

  const filteredStatements = statements.filter(statement => {
    const accountMatch = selectedAccount === 'all' || statement.accountNumber === selectedAccount;
    const yearMatch = statement.year === selectedYear;
    return accountMatch && yearMatch;
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-white dark:bg-[#071226] border-b border-border dark:border-[#243764] px-8 py-4 sticky top-0 z-10">
        <h1 className="text-2xl font-thin text-[#636363] dark:text-[#F8FAFC]">
          View <span className="text-[#662E91] font-thin">Statements</span>
        </h1>
        <p className="text-sm text-[#8B8B8B] dark:text-[#CBD5E1] font-light mt-1">Download your account statements</p>
      </div>

      {/* Main Content */}
      <div className="p-4 md:p-8">
        {/* Filters */}
        <div className="bg-white dark:bg-[#071226] rounded-xl p-6 border border-border dark:border-[#243764] mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-[#662E91]" />
            <h2 className="text-lg font-thin text-[#636363] dark:text-[#F8FAFC]">Filter Statements</h2>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-thin text-[#636363] dark:text-[#F8FAFC] mb-2">Account</label>
              <select
                value={selectedAccount}
                onChange={(e) => setSelectedAccount(e.target.value)}
                className="w-full px-4 py-3 border border-[#636363] dark:border-[#243764] rounded-lg bg-white dark:bg-[#0f1a3a] text-[#636363] dark:text-[#F8FAFC] outline-none focus:border-[#662E91] transition-colors"
              >
                <option value="all">All Accounts</option>
                <option value="**** 2847">Nala Account (**** 2847)</option>
                <option value="**** 5792">iMbewu Account (**** 5792)</option>
                <option value="**** 7164">Owner Account (**** 7164)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-thin text-[#636363] dark:text-[#F8FAFC] mb-2">Year</label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full px-4 py-3 border border-[#636363] dark:border-[#243764] rounded-lg bg-white dark:bg-[#0f1a3a] text-[#636363] dark:text-[#F8FAFC] outline-none focus:border-[#662E91] transition-colors"
              >
                <option value="2025">2025</option>
                <option value="2026">2026</option>
                <option value="2027">2027</option>
              </select>
            </div>
          </div>
        </div>

        {/* Statements List */}
        <div className="bg-white dark:bg-[#071226] rounded-xl border border-border dark:border-[#243764] overflow-hidden">
          <div className="px-6 py-4 border-b border-border dark:border-[#243764]">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#662E91]" />
              <h2 className="text-lg font-thin text-[#636363] dark:text-[#F8FAFC]">Available Statements</h2>
              <span className="ml-auto text-sm text-[#8B8B8B] dark:text-[#CBD5E1]">{filteredStatements.length} statements</span>
            </div>
          </div>

          <div className="divide-y divide-border dark:divide-[#243764]">
            {filteredStatements.map((statement) => (
              <div key={statement.id} className="px-6 py-4 hover:bg-[#F8F9FA] dark:hover:bg-[#11204a] transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#F0EAF4] dark:bg-[#11204a] rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-[#662E91]" />
                    </div>
                    <div>
                      <h3 className="font-thin text-[#636363] dark:text-[#F8FAFC]">{statement.account}</h3>
                      <p className="text-sm text-[#8B8B8B] dark:text-[#CBD5E1] font-light">{statement.accountNumber}</p>
                      <div className="flex items-center gap-4 mt-1">
                        <div className="flex items-center gap-1 text-xs text-[#8B8B8B] dark:text-[#CBD5E1]">
                          <Calendar className="w-3 h-3" />
                          <span>{statement.month} {statement.year}</span>
                        </div>
                        <span className="text-xs text-[#8B8B8B] dark:text-[#CBD5E1]">{statement.size}</span>
                      </div>
                    </div>
                  </div>

                  <button className="flex items-center gap-2 px-4 py-2 bg-[#662E91] text-white rounded-lg hover:bg-[#7d3aaa] transition-colors">
                    <Download className="w-4 h-4" />
                    <span className="text-sm font-thin">Download</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {filteredStatements.length === 0 && (
          <div className="bg-white dark:bg-[#071226] rounded-xl border border-border dark:border-[#243764] p-12 text-center">
            <FileText className="w-16 h-16 text-[#8B8B8B] dark:text-[#CBD5E1] mx-auto mb-4" />
            <h3 className="text-lg font-thin text-[#636363] dark:text-[#F8FAFC] mb-2">No Statements Found</h3>
            <p className="text-sm text-[#8B8B8B] dark:text-[#CBD5E1] font-light">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}

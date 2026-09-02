import { useState, useEffect } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';

interface SearchResult {
  id: string;
  type: 'transaction' | 'beneficiary' | 'account' | 'card' | 'bill';
  title: string;
  subtitle: string;
  icon: string;
  action: () => void;
}

interface UniversalSearchProps {
  transactions: Array<{ name: string; type: string; date: string; amount: number; isDebit: boolean }>;
  beneficiaries: Array<{ name: string; initials: string }>;
  onNavigate: (page: string) => void;
}

export function UniversalSearch({ transactions, beneficiaries, onNavigate }: UniversalSearchProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const accounts = [
    { name: 'Nala Account', number: '**** **** 2847', balance: 54000.00 },
    { name: 'iMbewu Account', number: '**** **** 5792', balance: 8000.00 },
    { name: 'Owner Account', number: '**** **** 7164', balance: 128000.00 },
  ];

  const cards = [
    { name: 'Nala Account Debit', number: '4052**********902', status: 'Active' },
    { name: 'iMbewu Account Debit', number: '4052**********903', status: 'Active' },
  ];

  const commonActions = [
    { title: 'Send Money', icon: '📤' },
    { title: 'Pay Bill', icon: '💳' },
    { title: 'Transfer', icon: '🔄' },
    { title: 'Buy', icon: '🛒' },
    { title: 'View Accounts', icon: '🏦' },
    { title: 'View Cards', icon: '💰' },
  ];

  useEffect(() => {
    if (!searchQuery.trim()) {
      setResults([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    // Simulate AJAX delay
    const timer = setTimeout(() => {
      const query = searchQuery.toLowerCase();
      const searchResults: SearchResult[] = [];

      // Search transactions
      transactions.forEach((transaction, index) => {
        if (
          transaction.name.toLowerCase().includes(query) ||
          transaction.type.toLowerCase().includes(query)
        ) {
          searchResults.push({
            id: `trans-${index}`,
            type: 'transaction',
            title: transaction.name,
            subtitle: `${transaction.type} • ${transaction.date} • R${transaction.amount.toFixed(2)}`,
            icon: transaction.isDebit ? '📤' : '📥',
            action: () => onNavigate('transactions'),
          });
        }
      });

      // Search beneficiaries
      beneficiaries.forEach((beneficiary) => {
        if (beneficiary.name.toLowerCase().includes(query)) {
          searchResults.push({
            id: `benef-${beneficiary.initials}`,
            type: 'beneficiary',
            title: beneficiary.name,
            subtitle: 'Beneficiary • Quick Transfer',
            icon: '👤',
            action: () => onNavigate('transfer'),
          });
        }
      });

      // Search accounts
      accounts.forEach((account) => {
        if (account.name.toLowerCase().includes(query)) {
          searchResults.push({
            id: `acc-${account.number}`,
            type: 'account',
            title: account.name,
            subtitle: `${account.number} • R${account.balance.toLocaleString()}`,
            icon: '🏦',
            action: () => onNavigate('accounts'),
          });
        }
      });

      // Search cards
      cards.forEach((card) => {
        if (card.name.toLowerCase().includes(query)) {
          searchResults.push({
            id: `card-${card.number}`,
            type: 'card',
            title: card.name,
            subtitle: `${card.number} • ${card.status}`,
            icon: '💳',
            action: () => onNavigate('cards'),
          });
        }
      });

      // Search common actions
      commonActions.forEach((action) => {
        if (action.title.toLowerCase().includes(query)) {
          searchResults.push({
            id: `action-${action.title}`,
            type: 'bill',
            title: action.title,
            subtitle: 'Quick Action',
            icon: action.icon,
            action: () => {
              if (action.title === 'Send Money') onNavigate('send');
              else if (action.title === 'Pay Bill') onNavigate('payments');
              else if (action.title === 'Transfer') onNavigate('transfer');
              else if (action.title === 'Buy') onNavigate('buy');
              else if (action.title === 'View Accounts') onNavigate('accounts');
              else if (action.title === 'View Cards') onNavigate('cards');
            },
          });
        }
      });

      setResults(searchResults.slice(0, 8)); // Limit to 8 results
      setIsLoading(false);
    }, 300); // 300ms debounce

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleResultClick = (result: SearchResult) => {
    result.action();
    setIsOpen(false);
    setSearchQuery('');
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        setSearchQuery('');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <>
      {/* Search Button in Header */}
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 hover:bg-[#F0EAF4] dark:hover:bg-[#11204a] rounded-lg transition-colors"
        title="Universal Search"
      >
        <Search className="w-5 h-5 text-[#636363] dark:text-[#E5E7EB]" />
      </button>

      {/* Search Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 flex items-start justify-center z-50 p-4 pt-20"
          onClick={() => {
            setIsOpen(false);
            setSearchQuery('');
          }}
        >
          <div
            className="bg-white dark:bg-[#071226] rounded-2xl shadow-2xl w-full max-w-2xl max-h-96 overflow-hidden flex flex-col"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Search Input */}
            <div className="bg-white dark:bg-[#071226] border-b border-[#F0EAF4] dark:border-[#243764] p-4 md:p-6 flex items-center gap-3">
              <Search className="w-5 h-5 text-[#662E91] dark:text-[#7c86ff]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search accounts, transactions, beneficiaries, cards..."
                autoFocus
                className="flex-1 text-lg font-normal text-[#636363] dark:text-[#F8FAFC] focus:outline-none placeholder:text-[#8B8B8B] dark:placeholder:text-[#94A3B8] bg-transparent"
              />
              <button
                onClick={() => {
                  setIsOpen(false);
                  setSearchQuery('');
                }}
                className="p-2 hover:bg-[#F0EAF4] dark:hover:bg-[#11204a] rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-[#8B8B8B] dark:text-[#CBD5E1]" />
              </button>
            </div>

            {/* Results */}
            <div className="flex-1 overflow-y-auto">
              {isLoading ? (
                <div className="p-8 text-center text-[#8B8B8B] dark:text-[#CBD5E1] font-light">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border border-[#F0EAF4] border-t-[#662E91]"></div>
                  <p className="mt-3">Searching...</p>
                </div>
              ) : results.length > 0 ? (
                <div className="divide-y divide-[#F0EAF4] dark:divide-[#243764]">
                  {results.map((result) => (
                    <button
                      key={result.id}
                      onClick={() => handleResultClick(result)}
                      className="w-full p-4 md:p-6 hover:bg-[#F0EAF4] dark:hover:bg-[#22325c] transition-colors flex items-center justify-between text-left group"
                    >
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        <span className="text-2xl">{result.icon}</span>
                        <div className="min-w-0">
                          <p className="text-sm md:text-base font-normal text-[#636363] dark:text-[#F8FAFC] truncate">
                            {result.title}
                          </p>
                          <p className="text-xs md:text-sm font-normal text-[#8B8B8B] dark:text-[#CBD5E1] truncate">
                            {result.subtitle}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-[#662E91] dark:text-[#7c86ff] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 ml-2" />
                    </button>
                  ))}
                </div>
              ) : searchQuery.trim() ? (
                <div className="p-8 text-center text-[#8B8B8B] dark:text-[#CBD5E1] font-light">
                  <p className="text-lg mb-2">No results found</p>
                  <p className="text-sm">Try searching for a transaction, account, or action</p>
                </div>
              ) : (
                <div className="p-8 text-center text-[#8B8B8B] dark:text-[#CBD5E1] font-light">
                  <p className="text-sm">Start typing to search across your accounts, transactions, and more</p>
                </div>
              )}
            </div>

            {/* Footer Tips */}
            {searchQuery.trim() && results.length === 0 ? null : (
              <div className="bg-[#F0EAF4] dark:bg-[#11204a] px-4 md:px-6 py-3 text-xs font-normal text-[#8B8B8B] dark:text-[#CBD5E1]">
                💡 Tip: Search by name, type, amount, or date
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

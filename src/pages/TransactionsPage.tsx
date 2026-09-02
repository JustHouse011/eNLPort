import { useState } from 'react';
import { Search, Download, Filter, Calendar, ChevronDown, X } from 'lucide-react';
import jsPDF from 'jspdf';

type TransactionType = 'all' | 'income' | 'expense' | 'transfer' | 'pending';

interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  type: 'debit' | 'credit';
  status?: 'completed' | 'pending';
  amount: number;
  balance: number;
  reference?: string;
}

export function TransactionsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<TransactionType>('all');
  const [selectedAccount, setSelectedAccount] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [showDateRange, setShowDateRange] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const transactions: Transaction[] = [
    {
      id: '1',
      date: '2025-12-16',
      description: 'Nthabeleng Likotsi',
      category: 'Incoming Transfer',
      type: 'credit',
      status: 'completed',
      amount: 2500.00,
      balance: 12168.57,
      reference: 'Ref: Salary'
    },
    {
      id: '2',
      date: '2025-12-15',
      description: 'Kamogelo Dlamini',
      category: 'PayShap',
      type: 'debit',
      status: 'pending',
      amount: 850.00,
      balance: 9668.57,
      reference: 'Ref: Groceries'
    },
    {
      id: '3',
      date: '2025-12-14',
      description: 'Fundile Ntuli',
      category: 'Beneficiary Payment',
      type: 'debit',
      amount: 1200.00,
      balance: 10518.57,
      reference: 'Ref: Rent'
    },
    {
      id: '4',
      date: '2025-12-13',
      description: 'Sipho Khumalo',
      category: 'Card Purchase',
      type: 'debit',
      amount: 320.50,
      balance: 11718.57,
      reference: 'Ref: Restaurant'
    },
    {
      id: '5',
      date: '2025-12-12',
      description: 'Thabo Mthembu',
      category: 'Incoming Transfer',
      type: 'credit',
      amount: 450.00,
      balance: 12039.07,
      reference: 'Ref: Payment'
    },
    {
      id: '6',
      date: '2025-12-11',
      description: 'Woolworths',
      category: 'Card Purchase',
      type: 'debit',
      status: 'pending',
      amount: 1245.80,
      balance: 11589.07,
      reference: 'Ref: Shopping'
    },
    {
      id: '7',
      date: '2025-12-10',
      description: 'Netflix Subscription',
      category: 'Debit Order',
      type: 'debit',
      amount: 199.00,
      balance: 12834.87,
      reference: 'Ref: Entertainment'
    },
    {
      id: '8',
      date: '2025-12-09',
      description: 'Electricity Prepaid',
      category: 'Bill Payment',
      type: 'debit',
      amount: 500.00,
      balance: 13033.87,
      reference: 'Ref: Utilities'
    },
    {
      id: '9',
      date: '2025-12-08',
      description: 'MTN Airtime',
      category: 'Airtime Purchase',
      type: 'debit',
      amount: 50.00,
      balance: 13533.87,
      reference: 'Ref: Airtime'
    },
    {
      id: '10',
      date: '2025-12-07',
      description: 'Pick n Pay',
      category: 'Card Purchase',
      type: 'debit',
      amount: 876.45,
      balance: 13583.87,
      reference: 'Ref: Groceries'
    },
    {
      id: '11',
      date: '2025-12-06',
      description: 'Bongani Ndlovu',
      category: 'Incoming Transfer',
      type: 'credit',
      amount: 3000.00,
      balance: 14460.32,
      reference: 'Ref: Loan Repayment'
    },
    {
      id: '12',
      date: '2025-12-05',
      description: 'Uber Eats',
      category: 'Card Purchase',
      type: 'debit',
      status: 'completed',
      amount: 285.00,
      balance: 11460.32,
      reference: 'Ref: Food Delivery'
    },
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-ZA', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const categories = Array.from(new Set(transactions.map(t => t.category)));

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text('eNL Mutual Bank', 105, 15, { align: 'center' });

    doc.setFontSize(16);
    doc.text('Transaction Statement', 105, 25, { align: 'center' });

    doc.setFontSize(10);
    doc.text(`Generated: ${new Date().toLocaleDateString('en-ZA')}`, 105, 35, { align: 'center' });

    if (startDate && endDate) {
      doc.text(`Period: ${formatDate(startDate)} - ${formatDate(endDate)}`, 105, 42, { align: 'center' });
    }

    doc.line(15, 48, 195, 48);

    let yPos = 58;
    doc.setFontSize(9);
    doc.text('Date', 15, yPos);
    doc.text('Description', 45, yPos);
    doc.text('Category', 95, yPos);
    doc.text('Amount', 145, yPos);
    doc.text('Balance', 170, yPos);

    yPos += 2;
    doc.line(15, yPos, 195, yPos);
    yPos += 8;

    filteredTransactions.forEach(transaction => {
      if (yPos > 270) {
        doc.addPage();
        yPos = 20;
      }

      doc.setFontSize(8);
      doc.text(formatDate(transaction.date), 15, yPos);
      doc.text(transaction.description.substring(0, 25), 45, yPos);
      doc.text(transaction.category.substring(0, 25), 95, yPos);

      const amount = `${transaction.type === 'credit' ? '+' : '-'}R${transaction.amount.toFixed(2)}`;
      doc.text(amount, 145, yPos);

      doc.text(`R${transaction.balance.toFixed(2)}`, 170, yPos);

      yPos += 7;
    });

    yPos += 5;
    doc.line(15, yPos, 195, yPos);

    const totalIncome = filteredTransactions
      .filter(t => t.type === 'credit')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = filteredTransactions
      .filter(t => t.type === 'debit')
      .reduce((sum, t) => sum + t.amount, 0);

    yPos += 8;
    doc.setFontSize(9);
    doc.text(`Total Income: R${totalIncome.toFixed(2)}`, 15, yPos);
    yPos += 7;
    doc.text(`Total Expenses: R${totalExpenses.toFixed(2)}`, 15, yPos);
    yPos += 7;
    doc.text(`Net: R${(totalIncome - totalExpenses).toFixed(2)}`, 15, yPos);

    doc.save('enl-mutual-bank-statement.pdf');
  };

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         transaction.category.toLowerCase().includes(searchQuery.toLowerCase());

    let matchesType = true;
    if (filterType === 'income') matchesType = transaction.type === 'credit';
    if (filterType === 'expense') matchesType = transaction.type === 'debit';
    if (filterType === 'pending') matchesType = transaction.status === 'pending';

    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(transaction.category);

    const transactionDate = new Date(transaction.date);
    const matchesDateRange = (!startDate || transactionDate >= new Date(startDate)) &&
                            (!endDate || transactionDate <= new Date(endDate));

    return matchesSearch && matchesType && matchesCategory && matchesDateRange;
  });

  // Group transactions by month
  const groupedTransactions = filteredTransactions.reduce((groups, transaction) => {
    const date = new Date(transaction.date);
    const monthYear = date.toLocaleDateString('en-ZA', { month: 'long', year: 'numeric' });

    if (!groups[monthYear]) {
      groups[monthYear] = [];
    }
    groups[monthYear].push(transaction);
    return groups;
  }, {} as Record<string, Transaction[]>);

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-thin text-[#662E91] mb-6">Transactions</h1>

        {/* Search and Filters Bar */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-4 mb-6">
          <div className="relative flex-1 min-w-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B8B8B]" />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-border rounded-xl text-sm font-light text-[#636363] placeholder:text-[#8B8B8B] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
            />
          </div>

          <div className="relative">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 bg-white border rounded-xl text-sm font-thin transition-colors ${
                showFilters ? 'border-[#662E91] text-[#662E91]' : 'border-border text-[#636363] hover:border-[#662E91]'
              }`}
            >
              <Filter className="w-4 h-4" />
              Filters
              {selectedCategories.length > 0 && (
                <span className="bg-[#662E91] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {selectedCategories.length}
                </span>
              )}
            </button>

            {showFilters && (
              <div className="absolute top-full mt-2 left-0 bg-white border border-border rounded-xl shadow-lg p-4 w-full max-w-sm z-50">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-thin text-[#662E91]">Filter by Category</h3>
                  <button onClick={() => setShowFilters(false)}>
                    <X className="w-4 h-4 text-[#8B8B8B]" />
                  </button>
                </div>

                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {categories.map(category => (
                    <label key={category} className="flex items-center gap-2 cursor-pointer hover:bg-[#F0EAF4] p-2 rounded">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(category)}
                        onChange={() => toggleCategory(category)}
                        className="w-4 h-4 text-[#662E91] border-border rounded focus:ring-[#662E91]"
                      />
                      <span className="text-sm font-light text-[#636363]">{category}</span>
                    </label>
                  ))}
                </div>

                {selectedCategories.length > 0 && (
                  <button
                    onClick={() => setSelectedCategories([])}
                    className="mt-4 w-full text-sm text-[#662E91] hover:underline"
                  >
                    Clear all filters
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => setShowDateRange(!showDateRange)}
              className={`flex items-center gap-2 px-4 py-2.5 bg-white border rounded-xl text-sm font-thin transition-colors ${
                showDateRange || (startDate && endDate) ? 'border-[#662E91] text-[#662E91]' : 'border-border text-[#636363] hover:border-[#662E91]'
              }`}
            >
              <Calendar className="w-4 h-4" />
              Date Range
            </button>

            {showDateRange && (
              <div className="absolute top-full mt-2 left-0 bg-white border border-border rounded-xl shadow-lg p-4 w-full max-w-sm z-50">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-thin text-[#662E91]">Select Date Range</h3>
                  <button onClick={() => setShowDateRange(false)}>
                    <X className="w-4 h-4 text-[#8B8B8B]" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-light text-[#636363] mb-2">Start Date</label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm font-light text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-light text-[#636363] mb-2">End Date</label>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm font-light text-[#636363] focus:outline-none focus:ring-2 focus:ring-[#B698C5]"
                    />
                  </div>

                  {(startDate || endDate) && (
                    <button
                      onClick={() => {
                        setStartDate('');
                        setEndDate('');
                      }}
                      className="w-full text-sm text-[#662E91] hover:underline"
                    >
                      Clear date range
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handleExportPDF}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#662E91] text-white rounded-xl text-sm font-thin hover:bg-[#7d3aaa] transition-colors"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-3">
          {(['all', 'income', 'expense', 'transfer', 'pending'] as TransactionType[]).map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-6 py-2.5 rounded-full text-sm font-thin transition-colors capitalize ${
                filterType === type
                  ? 'bg-[#662E91] text-white'
                  : 'bg-[#F0EAF4] text-[#662E91] hover:bg-[#E5D9F2]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Account Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 border border-border">
          <p className="text-sm font-light text-[#8B8B8B] mb-2">Total Income</p>
          <p className="text-2xl font-thin text-[#22c55e] mb-1">
            R {transactions
              .filter(t => t.type === 'credit')
              .reduce((sum, t) => sum + t.amount, 0)
              .toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p className="text-xs font-light text-[#8B8B8B]">This month</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-border">
          <p className="text-sm font-light text-[#8B8B8B] mb-2">Total Expenses</p>
          <p className="text-2xl font-thin text-[#ef4444] mb-1">
            R {transactions
              .filter(t => t.type === 'debit')
              .reduce((sum, t) => sum + t.amount, 0)
              .toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p className="text-xs font-light text-[#8B8B8B]">This month</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-border">
          <p className="text-sm font-light text-[#8B8B8B] mb-2">Current Balance</p>
          <p className="text-2xl font-thin text-[#662E91] mb-1">
            R {transactions[0]?.balance.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p className="text-xs font-light text-[#8B8B8B]">Nala Account</p>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
        {Object.entries(groupedTransactions).map(([monthYear, monthTransactions]) => (
          <div key={monthYear}>
            {/* Month Header */}
            <div className="bg-[#F8F9FA] px-6 py-3 border-b border-border">
              <h3 className="text-sm font-thin text-[#662E91]">{monthYear}</h3>
            </div>

            {/* Transactions */}
            <div className="divide-y divide-border">
              {monthTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="px-6 py-4 hover:bg-[#F8F9FA] transition-colors cursor-pointer"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center justify-between">
                    {/* Left Side - Description & Category */}
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        transaction.type === 'credit' ? 'bg-green-100' : 'bg-red-100'
                      }`}>
                        <span className={`text-lg font-thin ${
                          transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {transaction.description.charAt(0)}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-thin text-[#636363] mb-0.5">
                            {transaction.description}
                          </p>
                          {transaction.status === 'pending' && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-thin bg-yellow-100 text-yellow-800">
                              Pending
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-light text-[#8B8B8B]">
                          {transaction.category} • {transaction.reference}
                        </p>
                      </div>
                    </div>

                    {/* Middle - Date */}
                    <div className="px-0 lg:px-8 text-left lg:text-center">
                      <p className="text-sm font-light text-[#8B8B8B]">
                        {formatDate(transaction.date)}
                      </p>
                    </div>

                    {/* Right Side - Amount & Balance */}
                    <div className="text-left lg:text-right">
                      <p className={`text-base font-thin mb-0.5 ${
                        transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {transaction.type === 'credit' ? '+' : '-'}R
                        {transaction.amount.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </p>
                      <p className="text-xs font-light text-[#8B8B8B]">
                        Balance: R{transaction.balance.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredTransactions.length === 0 && (
        <div className="bg-white rounded-2xl p-8 sm:p-12 text-center shadow-sm border border-border">
          <p className="text-lg font-thin text-[#636363] mb-2">No transactions found</p>
          <p className="text-sm font-light text-[#8B8B8B]">
            Try adjusting your search or filters
          </p>
        </div>
      )}

      {/* Pagination */}
      {filteredTransactions.length > 0 && (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center justify-between mt-6">
          <p className="text-sm font-light text-[#8B8B8B]">
            Showing {filteredTransactions.length} of {transactions.length} transactions
          </p>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-border rounded-lg text-sm font-thin text-[#636363] hover:border-[#662E91] transition-colors">
              Previous
            </button>
            <button className="px-4 py-2 bg-[#662E91] text-white rounded-lg text-sm font-thin hover:bg-[#7d3aaa] transition-colors">
              1
            </button>
            <button className="px-4 py-2 bg-white border border-border rounded-lg text-sm font-thin text-[#636363] hover:border-[#662E91] transition-colors">
              2
            </button>
            <button className="px-4 py-2 bg-white border border-border rounded-lg text-sm font-thin text-[#636363] hover:border-[#662E91] transition-colors">
              3
            </button>
            <button className="px-4 py-2 bg-white border border-border rounded-lg text-sm font-thin text-[#636363] hover:border-[#662E91] transition-colors">
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

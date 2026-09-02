import { useState } from 'react';
import { ChevronDown, Plus, X, CheckCircle, TrendingUp } from 'lucide-react';
import { INVALID_AMOUNT_MESSAGE, MISSING_REQUIRED_FIELDS_ALERT } from '../utils/validationMessages';
import { showValidationAlert } from '../utils/alertHelper';

interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  dueDate: string;
  color: string;
  icon: string;
}

export function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>([
    {
      id: '1',
      name: 'Holidays',
      targetAmount: 10000,
      currentAmount: 6500,
      dueDate: '2025-12-20',
      color: '#662E91',
      icon: '🏖️'
    },
    {
      id: '2',
      name: 'Renovation',
      targetAmount: 50000,
      currentAmount: 17500,
      dueDate: '2025-12-20',
      color: '#B698C5',
      icon: '🏠'
    },
    {
      id: '3',
      name: 'Xbox',
      targetAmount: 10000,
      currentAmount: 8500,
      dueDate: '2025-12-20',
      color: '#22c55e',
      icon: '🎮'
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [depositAmount, setDepositAmount] = useState('');
  const [depositAccount, setDepositAccount] = useState('becha');
  const [depositAccountOpen, setDepositAccountOpen] = useState(false);
  const [showDepositSuccess, setShowDepositSuccess] = useState(false);

  const [newGoal, setNewGoal] = useState({
    name: '',
    targetAmount: '',
    dueDate: '',
  });

  const [goalIcon, setGoalIcon] = useState('🎯');
  const [goalColor, setGoalColor] = useState('#662E91');

  const icons = ['🏖️', '🏠', '🎮', '🚗', '📚', '💍', '✈️', '🎓', '💻', '🏋️'];
  const colors = [
    { label: 'Purple', value: '#662E91' },
    { label: 'Light Purple', value: '#B698C5' },
    { label: 'Green', value: '#22c55e' },
    { label: 'Blue', value: '#3b82f6' },
    { label: 'Orange', value: '#f97316' },
    { label: 'Pink', value: '#ec4899' },
  ];

  const accounts = [
    { id: 'becha', name: 'Nala Account', balance: '2,168.57' },
    { id: 'nala', name: 'iMbewu Account', balance: '1,850.00' },
    { id: 'owner', name: 'Owner Account', balance: '128,000.00' }
  ];

  const handleCreateGoal = () => {
    if (!newGoal.name || !newGoal.targetAmount || !newGoal.dueDate) {
      showValidationAlert(MISSING_REQUIRED_FIELDS_ALERT);
      return;
    }

    const goal: Goal = {
      id: Date.now().toString(),
      name: newGoal.name,
      targetAmount: parseFloat(newGoal.targetAmount),
      currentAmount: 0,
      dueDate: newGoal.dueDate,
      color: goalColor,
      icon: goalIcon,
    };

    setGoals([...goals, goal]);
    setNewGoal({ name: '', targetAmount: '', dueDate: '' });
    setGoalIcon('🎯');
    setGoalColor('#662E91');
    setShowModal(false);
  };

  const handleDeposit = () => {
    if (!depositAmount || !selectedGoal) {
      showValidationAlert(INVALID_AMOUNT_MESSAGE);
      return;
    }

    const amount = parseFloat(depositAmount);
    const updatedGoals = goals.map(g => {
      if (g.id === selectedGoal.id) {
        return {
          ...g,
          currentAmount: Math.min(g.currentAmount + amount, g.targetAmount)
        };
      }
      return g;
    });

    setGoals(updatedGoals);
    setShowDepositSuccess(true);
    setTimeout(() => {
      setShowDepositSuccess(false);
      setShowDepositModal(false);
      setDepositAmount('');
      setSelectedGoal(null);
    }, 2000);
  };

  const getProgressPercentage = (goal: Goal) => {
    return Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
  };

  const getSelectedAccount = () => {
    return accounts.find(acc => acc.id === depositAccount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB] px-4 md:px-8 py-6 sticky top-0 z-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-thin text-[#662E91]">My Goals</h1>
            <p className="text-sm md:text-base text-[#8B8B8B] mt-1">Track and manage your savings goals</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-[#662E91] text-white px-4 md:px-6 py-2.5 md:py-3 rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin text-sm md:text-base w-fit"
          >
            <Plus size={20} />
            New Goal
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 md:px-8 py-6 md:py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {goals.map((goal) => (
            <div key={goal.id} className="bg-white rounded-xl p-6 border border-[#E5E7EB] hover:shadow-md transition-shadow">
              {/* Goal Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{goal.icon}</div>
                  <div>
                    <h3 className="text-lg font-thin text-[#636363]">{goal.name}</h3>
                    <p className="text-xs text-[#8B8B8B]">Due {formatDate(goal.dueDate)}</p>
                  </div>
                </div>
              </div>

              {/* Amount Info */}
              <div className="mb-4 pb-4 border-b border-[#E5E7EB]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[#8B8B8B]">Progress</span>
                  <span className="text-sm font-thin text-[#662E91]">
                    {getProgressPercentage(goal).toFixed(0)}%
                  </span>
                </div>
                <div className="w-full bg-[#F0EAF4] rounded-full h-2.5 overflow-hidden">
                  <div
                    className="h-2.5 rounded-full transition-all duration-300"
                    style={{
                      width: `${getProgressPercentage(goal)}%`,
                      backgroundColor: goal.color
                    }}
                  />
                </div>
              </div>

              {/* Amount Details */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs text-[#8B8B8B] mb-1">Saved</p>
                  <p className="text-lg font-thin text-[#636363]">
                    R{goal.currentAmount.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#8B8B8B] mb-1">Target</p>
                  <p className="text-lg font-thin text-[#8B8B8B]">
                    R{goal.targetAmount.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
              </div>

              {/* Remaining Amount */}
              <div className="bg-[#F0EAF4] rounded-lg p-3 mb-4">
                <p className="text-xs text-[#8B8B8B] mb-1">Amount Needed</p>
                <p className="text-lg font-thin text-[#662E91]">
                  R{(goal.targetAmount - goal.currentAmount).toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                {goal.currentAmount < goal.targetAmount ? (
                  <button
                    onClick={() => {
                      setSelectedGoal(goal);
                      setShowDepositModal(true);
                    }}
                    className="flex-1 bg-[#662E91] text-white py-2.5 rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin text-sm"
                  >
                    Add Money
                  </button>
                ) : (
                  <button className="flex-1 bg-[#22c55e] text-white py-2.5 rounded-lg font-thin text-sm flex items-center justify-center gap-2">
                    <CheckCircle size={18} />
                    Completed
                  </button>
                )}
              </div>
            </div>
          ))}

          {/* Add New Goal Card */}
          <div
            onClick={() => setShowModal(true)}
            className="bg-white rounded-xl p-6 border-2 border-dashed border-[#D1D5DB] hover:border-[#662E91] transition-colors cursor-pointer flex items-center justify-center min-h-64"
          >
            <div className="text-center">
              <div className="text-4xl mb-3">+</div>
              <p className="text-[#636363] font-thin mb-1">Create a Goal</p>
              <p className="text-xs text-[#8B8B8B]">Start saving towards your dreams</p>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {goals.length === 0 && (
          <div className="bg-white rounded-xl p-12 border border-[#E5E7EB] text-center">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-xl font-thin text-[#636363] mb-2">No Goals Yet</h3>
            <p className="text-[#8B8B8B] mb-6">Create your first goal and start saving!</p>
            <button
              onClick={() => setShowModal(true)}
              className="bg-[#662E91] text-white px-6 py-3 rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin"
            >
              Create Your First Goal
            </button>
          </div>
        )}

        {/* Summary Stats */}
        {goals.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white rounded-xl p-6 border border-[#E5E7EB]">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-[#8B8B8B]">Total Saved</p>
                <TrendingUp size={18} className="text-[#22c55e]" />
              </div>
              <p className="text-2xl font-thin text-[#636363]">
                R{goals.reduce((sum, g) => sum + g.currentAmount, 0).toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border border-[#E5E7EB]">
              <p className="text-sm text-[#8B8B8B] mb-2">Total Target</p>
              <p className="text-2xl font-thin text-[#636363]">
                R{goals.reduce((sum, g) => sum + g.targetAmount, 0).toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border border-[#E5E7EB]">
              <p className="text-sm text-[#8B8B8B] mb-2">Goals Completed</p>
              <p className="text-2xl font-thin text-[#22c55e]">
                {goals.filter(g => g.currentAmount >= g.targetAmount).length} / {goals.length}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Create Goal Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 md:p-8 max-w-md w-full max-h-screen overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-thin text-[#662E91]">Create New Goal</h2>
              <button onClick={() => setShowModal(false)} className="text-[#8B8B8B] hover:text-[#636363]">
                <X size={24} />
              </button>
            </div>

            {/* Icon Selection */}
            <div className="mb-6">
              <label className="block text-sm font-thin text-[#636363] mb-3">Choose Icon</label>
              <div className="grid grid-cols-5 gap-2">
                {icons.map((icon) => (
                  <button
                    key={icon}
                    onClick={() => setGoalIcon(icon)}
                    className={`p-3 rounded-lg border-2 transition-colors ${
                      goalIcon === icon
                        ? 'border-[#662E91] bg-[#F0EAF4]'
                        : 'border-[#E5E7EB] hover:border-[#D1D5DB]'
                    }`}
                  >
                    <span className="text-2xl">{icon}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Goal Name */}
            <div className="mb-6">
              <label className="block text-sm font-thin text-[#636363] mb-2">Goal Name</label>
              <input
                type="text"
                value={newGoal.name}
                onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                placeholder="e.g., Vacation"
                className="w-full px-4 py-3 border border-[#D1D5DB] rounded-lg focus:border-[#662E91] focus:ring-1 focus:ring-[#662E91] outline-none text-sm"
              />
            </div>

            {/* Target Amount */}
            <div className="mb-6">
              <label className="block text-sm font-thin text-[#636363] mb-2">Target Amount (R)</label>
              <input
                type="number"
                value={newGoal.targetAmount}
                onChange={(e) => setNewGoal({ ...newGoal, targetAmount: e.target.value })}
                placeholder="e.g., 50000"
                className="w-full px-4 py-3 border border-[#D1D5DB] rounded-lg focus:border-[#662E91] focus:ring-1 focus:ring-[#662E91] outline-none text-sm"
              />
            </div>

            {/* Due Date */}
            <div className="mb-6">
              <label className="block text-sm font-thin text-[#636363] mb-2">Target Date</label>
              <input
                type="date"
                value={newGoal.dueDate}
                onChange={(e) => setNewGoal({ ...newGoal, dueDate: e.target.value })}
                className="w-full px-4 py-3 border border-[#D1D5DB] rounded-lg focus:border-[#662E91] focus:ring-1 focus:ring-[#662E91] outline-none text-sm"
              />
            </div>

            {/* Color Selection */}
            <div className="mb-6">
              <label className="block text-sm font-thin text-[#636363] mb-3">Goal Color</label>
              <div className="grid grid-cols-3 gap-3">
                {colors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setGoalColor(color.value)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      goalColor === color.value
                        ? 'border-[#636363]'
                        : 'border-[#E5E7EB]'
                    }`}
                  >
                    <div
                      className="w-full h-8 rounded"
                      style={{ backgroundColor: color.value }}
                    />
                    <p className="text-xs text-[#636363] mt-2 text-center">{color.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-6 py-3 border border-[#D1D5DB] rounded-lg text-[#636363] hover:bg-[#F8F9FA] transition-colors font-thin"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateGoal}
                className="flex-1 px-6 py-3 bg-[#662E91] text-white rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin"
              >
                Create Goal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Deposit Modal */}
      {showDepositModal && selectedGoal && !showDepositSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 md:p-8 max-w-md w-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-thin text-[#662E91]">Add Money</h2>
              <button onClick={() => setShowDepositModal(false)} className="text-[#8B8B8B] hover:text-[#636363]">
                <X size={24} />
              </button>
            </div>

            {/* Goal Info */}
            <div className="bg-[#F0EAF4] rounded-lg p-4 mb-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{selectedGoal.icon}</span>
                <div>
                  <p className="font-thin text-[#636363]">{selectedGoal.name}</p>
                  <p className="text-xs text-[#8B8B8B]">Current: R{selectedGoal.currentAmount.toLocaleString('en-ZA', { minimumFractionDigits: 2 })}</p>
                </div>
              </div>
            </div>

            {/* Account Selection */}
            <div className="mb-6">
              <label className="block text-sm font-thin text-[#636363] mb-2">Transfer From</label>
              <div className="relative">
                <button
                  onClick={() => setDepositAccountOpen(!depositAccountOpen)}
                  className="w-full px-4 py-3 border border-[#D1D5DB] rounded-lg text-left flex items-center justify-between bg-white hover:border-[#662E91] transition-colors"
                >
                  <div>
                    <p className="text-sm font-thin text-[#636363]">{getSelectedAccount()?.name}</p>
                    <p className="text-xs text-[#8B8B8B]">Available: R{getSelectedAccount()?.balance}</p>
                  </div>
                  <ChevronDown size={20} className={`text-[#8B8B8B] transition-transform ${depositAccountOpen ? 'rotate-180' : ''}`} />
                </button>

                {depositAccountOpen && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-[#D1D5DB] rounded-lg shadow-lg z-50">
                    {accounts.map((account) => (
                      <button
                        key={account.id}
                        onClick={() => {
                          setDepositAccount(account.id);
                          setDepositAccountOpen(false);
                        }}
                        className="w-full px-4 py-3 text-left hover:bg-[#F0EAF4] border-b border-[#E5E7EB] last:border-b-0 transition-colors"
                      >
                        <p className="text-sm font-thin text-[#636363]">{account.name}</p>
                        <p className="text-xs text-[#8B8B8B]">Balance: R{account.balance}</p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Amount Input */}
            <div className="mb-6">
              <label className="block text-sm font-thin text-[#636363] mb-2">Amount (R)</label>
              <input
                type="number"
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
                placeholder="Enter amount"
                className="w-full px-4 py-3 border border-[#D1D5DB] rounded-lg focus:border-[#662E91] focus:ring-1 focus:ring-[#662E91] outline-none text-sm"
              />
              <p className="text-xs text-[#8B8B8B] mt-2">
                Remaining needed: R{(selectedGoal.targetAmount - selectedGoal.currentAmount).toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowDepositModal(false)}
                className="flex-1 px-6 py-3 border border-[#D1D5DB] rounded-lg text-[#636363] hover:bg-[#F8F9FA] transition-colors font-thin"
              >
                Cancel
              </button>
              <button
                onClick={handleDeposit}
                className="flex-1 px-6 py-3 bg-[#662E91] text-white rounded-lg hover:bg-[#7d3aaa] transition-colors font-thin"
              >
                Add Money
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showDepositSuccess && selectedGoal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full text-center">
            <div className="w-16 h-16 bg-[#22c55e]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-[#22c55e]" />
            </div>
            <h2 className="text-2xl font-thin text-[#636363] mb-2">Success!</h2>
            <p className="text-sm text-[#8B8B8B] mb-2">
              R{depositAmount} added to <span className="font-thin text-[#636363]">{selectedGoal.name}</span>
            </p>
            <p className="text-xs text-[#8B8B8B] mb-4">
              Progress: {getProgressPercentage(selectedGoal).toFixed(0)}%
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

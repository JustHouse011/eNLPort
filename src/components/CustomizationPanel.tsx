import React, { useState } from 'react';
import { X, Settings, Moon, Sun, RotateCcw, Maximize2 } from 'lucide-react';
import { useCustomization } from '../app/context/CustomizationContext';
import { DashboardWidgetSettings } from '../app/hooks/useDashboardWidgets';

interface CustomizationPanelProps {
  isOpen: boolean;
  onClose: () => void;
  widgets: DashboardWidgetSettings;
  toggleWidget: (widgetKey: keyof DashboardWidgetSettings) => void;
  resetWidgets: () => void;
}

export function CustomizationPanel({ isOpen, onClose, widgets, toggleWidget, resetWidgets }: CustomizationPanelProps) {
  const { settings, updateSettings, resetSettings, toggleDarkMode } = useCustomization();
  const [activeTab, setActiveTab] = useState<'theme' | 'layout' | 'accessibility' | 'widgets' | 'preferences'>('theme');

  if (!isOpen) return null;

  const colorOptions = [
    { id: 'purple', label: 'Purple', color: '#662E91' },
    { id: 'blue', label: 'Blue', color: '#3B82F6' },
    { id: 'green', label: 'Green', color: '#10B981' },
    { id: 'indigo', label: 'Indigo', color: '#6366F1' },
    { id: 'emerald', label: 'Emerald', color: '#059669' },
  ];

  const accentOptions = [
    { id: 'orange', label: 'Orange', color: '#F97316' },
    { id: 'pink', label: 'Pink', color: '#EC4899' },
    { id: 'cyan', label: 'Cyan', color: '#06B6D4' },
    { id: 'yellow', label: 'Yellow', color: '#FBBF24' },
    { id: 'red', label: 'Red', color: '#EF4444' },
  ];

  const fontSizeLabels = {
    small: 'Small',
    medium: 'Medium',
    large: 'Large',
    xlarge: 'Extra Large',
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 transition-opacity z-40 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={`fixed top-0 right-0 h-screen w-full sm:w-96 bg-white shadow-xl transition-transform z-50 overflow-y-auto ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } ${settings.darkMode ? 'dark bg-slate-900 text-white' : ''}`}
      >
        {/* Header */}
        <div className={`sticky top-0 flex items-center justify-between p-6 border-b ${settings.darkMode ? 'border-slate-700' : 'border-gray-200'}`}>
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            <h2 className="text-lg font-semibold">Customize Display</h2>
          </div>
          <button
            onClick={onClose}
            className={`p-1 rounded-lg transition-colors ${
              settings.darkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-100'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className={`flex border-b ${settings.darkMode ? 'border-slate-700' : 'border-gray-200'}`}>
          {(['theme', 'layout', 'widgets', 'accessibility', 'preferences'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 px-2 text-sm font-medium capitalize transition-colors ${
                activeTab === tab
                  ? `border-b-2 border-[#662E91] text-[#662E91]`
                  : settings.darkMode
                    ? 'text-slate-400 hover:text-slate-300'
                    : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Theme Tab */}
          {activeTab === 'theme' && (
            <div className="space-y-6">
              {/* Dark Mode Toggle */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {settings.darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                  <div>
                    <p className="font-medium">Dark Mode</p>
                    <p className={`text-sm ${settings.darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                      {settings.darkMode ? 'Enabled' : 'Disabled'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={toggleDarkMode}
                  className={`relative w-12 h-7 rounded-full transition-colors ${
                    settings.darkMode ? 'bg-[#662E91]' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${
                      settings.darkMode ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* High Contrast Toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">High Contrast</p>
                  <p className={`text-sm ${settings.darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                    Improve visibility
                  </p>
                </div>
                <button
                  onClick={() => updateSettings({ highContrast: !settings.highContrast })}
                  className={`relative w-12 h-7 rounded-full transition-colors ${
                    settings.highContrast ? 'bg-[#662E91]' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${
                      settings.highContrast ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Primary Color */}
              <div>
                <label className="block font-medium mb-3">Primary Color</label>
                <div className="flex gap-3">
                  {(colorOptions as any[]).map((option) => (
                    <button
                      key={option.id}
                      onClick={() => updateSettings({ primaryColor: option.id })}
                      className={`w-10 h-10 rounded-lg transition-transform ${
                        settings.primaryColor === option.id ? 'ring-2 ring-offset-2 ring-[#662E91] scale-110' : ''
                      }`}
                      style={{ backgroundColor: option.color }}
                      title={option.label}
                    />
                  ))}
                </div>
              </div>

              {/* Accent Color */}
              <div>
                <label className="block font-medium mb-3">Accent Color</label>
                <div className="flex gap-3">
                  {(accentOptions as any[]).map((option) => (
                    <button
                      key={option.id}
                      onClick={() => updateSettings({ accentColor: option.id })}
                      className={`w-10 h-10 rounded-lg transition-transform ${
                        settings.accentColor === option.id ? 'ring-2 ring-offset-2 ring-[#662E91] scale-110' : ''
                      }`}
                      style={{ backgroundColor: option.color }}
                      title={option.label}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Layout Tab */}
          {activeTab === 'layout' && (
            <div className="space-y-6">
              {/* Dashboard Layout */}
              <div>
                <label className="block font-medium mb-3">Dashboard Layout</label>
                <div className="flex gap-3">
                  {[
                    { id: 'grid', label: 'Grid' },
                    { id: 'compact', label: 'Compact' },
                    { id: 'comfortable', label: 'Comfortable' },
                  ].map((layout) => (
                    <button
                      key={layout.id}
                      onClick={() => updateSettings({ dashboardLayout: layout.id as any })}
                      className={`flex-1 py-2 px-3 rounded-lg font-medium transition-colors ${
                        settings.dashboardLayout === layout.id
                          ? 'bg-[#662E91] text-white'
                          : settings.darkMode
                            ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {layout.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sidebar Position */}
              <div>
                <label className="block font-medium mb-3">Sidebar Position</label>
                <div className="flex gap-3">
                  {['left', 'right'].map((pos) => (
                    <button
                      key={pos}
                      onClick={() => updateSettings({ sidebarPosition: pos as any })}
                      className={`flex-1 py-2 px-3 rounded-lg capitalize font-medium transition-colors ${
                        settings.sidebarPosition === pos
                          ? 'bg-[#662E91] text-white'
                          : settings.darkMode
                            ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {pos}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Actions Visibility */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Show Quick Actions</p>
                  <p className={`text-sm ${settings.darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                    Display action buttons
                  </p>
                </div>
                <button
                  onClick={() => updateSettings({ showQuickActions: !settings.showQuickActions })}
                  className={`relative w-12 h-7 rounded-full transition-colors ${
                    settings.showQuickActions ? 'bg-[#662E91]' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${
                      settings.showQuickActions ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Notification Badge */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Show Notification Badges</p>
                  <p className={`text-sm ${settings.darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                    Unread count indicators
                  </p>
                </div>
                <button
                  onClick={() => updateSettings({ showNotificationBadge: !settings.showNotificationBadge })}
                  className={`relative w-12 h-7 rounded-full transition-colors ${
                    settings.showNotificationBadge ? 'bg-[#662E91]' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${
                      settings.showNotificationBadge ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Compact Mode */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Compact Mode</p>
                  <p className={`text-sm ${settings.darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                    Reduce spacing
                  </p>
                </div>
                <button
                  onClick={() => updateSettings({ compactMode: !settings.compactMode })}
                  className={`relative w-12 h-7 rounded-full transition-colors ${
                    settings.compactMode ? 'bg-[#662E91]' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${
                      settings.compactMode ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          )}

          {/* Widgets Tab */}
          {activeTab === 'widgets' && (
            <div className="space-y-4">
              <p className={`text-sm ${settings.darkMode ? 'text-slate-400' : 'text-gray-600'}`}>
                Toggle dashboard widgets on or off
              </p>
              <div className="space-y-3">
                {[
                  { key: 'statsVisible', label: 'Statistics Cards', description: 'Total balance, money in, savings, expenses' },
                  { key: 'accountsVisible', label: 'My Accounts', description: 'Display your bank accounts' },
                  { key: 'transactionsVisible', label: 'Transaction History', description: 'Recent transactions' },
                  { key: 'aiInsightsVisible', label: 'AI Insights', description: 'eNL Assistant insights' },
                  { key: 'quickActionsVisible', label: 'Quick Actions', description: 'Send money, pay bills, etc.' },
                  { key: 'goalsVisible', label: 'Goals', description: 'Savings goals progress' },
                  { key: 'quickTransferVisible', label: 'Quick Transfer', description: 'Transfer to beneficiaries' },
                ].map((widget) => (
                  <div
                    key={widget.key}
                    className="flex items-center justify-between p-3 rounded-lg border"
                    style={{
                      borderColor: settings.darkMode ? '#475569' : '#e5e7eb',
                      backgroundColor: settings.darkMode ? '#1e293b' : '#f9fafb',
                    }}
                  >
                    <div className="flex-1">
                      <p className="font-medium text-sm">{widget.label}</p>
                      <p className={`text-xs ${settings.darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                        {widget.description}
                      </p>
                    </div>
                    <button
                      onClick={() => toggleWidget(widget.key as any)}
                      className={`relative w-12 h-7 rounded-full transition-colors ml-3 flex-shrink-0 ${
                        widgets[widget.key as keyof typeof widgets] ? 'bg-[#662E91]' : 'bg-gray-300'
                      }`}
                    >
                      <div
                        className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${
                          widgets[widget.key as keyof typeof widgets] ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Accessibility Tab */}
          {activeTab === 'accessibility' && (
            <div className="space-y-6">
              {/* Font Size */}
              <div>
                <label className="block font-medium mb-3">Font Size</label>
                <div className="space-y-2">
                  {(Object.entries(fontSizeLabels) as any[]).map(([size, label]) => (
                    <button
                      key={size}
                      onClick={() => updateSettings({ fontSize: size })}
                      className={`w-full py-2 px-3 rounded-lg text-left font-medium transition-colors ${
                        settings.fontSize === size
                          ? 'bg-[#662E91] text-white'
                          : settings.darkMode
                            ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                      style={{
                        fontSize:
                          size === 'small'
                            ? '12px'
                            : size === 'medium'
                              ? '14px'
                              : size === 'large'
                                ? '16px'
                                : '18px',
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Preferences Tab */}
          {activeTab === 'preferences' && (
            <div className="space-y-6">
              {/* Notifications */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Enable Notifications</p>
                  <p className={`text-sm ${settings.darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                    Receive alerts
                  </p>
                </div>
                <button
                  onClick={() => updateSettings({ notificationsEnabled: !settings.notificationsEnabled })}
                  className={`relative w-12 h-7 rounded-full transition-colors ${
                    settings.notificationsEnabled ? 'bg-[#662E91]' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${
                      settings.notificationsEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Animations */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Enable Animations</p>
                  <p className={`text-sm ${settings.darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                    Smooth transitions
                  </p>
                </div>
                <button
                  onClick={() => updateSettings({ animationsEnabled: !settings.animationsEnabled })}
                  className={`relative w-12 h-7 rounded-full transition-colors ${
                    settings.animationsEnabled ? 'bg-[#662E91]' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${
                      settings.animationsEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className={`sticky bottom-0 flex gap-3 p-6 border-t ${settings.darkMode ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-gray-50'}`}>
          <button
            onClick={() => {
              resetSettings();
              resetWidgets();
            }}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-medium transition-colors ${
              settings.darkMode
                ? 'bg-slate-700 text-white hover:bg-slate-600'
                : 'bg-gray-300 text-gray-900 hover:bg-gray-400'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-2 px-4 rounded-lg font-medium bg-[#662E91] text-white hover:bg-[#7d3aaa] transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </>
  );
}

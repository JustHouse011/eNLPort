import { useState, useEffect } from 'react';

export interface DashboardWidgetSettings {
  statsVisible: boolean;
  accountsVisible: boolean;
  transactionsVisible: boolean;
  aiInsightsVisible: boolean;
  quickActionsVisible: boolean;
  goalsVisible: boolean;
  quickTransferVisible: boolean;
}

const defaultDashboardWidgets: DashboardWidgetSettings = {
  statsVisible: true,
  accountsVisible: true,
  transactionsVisible: true,
  aiInsightsVisible: true,
  quickActionsVisible: true,
  goalsVisible: true,
  quickTransferVisible: true,
};

export function useDashboardWidgets() {
  const [widgets, setWidgets] = useState<DashboardWidgetSettings>(defaultDashboardWidgets);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('dashboardWidgets');
      if (saved) {
        const parsed = JSON.parse(saved);
        setWidgets({ ...defaultDashboardWidgets, ...parsed });
      }
    } catch (error) {
      console.error('Failed to load dashboard widgets:', error);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('dashboardWidgets', JSON.stringify(widgets));
      } catch (error) {
        console.error('Failed to save dashboard widgets:', error);
      }
    }
  }, [widgets, isLoaded]);

  const toggleWidget = (widgetKey: keyof DashboardWidgetSettings) => {
    setWidgets((prev) => ({
      ...prev,
      [widgetKey]: !prev[widgetKey],
    }));
  };

  const resetWidgets = () => {
    setWidgets(defaultDashboardWidgets);
  };

  return { widgets, toggleWidget, resetWidgets };
}

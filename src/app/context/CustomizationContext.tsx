import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface CustomizationSettings {
  // Theme
  darkMode: boolean;
  primaryColor: 'purple' | 'blue' | 'green' | 'indigo' | 'emerald';
  accentColor: 'orange' | 'pink' | 'cyan' | 'yellow' | 'red';
  
  // Sidebar
  sidebarCollapsed: boolean;
  sidebarPosition: 'left' | 'right';
  
  // Dashboard
  dashboardLayout: 'grid' | 'compact' | 'comfortable';
  showQuickActions: boolean;
  showNotificationBadge: boolean;
  
  // Accessibility
  fontSize: 'small' | 'medium' | 'large' | 'xlarge';
  highContrast: boolean;
  
  // Preferences
  notificationsEnabled: boolean;
  animationsEnabled: boolean;
  compactMode: boolean;
}

const defaultSettings: CustomizationSettings = {
  darkMode: false,
  primaryColor: 'purple',
  accentColor: 'orange',
  sidebarCollapsed: true,
  sidebarPosition: 'left',
  dashboardLayout: 'grid',
  showQuickActions: true,
  showNotificationBadge: true,
  fontSize: 'medium',
  highContrast: false,
  notificationsEnabled: true,
  animationsEnabled: true,
  compactMode: false,
};

interface CustomizationContextType {
  settings: CustomizationSettings;
  updateSettings: (newSettings: Partial<CustomizationSettings>) => void;
  resetSettings: () => void;
  toggleDarkMode: () => void;
}

const CustomizationContext = createContext<CustomizationContextType | undefined>(undefined);

export function CustomizationProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<CustomizationSettings>(defaultSettings);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load settings from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('dashboardCustomization');
      if (saved) {
        const parsed = JSON.parse(saved);
        setSettings({ ...defaultSettings, ...parsed });
      }
    } catch (error) {
      console.error('Failed to load customization settings:', error);
    }
    setIsLoaded(true);
  }, []);

  // Save settings to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('dashboardCustomization', JSON.stringify(settings));
      } catch (error) {
        console.error('Failed to save customization settings:', error);
      }
    }
  }, [settings, isLoaded]);

  const updateSettings = (newSettings: Partial<CustomizationSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
  };

  const toggleDarkMode = () => {
    setSettings((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  return (
    <CustomizationContext.Provider
      value={{
        settings,
        updateSettings,
        resetSettings,
        toggleDarkMode,
      }}
    >
      {children}
    </CustomizationContext.Provider>
  );
}

export function useCustomization() {
  const context = useContext(CustomizationContext);
  if (context === undefined) {
    throw new Error('useCustomization must be used within CustomizationProvider');
  }
  return context;
}

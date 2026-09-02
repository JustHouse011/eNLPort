# Dashboard Customization Features

Users can now customize their screen experience when logged in. All preferences are saved locally and persist across sessions.

## Customization Panel

Access customization by clicking the **palette icon** (🎨) in the top navigation bar when logged in.

### Features Available

#### 1. **Theme Customization**
- **Dark Mode**: Toggle between light and dark theme
- **High Contrast**: Enable enhanced visibility with higher contrast colors
- **Primary Color**: Choose from 5 primary color schemes:
  - Purple (default)
  - Blue
  - Green
  - Indigo
  - Emerald
- **Accent Color**: Choose from 5 accent colors:
  - Orange (default)
  - Pink
  - Cyan
  - Yellow
  - Red

#### 2. **Layout Preferences**
- **Dashboard Layout**: Choose from 3 layout options:
  - Grid Layout (default)
  - Compact Layout (smaller spacing)
  - Comfortable Layout (larger spacing)
- **Sidebar Position**: Position the sidebar on Left or Right
- **Show Quick Actions**: Toggle visibility of the quick actions widget
- **Show Notification Badges**: Toggle notification count badges
- **Compact Mode**: Globally reduce spacing throughout the dashboard

#### 3. **Widget Management**
Users can toggle individual dashboard widgets on/off:
- Statistics Cards (Balance, Money In, Savings, Expenses)
- My Accounts
- Transaction History
- AI Insights
- Quick Actions
- Goals
- Quick Transfer

#### 4. **Accessibility Settings**
- **Font Size**: Adjust text size globally:
  - Small (12px)
  - Medium (14px)
  - Large (16px)
  - Extra Large (18px)

#### 5. **Preferences**
- **Enable Notifications**: Toggle notification alerts
- **Enable Animations**: Toggle smooth transitions and animations

## Data Storage

All customization settings are saved to the browser's **localStorage** under the key `dashboardCustomization`. This means:
- Settings persist when the user closes and reopens the browser
- Settings are device-specific (not synced across devices)
- Clearing browser cache will reset customization to defaults

Dashboard widget visibility is stored separately under `dashboardWidgets`.

## Reset Customization

Click the **Reset** button in the customization panel to restore all settings to their defaults.

## Technical Implementation

### Files Created

1. **`src/app/context/CustomizationContext.tsx`**
   - React Context for managing customization state
   - Handles localStorage persistence
   - Exports `CustomizationProvider` and `useCustomization` hook

2. **`src/app/components/CustomizationPanel.tsx`**
   - UI component for customization interface
   - 5-tab interface: Theme, Layout, Widgets, Accessibility, Preferences
   - Responsive design with dark mode support

3. **`src/app/hooks/useDashboardWidgets.ts`**
   - Custom hook for managing dashboard widget visibility
   - Separate localStorage handling for widget settings

4. **`src/app/utils/customizationStyles.ts`**
   - Utility function to apply customization to DOM
   - Handles CSS variable injection for theme colors
   - Manages dark mode class application

### Integration Points

1. **App.tsx**: Wrapped with `CustomizationProvider`, uses customization settings to apply styles
2. **Components**: Dashboard widgets are conditionally rendered based on widget visibility settings
3. **Sidebar**: Can be repositioned and styled according to user preferences

## Usage

```typescript
// In any component, use the customization hook:
import { useCustomization } from '@/context/CustomizationContext';
import { useDashboardWidgets } from '@/hooks/useDashboardWidgets';

function MyComponent() {
  const { settings, updateSettings } = useCustomization();
  const { widgets, toggleWidget } = useDashboardWidgets();

  // Access settings
  if (settings.darkMode) {
    // Apply dark mode styles
  }

  // Update settings
  updateSettings({ darkMode: true });

  // Toggle widgets
  toggleWidget('statsVisible');
}
```

## Future Enhancements

Possible improvements for future versions:
- Backend sync of customization across devices
- Preset themes
- Custom widget ordering/rearranging
- Export/Import settings
- Undo/Redo customization history

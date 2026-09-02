import { createRoot } from 'react-dom/client';
import { AuthProvider } from './app/context/AuthContext';
import { CustomizationProvider } from './app/context/CustomizationContext';
import { AppRouter } from './navigation/AppRouter';
import ScrollProgress from './components/ui/ScrollProgress';
import './styles/index.css';

createRoot(document.getElementById('root')!).render(
  <CustomizationProvider>
    <AuthProvider>
      <ScrollProgress />
      <AppRouter />
    </AuthProvider>
  </CustomizationProvider>
);

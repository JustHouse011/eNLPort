import { ReactNode } from 'react';
import { AnimatePresence } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../app/context/AuthContext';
import { DashboardLayout } from '../components/DashboardLayout';
import { DashboardPage } from '../pages/DashboardPage';
import { LandingPage } from '../pages/LandingPage';
import { LoginPage } from '../pages/LoginPage';
import { BankAccountsPage } from '../pages/BankAccountsPage';
import { CardsPage } from '../pages/CardsPage';
import { PaymentsPage } from '../pages/PaymentsPage';
import { BuyPage } from '../pages/BuyPage';
import { TransactionsPage } from '../pages/TransactionsPage';
import { TransferPage } from '../pages/TransferPage';
import { SendPage } from '../pages/SendPage';
import { EnlAssistantPage } from '../pages/EnlAssistantPage';
import { AIInsightsPage } from '../pages/AIInsightsPage';
import { AISpendingPage } from '../pages/AISpendingPage';
import { AIAffordPage } from '../pages/AIAffordPage';
import { AISubscriptionsPage } from '../pages/AISubscriptionsPage';
import { ViewStatementsPage } from '../pages/ViewStatementsPage';
import { AccountSettingsPage } from '../pages/AccountSettingsPage';
import { MyProfilePage } from '../pages/MyProfilePage';
import { GoalsPage } from '../pages/GoalsPage';
import { ScanToPayPage } from '../pages/ScanToPayPage';
import { PageTransition } from '../components/ui/PageTransition';

const routeItemMap: Record<string, string> = {
  home: '/home',
  accounts: '/accounts',
  cards: '/cards',
  payments: '/payments',
  buy: '/buy',
  transactions: '/transactions',
  transfer: '/transfer',
  send: '/send',
  assistant: '/assistant',
  'ai-insights': '/ai-insights',
  'ai-spending': '/ai-spending',
  'ai-afford': '/ai-afford',
  'ai-subscriptions': '/ai-subscriptions',
  statements: '/statements',
  settings: '/settings',
  'my-profile': '/profile',
  goals: '/goals',
};

function navigateToId(navigate: ReturnType<typeof useNavigate>, item: string) {
  navigate(routeItemMap[item] ?? '/home');
}

function PublicRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (isAuthenticated) {
    return <Navigate to="/home" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}

function RequireAuth({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}

function LandingView() {
  const navigate = useNavigate();
  return <LandingPage onLoginClick={() => navigate('/login')} />;
}

function LoginView() {
  const { login } = useAuth();
  const navigate = useNavigate();

  return (
    <LoginPage
      onLogin={() => {
        login();
        navigate('/home');
      }}
      onForgotPassword={() => {
        /* placeholder for future password recovery */
      }}
      onBackToLanding={() => navigate('/')}
    />
  );
}

function BankAccountsView() {
  const navigate = useNavigate();
  return <BankAccountsPage onNavigate={(item) => navigateToId(navigate, item)} />;
}

function AIInsightsView() {
  const navigate = useNavigate();
  return <AIInsightsPage onNavigate={(item) => navigateToId(navigate, item)} />;
}

function AISpendingView() {
  const navigate = useNavigate();
  return <AISpendingPage transactions={[]} onNavigate={(item) => navigateToId(navigate, item)} />;
}

function AIAffordView() {
  const navigate = useNavigate();
  return <AIAffordPage onNavigate={(item) => navigateToId(navigate, item)} />;
}

function AISubscriptionsView() {
  const navigate = useNavigate();
  return <AISubscriptionsPage transactions={[]} onNavigate={(item) => navigateToId(navigate, item)} />;
}

function EnlAssistantView() {
  const navigate = useNavigate();
  return <EnlAssistantPage onNavigate={(item) => navigateToId(navigate, item)} />;
}

function ScanToPayView() {
  const navigate = useNavigate();
  return <ScanToPayPage onNavigate={(item) => navigateToId(navigate, item)} />;
}

function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PublicRoute>
              <PageTransition>
                <LandingView />
              </PageTransition>
            </PublicRoute>
          }
        />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <PageTransition>
                <LoginView />
              </PageTransition>
            </PublicRoute>
          }
        />
        <Route
          element={
            <RequireAuth>
              <PageTransition>
                <DashboardLayout />
              </PageTransition>
            </RequireAuth>
          }
        >
          <Route path="/home" element={<DashboardPage />} />
          <Route path="/accounts" element={<BankAccountsView />} />
          <Route path="/cards" element={<CardsPage />} />
          <Route path="/payments" element={<PaymentsPage />} />
          <Route path="/buy" element={<BuyPage />} />
          <Route path="/transactions" element={<TransactionsPage />} />
          <Route path="/transfer" element={<TransferPage />} />
          <Route path="/send" element={<SendPage />} />
          <Route path="/assistant" element={<EnlAssistantView />} />
          <Route path="/ai-insights" element={<AIInsightsView />} />
          <Route path="/ai-spending" element={<AISpendingView />} />
          <Route path="/ai-afford" element={<AIAffordView />} />
          <Route path="/ai-subscriptions" element={<AISubscriptionsView />} />
          <Route path="/statements" element={<ViewStatementsPage />} />
          <Route path="/settings" element={<AccountSettingsPage />} />
          <Route path="/profile" element={<MyProfilePage />} />
          <Route path="/goals" element={<GoalsPage />} />
          <Route path="/scan-to-pay" element={<ScanToPayView />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

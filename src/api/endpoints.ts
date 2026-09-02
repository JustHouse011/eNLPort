import { api } from './apiClient';

export type LoginResponse = {
  token: string;
  user: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
};

export type UserProfile = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address?: string;
  dateOfBirth?: string;
  profileVisibility?: 'private' | 'public';
};

export type Account = {
  id: string;
  name: string;
  type: string;
  currency: string;
  balance: number;
  availableBalance?: number;
  accountNumber?: string;
  branchCode?: string;
};

export type Transaction = {
  id: string;
  accountId: string;
  date: string;
  description: string;
  category: string;
  amount: number;
  currency: string;
  isDebit: boolean;
  balanceAfter?: number;
  reference?: string;
};

export type TransferRequest = {
  fromAccountId: string;
  toAccountId: string;
  amount: number;
  currency: string;
  reference?: string;
  scheduledDate?: string;
};

export type TransferResponse = {
  transferId: string;
  status: string;
  otpRequired?: boolean;
};

export const AuthApi = {
  login: (username: string, password: string) =>
    api.post<LoginResponse>('/auth/login', { username, password }),
  logout: () => api.post<{ message: string }>('/auth/logout', {}),
  forgotPassword: (email: string) =>
    api.post<{ message: string }>('/auth/forgot-password', { email }),
  resetPassword: (token: string, newPassword: string) =>
    api.post<{ message: string }>('/auth/reset-password', { token, newPassword }),
};

export const UserApi = {
  getProfile: () => api.get<UserProfile>('/users/me'),
  updateProfile: (profile: Partial<UserProfile>) =>
    api.put<UserProfile>('/users/me', profile),
  changePassword: (currentPassword: string, newPassword: string) =>
    api.put<{ message: string }>('/users/me/password', { currentPassword, newPassword }),
};

export const AccountApi = {
  list: () => api.get<Account[]>('/accounts'),
  get: (accountId: string) => api.get<Account>(`/accounts/${accountId}`),
};

export const TransactionApi = {
  list: (params?: Record<string, string>) => {
    const query = params
      ? `?${new URLSearchParams(params).toString()}`
      : '';
    return api.get<Transaction[]>(`/transactions${query}`);
  },
  get: (transactionId: string) => api.get<Transaction>(`/transactions/${transactionId}`),
};

export const TransferApi = {
  create: (transfer: TransferRequest) => api.post<TransferResponse>('/transfers', transfer),
  confirm: (transferId: string, otp: string) =>
    api.post<{ status: string; message: string }>(`/transfers/${transferId}/confirm`, { otp }),
};

export const PaymentApi = {
  payBeneficiary: (payload: unknown) => api.post<{ message: string }>('/payments/beneficiaries', payload),
  payBill: (payload: unknown) => api.post<{ message: string }>('/payments/bills', payload),
};

export const StatementApi = {
  list: (params?: Record<string, string>) => {
    const query = params
      ? `?${new URLSearchParams(params).toString()}`
      : '';
    return api.get<unknown[]>(`/statements${query}`);
  },
  request: (payload: unknown) => api.post<{ message: string }>('/statements/request', payload),
};

export const CardApi = {
  list: () => api.get<unknown[]>('/cards'),
  order: (payload: unknown) => api.post<{ message: string }>('/cards/order', payload),
  block: (cardId: string) => api.post<{ message: string }>(`/cards/${cardId}/block`, {}),
  changePin: (cardId: string, newPin: string) =>
    api.post<{ message: string }>(`/cards/${cardId}/pin`, { newPin }),
};

export const PayShapApi = {
  register: (mobileNumber: string) => api.post<{ message: string }>('/pay-shap/register', { mobileNumber }),
  send: (payload: unknown) => api.post<{ message: string }>('/pay-shap/send', payload),
  requestPayment: (payload: unknown) => api.post<{ message: string }>('/pay-shap/request', payload),
};

export const ScanToPayApi = {
  pay: (payload: unknown) => api.post<{ message: string }>('/scan-to-pay', payload),
};

export const GoalApi = {
  list: () => api.get<unknown[]>('/goals'),
  create: (payload: unknown) => api.post<unknown>('/goals', payload),
  update: (goalId: string, payload: unknown) => api.put<unknown>(`/goals/${goalId}`, payload),
  remove: (goalId: string) => api.delete<unknown>(`/goals/${goalId}`),
};

export const AiApi = {
  insights: (payload: unknown) => api.post<unknown>('/ai/insights', payload),
  spending: (payload: unknown) => api.post<unknown>('/ai/spending', payload),
  subscriptions: (payload: unknown) => api.post<unknown>('/ai/subscriptions', payload),
  affordability: (payload: unknown) => api.post<unknown>('/ai/affordability', payload),
};

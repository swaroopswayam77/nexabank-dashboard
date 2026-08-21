export type NavigationTab = 
  | 'dashboard' 
  | 'payments' 
  | 'transactions' 
  | 'cards' 
  | 'loans' 
  | 'investments' 
  | 'analytics' 
  | 'insights' 
  | 'security' 
  | 'notifications' 
  | 'settings';

export interface Transaction {
  id: string;
  merchant: string;
  category: 'Food' | 'Shopping' | 'Transport' | 'Bills' | 'Entertainment' | 'Healthcare' | 'Income' | 'Investments' | 'Other';
  date: string;
  time: string;
  amount: number;
  type: 'debit' | 'credit';
  status: 'Completed' | 'Pending' | 'Failed';
  paymentMethod: string;
  reference: string;
  iconName?: string;
  note?: string;
}

export interface Recipient {
  id: string;
  name: string;
  accountNumber: string;
  bankName: string;
  avatar: string;
  recentDate?: string;
  upiId?: string;
  category?: string;
}

export interface BankCard {
  id: string;
  name: string;
  cardNumber: string; // Full unmasked number for detail toggle
  maskedNumber: string;
  cardholder: string;
  expiry: string;
  cvv: string;
  type: 'visa' | 'mastercard';
  status: 'active' | 'frozen';
  spendingLimit: number;
  currentSpent: number;
  theme: 'primary' | 'gold' | 'emerald';
}

export interface ActiveLoan {
  id: string;
  name: string;
  loanAmount: number;
  outstandingAmount: number;
  interestRate: number;
  emiAmount: number;
  nextDueDate: string;
  paidPercentage: number;
  termMonths: number;
  status: 'Active' | 'Closed' | 'Overdue';
}

export interface LoanApplication {
  id: string;
  applicantName: string;
  loanAmount: number;
  tenureMonths: number;
  monthlyIncome: number;
  status: 'Under Review' | 'Approved' | 'Conditional' | 'Rejected';
  submittedDate: string;
  purpose: string;
}

export interface InvestmentItem {
  id: string;
  name: string;
  ticker?: string;
  category: 'Mutual Funds' | 'Stocks' | 'Bonds' | 'ETFs';
  currentValue: number;
  investedAmount: number;
  returns: number;
  returnPercentage: number;
  allocationPercentage: number;
  dailyChange: number;
  dailyChangePercentage: number;
}

export interface FinancialInsight {
  id: string;
  title: string;
  description: string;
  category: 'spending' | 'savings' | 'goal' | 'subscription' | 'alert';
  impact: 'positive' | 'warning' | 'info' | 'critical';
  actionText?: string;
  actionTab?: NavigationTab;
}

export interface SecuritySession {
  id: string;
  device: string;
  deviceType: 'desktop' | 'mobile' | 'tablet';
  location: string;
  ip: string;
  lastActive: string;
  isCurrent: boolean;
}

export interface SecuritySettings {
  twoFactorAuth: boolean;
  biometricLogin: boolean;
  loginAlerts: boolean;
  transactionAlerts: boolean;
  deviceManagement: boolean;
  score: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category: 'Transactions' | 'Security' | 'Payments' | 'Investments' | 'Offers';
  date: string;
  read: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  avatar: string;
  address: string;
  accountNumber: string;
  maskedAccount: string;
  totalBalance: number;
  balanceHidden: boolean;
  monthlySpending: number;
  spendingChangePct: number;
  savingsGoal: number;
  currentSavings: number;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message?: string;
}

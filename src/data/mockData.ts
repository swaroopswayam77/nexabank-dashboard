import type { 
  UserProfile, 
  Transaction, 
  Recipient, 
  BankCard, 
  ActiveLoan, 
  LoanApplication, 
  InvestmentItem, 
  FinancialInsight, 
  SecuritySession, 
  SecuritySettings, 
  NotificationItem 
} from '../types/bank';

export const initialProfile: UserProfile = {
  name: 'Swayam Swaroop Bal',
  email: 'swayam.bal@nexabank.com',
  phone: '+91 98765 43210',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
  address: 'Plot 102, Civil Township, Rourkela, Odisha 769004',
  accountNumber: '4821 9081 2341 5678',
  maskedAccount: 'XXXX XXXX 4821',
  totalBalance: 248650.80,
  balanceHidden: false,
  monthlySpending: 42580,
  spendingChangePct: -6.4,
  savingsGoal: 100000,
  currentSavings: 84200,
};

export const initialTransactions: Transaction[] = [
  {
    id: 'TXN-9021',
    merchant: 'Netflix Subscription',
    category: 'Entertainment',
    date: 'Today',
    time: '02:45 PM',
    amount: 649,
    type: 'debit',
    status: 'Completed',
    paymentMethod: 'NexaBank Platinum Card (..4821)',
    reference: 'REF908123490',
    iconName: 'Film',
    note: 'Monthly Premium 4K plan'
  },
  {
    id: 'TXN-9020',
    merchant: 'Swiggy Food Delivery',
    category: 'Food',
    date: 'Today',
    time: '01:15 PM',
    amount: 428,
    type: 'debit',
    status: 'Completed',
    paymentMethod: 'UPI (swayam@nexabank)',
    reference: 'REF908123489',
    iconName: 'Utensils',
    note: 'Lunch order'
  },
  {
    id: 'TXN-9019',
    merchant: 'Amazon Pay India',
    category: 'Shopping',
    date: 'Yesterday',
    time: '06:30 PM',
    amount: 2499,
    type: 'debit',
    status: 'Completed',
    paymentMethod: 'NexaBank Platinum Card (..4821)',
    reference: 'REF908123488',
    iconName: 'ShoppingBag',
    note: 'Wireless Headphones purchase'
  },
  {
    id: 'TXN-9018',
    merchant: 'TechCorp Pvt Ltd - Salary',
    category: 'Income',
    date: '18 Aug 2026',
    time: '09:00 AM',
    amount: 65000,
    type: 'credit',
    status: 'Completed',
    paymentMethod: 'NEFT Direct Deposit',
    reference: 'REF908123487',
    iconName: 'ArrowDownLeft',
    note: 'Monthly salary payout'
  },
  {
    id: 'TXN-9017',
    merchant: 'State Electricity Board',
    category: 'Bills',
    date: '17 Aug 2026',
    time: '11:20 AM',
    amount: 2340,
    type: 'debit',
    status: 'Completed',
    paymentMethod: 'Auto-Debit NetBanking',
    reference: 'REF908123486',
    iconName: 'Zap',
    note: 'Electricity bill payment'
  },
  {
    id: 'TXN-9016',
    merchant: 'Uber Rides',
    category: 'Transport',
    date: '15 Aug 2026',
    time: '08:45 PM',
    amount: 380,
    type: 'debit',
    status: 'Completed',
    paymentMethod: 'NexaBank Wallet',
    reference: 'REF908123485',
    iconName: 'Car'
  },
  {
    id: 'TXN-9015',
    merchant: 'Apollo Healthcare Pharmacy',
    category: 'Healthcare',
    date: '14 Aug 2026',
    time: '04:10 PM',
    amount: 1250,
    type: 'debit',
    status: 'Completed',
    paymentMethod: 'NexaBank Platinum Card (..4821)',
    reference: 'REF908123484',
    iconName: 'Activity'
  },
  {
    id: 'TXN-9014',
    merchant: 'Zerodha Broking Ltd',
    category: 'Investments',
    date: '12 Aug 2026',
    time: '10:00 AM',
    amount: 10000,
    type: 'debit',
    status: 'Completed',
    paymentMethod: 'NexaBank SIP AutoPay',
    reference: 'REF908123483',
    iconName: 'TrendingUp'
  },
  {
    id: 'TXN-9013',
    merchant: 'Starbucks Coffee',
    category: 'Food',
    date: '10 Aug 2026',
    time: '05:15 PM',
    amount: 650,
    type: 'debit',
    status: 'Pending',
    paymentMethod: 'NexaBank Platinum Card (..4821)',
    reference: 'REF908123482',
    iconName: 'Coffee'
  },
  {
    id: 'TXN-9012',
    merchant: 'Transfer to Ananya Sharma',
    category: 'Other',
    date: '08 Aug 2026',
    time: '03:40 PM',
    amount: 5000,
    type: 'debit',
    status: 'Completed',
    paymentMethod: 'IMPS Quick Transfer',
    reference: 'NBX8F72K91',
    iconName: 'Send',
    note: 'Rent contribution share'
  }
];

export const initialRecipients: Recipient[] = [
  {
    id: 'REC-101',
    name: 'Ananya Sharma',
    accountNumber: '•••• 9812',
    bankName: 'HDFC Bank',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    recentDate: 'Yesterday',
    upiId: 'ananya@hdfcbank'
  },
  {
    id: 'REC-102',
    name: 'Rohan Verma',
    accountNumber: '•••• 4410',
    bankName: 'ICICI Bank',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    recentDate: '3 days ago',
    upiId: 'rohan.v@icici'
  },
  {
    id: 'REC-103',
    name: 'Priya Das',
    accountNumber: '•••• 3099',
    bankName: 'Axis Bank',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
    recentDate: '1 week ago',
    upiId: 'priyadas@axis'
  },
  {
    id: 'REC-104',
    name: 'Amitabh Sen',
    accountNumber: '•••• 7712',
    bankName: 'State Bank of India',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    recentDate: '2 weeks ago',
    upiId: 'asen@sbi'
  }
];

export const initialCards: BankCard[] = [
  {
    id: 'CARD-01',
    name: 'NexaBank Platinum',
    cardNumber: '4532 8910 3482 4821',
    maskedNumber: '**** **** **** 4821',
    cardholder: 'SWAYAM SWAROOP BAL',
    expiry: '08/29',
    cvv: '•••',
    type: 'visa',
    status: 'active',
    spendingLimit: 150000,
    currentSpent: 42580,
    theme: 'primary'
  },
  {
    id: 'CARD-02',
    name: 'NexaBank Sapphire Rewards',
    cardNumber: '5241 6720 9012 3901',
    maskedNumber: '**** **** **** 3901',
    cardholder: 'SWAYAM SWAROOP BAL',
    expiry: '11/28',
    cvv: '•••',
    type: 'mastercard',
    status: 'active',
    spendingLimit: 250000,
    currentSpent: 12400,
    theme: 'gold'
  },
  {
    id: 'CARD-03',
    name: 'NexaBank Digital Eco Card',
    cardNumber: '4111 2222 3333 8920',
    maskedNumber: '**** **** **** 8920',
    cardholder: 'SWAYAM SWAROOP BAL',
    expiry: '04/30',
    cvv: '•••',
    type: 'visa',
    status: 'active',
    spendingLimit: 50000,
    currentSpent: 3100,
    theme: 'emerald'
  }
];

export const initialLoans: ActiveLoan[] = [
  {
    id: 'LN-1002',
    name: 'Personal Loan',
    loanAmount: 500000,
    outstandingAmount: 384500,
    interestRate: 10.5,
    emiAmount: 12450,
    nextDueDate: '15 Sep 2026',
    paidPercentage: 23.1,
    termMonths: 48,
    status: 'Active'
  }
];

export const initialLoanApplications: LoanApplication[] = [
  {
    id: 'LN-20482',
    applicantName: 'Swayam Swaroop Bal',
    loanAmount: 200000,
    tenureMonths: 24,
    monthlyIncome: 65000,
    status: 'Under Review',
    submittedDate: '20 Aug 2026',
    purpose: 'Home Improvement & Tech Setup'
  }
];

export const initialInvestments: InvestmentItem[] = [
  {
    id: 'INV-01',
    name: 'Nifty 50 Index Mutual Fund',
    ticker: 'NIFTY50',
    category: 'Mutual Funds',
    currentValue: 217053,
    investedAmount: 190000,
    returns: 27053,
    returnPercentage: 14.2,
    allocationPercentage: 45,
    dailyChange: 3200,
    dailyChangePercentage: 1.5
  },
  {
    id: 'INV-02',
    name: 'Global Tech Leaders ETF',
    ticker: 'TECHETF',
    category: 'Stocks',
    currentValue: 144702,
    investedAmount: 130000,
    returns: 14702,
    returnPercentage: 11.3,
    allocationPercentage: 30,
    dailyChange: 1850,
    dailyChangePercentage: 1.3
  },
  {
    id: 'INV-03',
    name: 'Sovereign Gold Bonds 2026',
    ticker: 'SGB2026',
    category: 'Bonds',
    currentValue: 72351,
    investedAmount: 68000,
    returns: 4351,
    returnPercentage: 6.4,
    allocationPercentage: 15,
    dailyChange: 410,
    dailyChangePercentage: 0.57
  },
  {
    id: 'INV-04',
    name: 'Nexa Green Clean Energy ETF',
    ticker: 'CLEANEN',
    category: 'ETFs',
    currentValue: 48234,
    investedAmount: 45720,
    returns: 2514,
    returnPercentage: 5.5,
    allocationPercentage: 10,
    dailyChange: 780,
    dailyChangePercentage: 1.64
  }
];

export const initialInsights: FinancialInsight[] = [
  {
    id: 'INS-01',
    title: 'Dining Expenses Increased',
    description: 'Your dining out & food ordering expenses increased 18% this month compared to last month. Consider setting a monthly food budget.',
    category: 'spending',
    impact: 'warning',
    actionText: 'View Food Transactions',
    actionTab: 'transactions'
  },
  {
    id: 'INS-02',
    title: 'High Savings Velocity',
    description: 'You saved ₹8,420 more than last month! Keep up this momentum to reach your financial milestones faster.',
    category: 'savings',
    impact: 'positive',
    actionText: 'View Savings Analytics',
    actionTab: 'analytics'
  },
  {
    id: 'INS-03',
    title: 'Savings Goal Progress',
    description: 'You are on track to reach your ₹1,00,000 savings goal by November 2026. Current progress is 84.2%.',
    category: 'goal',
    impact: 'positive',
    actionText: 'Update Goal',
    actionTab: 'dashboard'
  },
  {
    id: 'INS-04',
    title: 'Subscription Spending Overview',
    description: 'Your monthly subscription spending is ₹2,840 across 4 active recurring services (Netflix, Spotify, Cloud, Gym).',
    category: 'subscription',
    impact: 'info',
    actionText: 'Manage Subscriptions',
    actionTab: 'cards'
  }
];

export const initialSecuritySessions: SecuritySession[] = [
  {
    id: 'SES-01',
    device: 'iPhone 15 Pro (NexaBank App)',
    deviceType: 'mobile',
    location: 'Rourkela, India',
    ip: '103.220.12.89',
    lastActive: 'Today, 10:42 PM',
    isCurrent: true
  },
  {
    id: 'SES-02',
    device: 'Chrome Browser (Windows 11)',
    deviceType: 'desktop',
    location: 'Rourkela, India',
    ip: '103.220.12.92',
    lastActive: 'Yesterday, 06:21 PM',
    isCurrent: false
  },
  {
    id: 'SES-03',
    device: 'iPad Air 5th Gen',
    deviceType: 'tablet',
    location: 'New Delhi, India',
    ip: '49.36.198.11',
    lastActive: '14 Aug 2026, 02:15 PM',
    isCurrent: false
  }
];

export const initialSecuritySettings: SecuritySettings = {
  twoFactorAuth: true,
  biometricLogin: true,
  loginAlerts: true,
  transactionAlerts: true,
  deviceManagement: true,
  score: 92
};

export const initialNotifications: NotificationItem[] = [
  {
    id: 'NOTIF-01',
    title: 'Payment Successful',
    message: '₹5,000 payment successfully sent to Ananya Sharma (Ref: NBX8F72K91).',
    category: 'Payments',
    date: '10 minutes ago',
    read: false
  },
  {
    id: 'NOTIF-02',
    title: 'New Login Detected',
    message: 'New login detected from Chrome on Windows 11 (Rourkela, IN).',
    category: 'Security',
    date: 'Yesterday, 06:21 PM',
    read: false
  },
  {
    id: 'NOTIF-03',
    title: 'Bill Payment Reminder',
    message: 'Your electricity bill of ₹2,340 was successfully auto-paid.',
    category: 'Transactions',
    date: '17 Aug 2026',
    read: true
  },
  {
    id: 'NOTIF-04',
    title: 'Investment Dividends Credited',
    message: '₹3,200 dividend credited from Nifty 50 Index Fund.',
    category: 'Investments',
    date: '15 Aug 2026',
    read: true
  },
  {
    id: 'NOTIF-05',
    title: 'Special Credit Card Offer',
    message: 'You are eligible for a 0% Forex Fee upgrade on NexaBank Sapphire Rewards Card.',
    category: 'Offers',
    date: '12 Aug 2026',
    read: true
  }
];

// Chart datasets
export const monthlySpendingChartData = [
  { month: 'Mar', spending: 48200, income: 65000 },
  { month: 'Apr', spending: 45100, income: 65000 },
  { month: 'May', spending: 51200, income: 68000 },
  { month: 'Jun', spending: 43900, income: 65000 },
  { month: 'Jul', spending: 45500, income: 65000 },
  { month: 'Aug', spending: 42580, income: 65000 },
];

export const categoryBreakdownData = [
  { name: 'Food', value: 12840, percentage: 30.2, color: '#F59E0B' },
  { name: 'Shopping', value: 9500, percentage: 22.3, color: '#3B82F6' },
  { name: 'Bills', value: 7420, percentage: 17.4, color: '#EF4444' },
  { name: 'Transport', value: 4800, percentage: 11.3, color: '#8B5CF6' },
  { name: 'Entertainment', value: 3490, percentage: 8.2, color: '#EC4899' },
  { name: 'Healthcare', value: 2500, percentage: 5.9, color: '#10B981' },
  { name: 'Other', value: 2030, percentage: 4.7, color: '#6B7280' },
];

export const investmentAllocationData = [
  { name: 'Mutual Funds', value: 45, color: '#1D4ED8', amount: 217053 },
  { name: 'Stocks', value: 30, color: '#10B981', amount: 144702 },
  { name: 'Bonds', value: 15, color: '#F59E0B', amount: 72351 },
  { name: 'ETFs', value: 10, color: '#8B5CF6', amount: 48234 },
];

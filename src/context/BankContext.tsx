import React, { createContext, useContext, useState } from 'react';
import type { 
  NavigationTab, 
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
  NotificationItem, 
  ToastMessage 
} from '../types/bank';
import { 
  initialProfile, 
  initialTransactions, 
  initialRecipients, 
  initialCards, 
  initialLoans, 
  initialLoanApplications, 
  initialInvestments, 
  initialInsights, 
  initialSecuritySessions, 
  initialSecuritySettings, 
  initialNotifications 
} from '../data/mockData';

interface BankContextType {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  
  user: UserProfile;
  toggleBalanceVisibility: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  
  transactions: Transaction[];
  addTransaction: (tx: Omit<Transaction, 'id' | 'reference' | 'status'>) => Transaction;
  
  recipients: Recipient[];
  addRecipient: (recipient: Omit<Recipient, 'id'>) => Recipient;
  
  cards: BankCard[];
  toggleCardFreeze: (cardId: string) => void;
  updateCardLimit: (cardId: string, limit: number) => void;
  
  loans: ActiveLoan[];
  loanApplications: LoanApplication[];
  submitLoanApplication: (data: { amount: number; tenureMonths: number; income: number; purpose: string }) => LoanApplication;
  
  investments: InvestmentItem[];
  buyInvestment: (assetId: string, amount: number) => void;
  
  insights: FinancialInsight[];
  
  securitySessions: SecuritySession[];
  terminateSession: (sessionId: string) => void;
  securitySettings: SecuritySettings;
  toggleSecuritySetting: (key: keyof Omit<SecuritySettings, 'score'>) => void;
  
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  deleteNotification: (id: string) => void;
  unreadCount: number;
  
  toasts: ToastMessage[];
  addToast: (type: ToastMessage['type'], title: string, message?: string) => void;
  removeToast: (id: string) => void;
  
  // Modals state & controls
  isSendMoneyOpen: boolean;
  setIsSendMoneyOpen: (open: boolean) => void;
  isRequestMoneyOpen: boolean;
  setIsRequestMoneyOpen: (open: boolean) => void;
  isPayBillOpen: boolean;
  setIsPayBillOpen: (open: boolean) => void;
  isAddMoneyOpen: boolean;
  setIsAddMoneyOpen: (open: boolean) => void;
  isLoanModalOpen: boolean;
  setIsLoanModalOpen: (open: boolean) => void;
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (open: boolean) => void;
  
  selectedTransactionDetail: Transaction | null;
  setSelectedTransactionDetail: (tx: Transaction | null) => void;
  selectedCardForLimit: BankCard | null;
  setSelectedCardForLimit: (card: BankCard | null) => void;
  selectedCardForPin: BankCard | null;
  setSelectedCardForPin: (card: BankCard | null) => void;
  selectedReceipt: Transaction | null;
  setSelectedReceipt: (tx: Transaction | null) => void;
  selectedInvestmentForBuy: InvestmentItem | null;
  setSelectedInvestmentForBuy: (item: InvestmentItem | null) => void;

  // Actions
  executeSendMoney: (recipientName: string, amount: number, note?: string) => Transaction;
  executeAddMoney: (amount: number, source: string) => void;
  executePayBill: (billerName: string, category: Transaction['category'], amount: number) => void;
}

const BankContext = createContext<BankContextType | undefined>(undefined);

export const BankProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<NavigationTab>('dashboard');
  const [user, setUser] = useState<UserProfile>(initialProfile);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [recipients, setRecipients] = useState<Recipient[]>(initialRecipients);
  const [cards, setCards] = useState<BankCard[]>(initialCards);
  const [loans] = useState<ActiveLoan[]>(initialLoans);
  const [loanApplications, setLoanApplications] = useState<LoanApplication[]>(initialLoanApplications);
  const [investments, setInvestments] = useState<InvestmentItem[]>(initialInvestments);
  const [insights] = useState<FinancialInsight[]>(initialInsights);
  const [securitySessions, setSecuritySessions] = useState<SecuritySession[]>(initialSecuritySessions);
  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>(initialSecuritySettings);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Modals state
  const [isSendMoneyOpen, setIsSendMoneyOpen] = useState(false);
  const [isRequestMoneyOpen, setIsRequestMoneyOpen] = useState(false);
  const [isPayBillOpen, setIsPayBillOpen] = useState(false);
  const [isAddMoneyOpen, setIsAddMoneyOpen] = useState(false);
  const [isLoanModalOpen, setIsLoanModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [selectedTransactionDetail, setSelectedTransactionDetail] = useState<Transaction | null>(null);
  const [selectedCardForLimit, setSelectedCardForLimit] = useState<BankCard | null>(null);
  const [selectedCardForPin, setSelectedCardForPin] = useState<BankCard | null>(null);
  const [selectedReceipt, setSelectedReceipt] = useState<Transaction | null>(null);
  const [selectedInvestmentForBuy, setSelectedInvestmentForBuy] = useState<InvestmentItem | null>(null);

  const addToast = (type: ToastMessage['type'], title: string, message?: string) => {
    const id = `TOAST-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`;
    setToasts(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const toggleBalanceVisibility = () => {
    setUser(prev => ({ ...prev, balanceHidden: !prev.balanceHidden }));
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...data }));
    addToast('success', 'Profile Updated', 'Your profile details have been saved.');
  };

  const addTransaction = (txData: Omit<Transaction, 'id' | 'reference' | 'status'>): Transaction => {
    const newTx: Transaction = {
      ...txData,
      id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
      reference: `NBX${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
      status: 'Completed',
    };
    setTransactions(prev => [newTx, ...prev]);
    return newTx;
  };

  const addRecipient = (recData: Omit<Recipient, 'id'>): Recipient => {
    const newRec: Recipient = {
      ...recData,
      id: `REC-${Math.floor(100 + Math.random() * 900)}`,
      recentDate: 'Just now'
    };
    setRecipients(prev => [newRec, ...prev]);
    return newRec;
  };

  const executeSendMoney = (recipientName: string, amount: number, note?: string): Transaction => {
    setUser(prev => ({
      ...prev,
      totalBalance: prev.totalBalance - amount,
      monthlySpending: prev.monthlySpending + amount
    }));

    const newTx = addTransaction({
      merchant: `Transfer to ${recipientName}`,
      category: 'Other',
      date: 'Today',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      amount: amount,
      type: 'debit',
      paymentMethod: 'NexaBank Instant IMPS',
      note: note || 'Direct Money Transfer'
    });

    // Notification
    const newNotif: NotificationItem = {
      id: `NOTIF-${Date.now()}`,
      title: 'Payment Sent',
      message: `₹${amount.toLocaleString('en-IN')} sent to ${recipientName}. Ref: ${newTx.reference}`,
      category: 'Payments',
      date: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
    addToast('success', 'Payment Sent Successfully', `₹${amount.toLocaleString('en-IN')} sent to ${recipientName}`);

    return newTx;
  };

  const executeAddMoney = (amount: number, source: string) => {
    setUser(prev => ({
      ...prev,
      totalBalance: prev.totalBalance + amount
    }));

    addTransaction({
      merchant: `Deposit via ${source}`,
      category: 'Income',
      date: 'Today',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      amount: amount,
      type: 'credit',
      paymentMethod: source,
      note: 'Account Top-up'
    });

    addToast('success', 'Money Added', `₹${amount.toLocaleString('en-IN')} added to your account.`);
  };

  const executePayBill = (billerName: string, category: Transaction['category'], amount: number) => {
    setUser(prev => ({
      ...prev,
      totalBalance: prev.totalBalance - amount,
      monthlySpending: prev.monthlySpending + amount
    }));

    const newTx = addTransaction({
      merchant: billerName,
      category: category,
      date: 'Today',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      amount: amount,
      type: 'debit',
      paymentMethod: 'Auto-Debit NetBanking',
      note: 'Utility Bill Payment'
    });

    addToast('success', 'Bill Paid', `₹${amount.toLocaleString('en-IN')} paid to ${billerName}.`);
    return newTx;
  };

  const toggleCardFreeze = (cardId: string) => {
    setCards(prev => prev.map(card => {
      if (card.id === cardId) {
        const nextStatus = card.status === 'active' ? 'frozen' : 'active';
        addToast(
          nextStatus === 'frozen' ? 'warning' : 'success', 
          nextStatus === 'frozen' ? 'Card Frozen' : 'Card Unfrozen',
          `${card.name} is now ${nextStatus}.`
        );
        return { ...card, status: nextStatus };
      }
      return card;
    }));
  };

  const updateCardLimit = (cardId: string, limit: number) => {
    setCards(prev => prev.map(c => c.id === cardId ? { ...c, spendingLimit: limit } : c));
    addToast('success', 'Limit Updated', `New monthly spending limit set to ₹${limit.toLocaleString('en-IN')}`);
  };

  const submitLoanApplication = (data: { amount: number; tenureMonths: number; income: number; purpose: string }): LoanApplication => {
    const newApp: LoanApplication = {
      id: `LN-${Math.floor(20000 + Math.random() * 80000)}`,
      applicantName: user.name,
      loanAmount: data.amount,
      tenureMonths: data.tenureMonths,
      monthlyIncome: data.income,
      status: 'Under Review',
      submittedDate: 'Today',
      purpose: data.purpose
    };
    setLoanApplications(prev => [newApp, ...prev]);
    addToast('info', 'Loan Application Submitted', `Application ${newApp.id} is now under review.`);
    return newApp;
  };

  const buyInvestment = (assetId: string, amount: number) => {
    if (user.totalBalance < amount) {
      addToast('error', 'Insufficient Funds', 'Your account balance is too low for this purchase.');
      return;
    }
    setUser(prev => ({ ...prev, totalBalance: prev.totalBalance - amount }));
    setInvestments(prev => prev.map(inv => {
      if (inv.id === assetId) {
        return {
          ...inv,
          currentValue: inv.currentValue + amount,
          investedAmount: inv.investedAmount + amount
        };
      }
      return inv;
    }));
    addToast('success', 'Investment Completed', `Purchased ₹${amount.toLocaleString('en-IN')} of asset.`);
  };

  const terminateSession = (sessionId: string) => {
    setSecuritySessions(prev => prev.filter(s => s.id !== sessionId));
    addToast('info', 'Session Terminated', 'Remote device has been logged out.');
  };

  const toggleSecuritySetting = (key: keyof Omit<SecuritySettings, 'score'>) => {
    setSecuritySettings(prev => {
      const updated = { ...prev, [key]: !prev[key] };
      // Recalculate security score dynamically
      let score = 50;
      if (updated.twoFactorAuth) score += 15;
      if (updated.biometricLogin) score += 15;
      if (updated.loginAlerts) score += 10;
      if (updated.transactionAlerts) score += 10;
      return { ...updated, score };
    });
    addToast('info', 'Security Settings Updated');
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    addToast('info', 'Notifications', 'All notifications marked as read.');
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <BankContext.Provider value={{
      activeTab,
      setActiveTab,
      user,
      toggleBalanceVisibility,
      updateProfile,
      transactions,
      addTransaction,
      recipients,
      addRecipient,
      cards,
      toggleCardFreeze,
      updateCardLimit,
      loans,
      loanApplications,
      submitLoanApplication,
      investments,
      buyInvestment,
      insights,
      securitySessions,
      terminateSession,
      securitySettings,
      toggleSecuritySetting,
      notifications,
      markNotificationRead,
      markAllNotificationsRead,
      deleteNotification,
      unreadCount,
      toasts,
      addToast,
      removeToast,

      isSendMoneyOpen,
      setIsSendMoneyOpen,
      isRequestMoneyOpen,
      setIsRequestMoneyOpen,
      isPayBillOpen,
      setIsPayBillOpen,
      isAddMoneyOpen,
      setIsAddMoneyOpen,
      isLoanModalOpen,
      setIsLoanModalOpen,
      isSearchModalOpen,
      setIsSearchModalOpen,

      selectedTransactionDetail,
      setSelectedTransactionDetail,
      selectedCardForLimit,
      setSelectedCardForLimit,
      selectedCardForPin,
      setSelectedCardForPin,
      selectedReceipt,
      setSelectedReceipt,
      selectedInvestmentForBuy,
      setSelectedInvestmentForBuy,

      executeSendMoney,
      executeAddMoney,
      executePayBill
    }}>
      {children}
    </BankContext.Provider>
  );
};

export const useBank = () => {
  const context = useContext(BankContext);
  if (!context) {
    throw new Error('useBank must be used within a BankProvider');
  }
  return context;
};

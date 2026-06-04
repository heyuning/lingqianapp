export type UserInfo = {
  id: string;
  nickname: string;
  avatarUrl: string;
};

export type CategoryItem = {
  id?: string;
  name: string;
  type: "income" | "expense";
  source: "system" | "custom";
  color: string;
  icon: string;
};

export type CategoryResponse = {
  system: CategoryItem[];
  custom: CategoryItem[];
};

export type SummaryDay = {
  label: string;
  amount: number;
};

export type SummaryResponse = {
  month: string;
  income: number;
  expense: number;
  balance: number;
  categories: {
    name: string;
    amount: number;
    percent: number;
  }[];
  insight: string;
  customCategoryCount: number;
  recentDays: SummaryDay[];
};

export type LedgerItem = {
  id: string;
  type: "income" | "expense";
  amount: number;
  category: string;
  note: string;
  occurredAt: string;
  memberName: string;
  ledgerName: string;
};

export type LedgerResponse = {
  month: string;
  income: number;
  expense: number;
  balance: number;
  items: LedgerItem[];
};

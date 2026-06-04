import type { CategoryResponse, LedgerResponse, SummaryResponse } from "@/types";

export const mockSummary: SummaryResponse = {
  month: "2026-05",
  income: 12850,
  expense: 7356.2,
  balance: 5493.8,
  categories: [
    { name: "餐饮", amount: 2560.8, percent: 34.8 },
    { name: "日用", amount: 1384.6, percent: 18.8 },
    { name: "交通", amount: 1052.3, percent: 14.3 },
    { name: "住房", amount: 880, percent: 11.9 },
    { name: "教育", amount: 732.5, percent: 9.9 }
  ],
  insight: "本月支出主要集中在餐饮和日用，整体收支仍保持健康。",
  customCategoryCount: 4,
  recentDays: [
    { label: "5/1", amount: 2600 },
    { label: "5/4", amount: 5200 },
    { label: "5/7", amount: 4100 },
    { label: "5/10", amount: 8900 },
    { label: "5/13", amount: 6200 },
    { label: "5/16", amount: 11000 },
    { label: "5/18", amount: 8300 }
  ]
};

export const mockLedger: LedgerResponse = {
  month: "2026-05",
  income: 12850,
  expense: 7356.2,
  balance: 5493.8,
  items: [
    {
      id: "1",
      type: "expense",
      amount: 15,
      category: "餐饮",
      note: "早餐·包子铺",
      occurredAt: "2026-05-10T08:22:00.000Z",
      memberName: "我",
      ledgerName: "家庭账本"
    },
    {
      id: "2",
      type: "expense",
      amount: 68.3,
      category: "日用",
      note: "超市购物",
      occurredAt: "2026-05-10T09:30:00.000Z",
      memberName: "李太太",
      ledgerName: "家庭账本"
    },
    {
      id: "3",
      type: "expense",
      amount: 6,
      category: "交通",
      note: "地铁出行",
      occurredAt: "2026-05-10T11:12:00.000Z",
      memberName: "我",
      ledgerName: "家庭账本"
    },
    {
      id: "4",
      type: "income",
      amount: 12850,
      category: "工资",
      note: "工资收入",
      occurredAt: "2026-05-10T18:00:00.000Z",
      memberName: "爸爸",
      ledgerName: "工资"
    },
    {
      id: "5",
      type: "expense",
      amount: 128,
      category: "餐饮",
      note: "晚餐·川菜馆",
      occurredAt: "2026-05-09T19:15:00.000Z",
      memberName: "我",
      ledgerName: "家庭聚餐"
    },
    {
      id: "6",
      type: "expense",
      amount: 48,
      category: "住房",
      note: "水电费",
      occurredAt: "2026-05-08T18:45:00.000Z",
      memberName: "我",
      ledgerName: "5月水电费"
    }
  ]
};

export const mockCategories: CategoryResponse = {
  system: [
    { name: "餐饮", type: "expense", source: "system", color: "#ff7a1a", icon: "cat-food.png" },
    { name: "日用", type: "expense", source: "system", color: "#ffb81a", icon: "cat-bag.png" },
    { name: "交通", type: "expense", source: "system", color: "#4d8df7", icon: "cat-car.png" },
    { name: "住房", type: "expense", source: "system", color: "#56bf70", icon: "cat-home.png" },
    { name: "娱乐", type: "expense", source: "system", color: "#9b68f5", icon: "cat-game.png" },
    { name: "医疗", type: "expense", source: "system", color: "#ff5d42", icon: "cat-medical.png" },
    { name: "教育", type: "expense", source: "system", color: "#a565f3", icon: "cat-education.png" },
    { name: "其他", type: "expense", source: "system", color: "#98a2b3", icon: "cat-more.png" },
    { name: "工资", type: "income", source: "system", color: "#4d8df7", icon: "cat-wallet.png" }
  ],
  custom: [
    { id: "c1", name: "宠物", type: "expense", source: "custom", color: "#8f8f8f", icon: "cat-pet.png" },
    { id: "c2", name: "礼物", type: "expense", source: "custom", color: "#ff6b4a", icon: "cat-gift.png" },
    { id: "c3", name: "旅行", type: "expense", source: "custom", color: "#666666", icon: "cat-trip.png" },
    { id: "c4", name: "健身", type: "expense", source: "custom", color: "#555555", icon: "cat-fitness.png" },
    { id: "c5", name: "副业", type: "income", source: "custom", color: "#7c69ff", icon: "cat-wallet.png" }
  ]
};

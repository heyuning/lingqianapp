export type IconFamily = "system" | "classification";

const systemIcons = {
  home: "\ue669",
  ledger: "\ue614",
  stats: "\ue635",
  profile: "\ue62f"
} as const;

const categoryIcons = {
  add: "\ue939",
  food: "\ue92e",
  daily: "\ue937",
  traffic: "\ue93e",
  home: "\ue941",
  fun: "\ue940",
  medical: "\ue92d",
  education: "\ue947",
  more: "\ue918",
  salary: "\ue938",
  pet: "\ue91f",
  gift: "\ue93a",
  travel: "\ue91d",
  fitness: "\ue933"
} as const;

const legacyCategoryIconMap: Record<string, keyof typeof categoryIcons> = {
  "cat-food.png": "food",
  "cat-bag.png": "daily",
  "cat-car.png": "traffic",
  "cat-home.png": "home",
  "cat-game.png": "fun",
  "cat-medical.png": "medical",
  "cat-education.png": "education",
  "cat-more.png": "more",
  "cat-wallet.png": "salary",
  "cat-pet.png": "pet",
  "cat-gift.png": "gift",
  "cat-trip.png": "travel",
  "cat-fitness.png": "fitness",
  "a-174_yongcan": "food",
  "a-174_riyong": "daily",
  "a-174_gonggonggongjiao": "traffic",
  "a-174_shuidianmei": "home",
  "a-174_youxi": "fun",
  "a-174_yiliao": "medical",
  "a-174_xuefei": "education",
  "a-174_qita-60": "more",
  "a-174_gongzi": "salary",
  "a-174_chongwu": "pet",
  "a-174_liwu": "gift",
  "a-174_lvyou": "travel",
  "a-174_yundong": "fitness",
  "a-174_jizhang": "add"
};

export const tabItems = [
  { key: "home", label: "首页", icon: systemIcons.home, family: "system" as const, path: "/pages/index/index" },
  { key: "ledger", label: "账本", icon: systemIcons.ledger, family: "system" as const, path: "/pages/ledger/index" },
  { key: "add", label: "记一笔", icon: categoryIcons.add, family: "classification" as const, path: "/pages/add-entry/index" },
  { key: "stats", label: "统计", icon: systemIcons.stats, family: "system" as const, path: "/pages/stats/index" },
  { key: "profile", label: "我的", icon: systemIcons.profile, family: "system" as const, path: "/pages/profile/index" }
] as const;

export const categoryIconOptions = [
  "a-174_yongcan",
  "a-174_riyong",
  "a-174_gonggonggongjiao",
  "a-174_shuidianmei",
  "a-174_youxi",
  "a-174_yiliao",
  "a-174_xuefei",
  "a-174_qita-60",
  "a-174_gongzi",
  "a-174_chongwu",
  "a-174_liwu",
  "a-174_lvyou",
  "a-174_yundong"
] as const;

export function getCategoryIcon(icon: string) {
  const resolved = legacyCategoryIconMap[icon] || "more";
  return categoryIcons[resolved];
}

export function normalizeCategoryIcon(icon: string) {
  if (icon in legacyCategoryIconMap) {
    return icon;
  }

  return "a-174_qita-60";
}

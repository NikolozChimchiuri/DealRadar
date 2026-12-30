export type Lang = "en" | "ka";

export interface HubRouteItem {
  path: string;
  titleEn: string;
  titleKa: string;
  descEn: string;
  descKa: string;
  category: string;
  badge?: string;
}

export interface ProductSnapshot {
  id: string;
  title: string;
  store: string;
  category: string;
  price: number;
  previousPrice?: number;
  discountPercent?: number;
  currency: string;
}

export interface PriceTargetItem {
  id: string;
  productName: string;
  targetPrice: number;
  currentPrice: number;
  store: string;
  active: boolean;
}

export interface ShoppingPlanItem {
  id: string;
  name: string;
  budget: number;
  spent: number;
  itemsCount: number;
  priority: "high" | "medium" | "low";
}

export interface PersonalNoteItem {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
}

export interface ReminderItem {
  id: string;
  title: string;
  dueDate: string;
  completed: boolean;
}

export interface SavedFilterItem {
  id: string;
  name: string;
  query: string;
  category: string;
}

import { IconName } from "@/components/ui/icon";

export type Category = {
  name: string;
  color: string;
  icon: IconName | string;
};

export type CategoryOption = Category & {
  id: number;
};

export const DEFAULT_CATEGORIES: Category[] = [
  {
    name: "Здоровье",
    color: "mint",
    icon: "heart",
  },
  {
    name: "Учеба",
    color: "lavender",
    icon: "book",
  },
  {
    name: "Работа",
    color: "peach",
    icon: "briefcase",
  },
  {
    name: "Финансы",
    color: "lemon",
    icon: "wallet",
  },
  {
    name: "Дом",
    color: "aqua",
    icon: "home",
  },
  {
    name: "Другое",
    color: "gray",
    icon: "ellipse",
  },
] as const;

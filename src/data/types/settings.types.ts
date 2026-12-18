import { DropdownOption } from "@/components/ui/dropdown";

export type Settings = {
  id: number;
  groupActivities: boolean;
  name: string;
};

export type UpdateSettingsInput = Partial<
  Omit<Settings, "id" | "createdAt" | "updatedAt">
>;
export const SETTINGS_GROUP_OPTIONS: DropdownOption<boolean>[] = [
  {
    label: "Группировать",
    value: true,
  },
  {
    label: "Разделять",
    value: false,
  },
];

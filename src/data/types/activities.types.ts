import { CategoryOption } from "./categories.types";

export const ACTIVITY_TYPES = ["habit", "task"] as const;
export type ActivityType = (typeof ACTIVITY_TYPES)[number];

export const SCHEDULE_TYPES = ["daily", "custom"] as const;
export type ScheduleType = (typeof SCHEDULE_TYPES)[number];

export const PRIORITY = ["low", "medium", "high"] as const;
export type Priority = (typeof PRIORITY)[number];

export const STATUS = ["done", "missed", "skipped"] as const;
export type Status = (typeof STATUS)[number];

export type SelectOption<T extends string = string> = {
  value: T;
  label: string;
};

export const activityTypeOptions = [
  {
    value: "habit",
    label: "Привычка",
  },
  {
    value: "task",
    label: "Задача",
  },
] satisfies SelectOption<ActivityType>[];

export const scheduleTypeOptions = [
  {
    value: "daily",
    label: "Ежедневно",
  },
  {
    value: "custom",
    label: "Другое",
  },
] satisfies SelectOption<ScheduleType>[];

export const priorityOptions = [
  {
    value: "low",
    label: "Низкий",
  },
  {
    value: "medium",
    label: "Средний",
  },
  {
    value: "high",
    label: "Высокий",
  },
] satisfies SelectOption<Priority>[];

export const PRIORITY_WEIGHT: Record<Priority, number> = {
  high: 1,
  medium: 2,
  low: 3,
};

export const getWeight = (priority?: Priority | null): number =>
  priority ? PRIORITY_WEIGHT[priority] : Infinity;

export const activityStatusOptions = [
  {
    value: "done",
    label: "Завершено",
  },
  {
    value: "missed",
    label: "Пропущено",
  },
  {
    value: "skipped",
    label: "Не выполнено",
  },
] satisfies SelectOption<Status>[];

export interface Activity {
  id: number;
  type: ActivityType;
  title: string;
  description: string | null;

  categoryId: number | null;
  scheduleType: ScheduleType | null;
  targetDays: number[] | null;
  reminderTime: string | null;

  dueDate: string | null;
  priority: Priority | null;
  completedAt: Date | null;
  archivedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date | null;

  category?: CategoryOption | null;

  isArchived?: boolean | null;
  isOverdue?: boolean | null;
  nextDueDate?: Date | null;
  isCompletedToday?: boolean | null;
  missedCount?: number | null;
  lastMissedDate?: Date | null;
}

export type CreateActivityInput = {
  type: ActivityType;
  title: string;
  description?: string | null;
  categoryId?: number | null;

  scheduleType?: ScheduleType | null;
  targetDays?: number[] | null;
  reminderTime?: string | null;

  dueDate?: string | null;
  priority?: Priority | null;
};

export type UpdateActivityInput = Partial<CreateActivityInput>

export type GardenActivity = {
  id: number;
  title: string;
  totalCompletions: number;
};

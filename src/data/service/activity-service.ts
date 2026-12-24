import { calculateCompletionRate } from "@/features/activities/lib/calculate-completion-rate";
import { calculateStreaks } from "@/features/activities/lib/calculate-streaks";
import { getTodayFormated } from "@/utils/date";
import { getMissedDays } from "@/utils/get-missed-days";
import { getNextHabitDueDate } from "@/utils/get-next-habit-due-date";
import {
  addDays,
  format,
  getISODay,
  isAfter,
  isBefore,
  startOfDay,
  startOfMonth,
  subDays,
} from "date-fns";
import { db } from "../db";
import { ActivityLogsRepository } from "../repositories/activity-logs-repository";
import { ActivityRepository } from "../repositories/activity-repository";
import {
  CreateActivityInput,
  UpdateActivityInput,
} from "../types/activities.types";

export class ActivityService {
  constructor(
    private activityRepository: ActivityRepository,
    private activityLogsRepository: ActivityLogsRepository,
  ) {}

  public async getById(id: number) {
    return await this.activityRepository.getById(id);
  }

  public async create(data: CreateActivityInput) {
    return await this.activityRepository.create(data);
  }

  public async update(id: number, data: UpdateActivityInput) {
    return await this.activityRepository.update(id, data);
  }

  public async delete(id: number) {
    return await this.activityRepository.delete(id);
  }

  public async getAllUncompleted() {
    return await this.activityRepository.getAllUncompleted();
  }

  public async completeHabit(id: number, date: Date) {
    return await this.activityLogsRepository.complete(id, date);
  }

  public async completeTask(id: number) {
    return await this.activityRepository.completeTask(id);
  }

  public async getStatus(id: number, date: Date) {
    return await this.activityLogsRepository.getStatus(id, date);
  }

  public async getArchived() {
    return await this.activityRepository.getArchived();
  }

  public async getCompletedToday() {
    const allActivities = await this.activityRepository.getAll();
    const todayLogs = await this.activityLogsRepository.getTodayLogs();
    const completedTodayIds = new Set(todayLogs.map((log) => log.activityId));
    const enriched = allActivities.filter((activity) =>
      completedTodayIds.has(activity.id),
    );
    return enriched.map((row) => ({
      ...row,
      isCompletedToday: true,
    }));
  }

  public async getUpcoming(limit: number = 5) {
    const { now, todayStr } = getTodayFormated();

    const todayLogs = await this.activityLogsRepository.getTodayLogs();
    const completedTodayIds = new Set(todayLogs.map((log) => log.activityId));

    const allActivities = await this.activityRepository.getAll();

    const enriched = allActivities
      .map((activity) => {
        let nextDueDate: Date;
        let isOverdue = false;

        if (activity.type === "task") {
          if (activity.completedAt) return null;
          if (activity.dueDate) {
            const [y, m, d] = activity.dueDate.split("-").map(Number);
            const [h = 23, min = 59] = (activity.reminderTime || "23:59")
              .split(":")
              .map(Number);
            nextDueDate = new Date(y, m - 1, d, h, min);
            isOverdue = isBefore(nextDueDate, now);
          } else {
            nextDueDate = new Date(9999, 11, 31, 23, 59);
          }
        } else {
          if (completedTodayIds.has(activity.id)) return null;
          const targetDays = activity.targetDays ? activity.targetDays : [];

          nextDueDate = getNextHabitDueDate({
            targetDays,
            reminderTime: activity.reminderTime,
            isCompletedToday: false,
            now,
          });

          isOverdue = false;
        }
        return {
          ...activity,
          nextDueDate,
          isOverdue,
        };
      })
      .filter(
        (a): a is NonNullable<typeof a> => a !== null && a.isOverdue === false,
      );

    enriched.sort((a, b) => {
      if (a.isOverdue !== b.isOverdue) {
        return a.isOverdue ? -1 : 1;
      }
      return a.nextDueDate.getTime() - b.nextDueDate.getTime();
    });
    return enriched.slice(0, limit);
  }

  public async getMissed(limit: number = 10) {
    const { now, todayStr } = getTodayFormated();
    const weekAgo = subDays(now, 7);
    const allActivities = await this.activityRepository.getAll();

    const recentLogs = await this.activityLogsRepository.getRecentLogs(
      weekAgo,
      now,
    );

    const logsByActivity = new Map<number, string[]>();
    recentLogs.forEach((log) => {
      const existing = logsByActivity.get(log.activityId) || [];
      existing.push(log.date);
      logsByActivity.set(log.activityId, existing);
    });

    const missedActivities = allActivities
      .map((activity) => {
        if (activity.type === "habit") {
          const targetDays = activity.targetDays ? activity.targetDays : [];
          const completedDates = logsByActivity.get(activity.id) || [];

          const { count, lastMissedDate } = getMissedDays({
            targetDays,
            createdAt: activity.createdAt,
            completedDates,
            now,
          });

          if (count > 0) {
            return {
              ...activity,
              targetDays,
              missedCount: count,
              lastMissedDate,
            };
          }
        }
        if (
          activity.type === "task" &&
          activity.dueDate &&
          isBefore(activity.dueDate, todayStr) &&
          activity.completedAt === null
        ) {
          return {
            ...activity,
            targetDays: null,
            missedCount: 1,
            lastMissedDate: new Date(activity.dueDate),
          };
        }

        return null;
      })
      .filter((h): h is NonNullable<typeof h> => h !== null);

    missedActivities.sort((a, b) => b.missedCount - a.missedCount);

    return missedActivities.slice(0, limit);
  }
  public async getStatistics(activityId: number) {
    const activity = await this.activityRepository.getById(activityId);
    if (!activity) return null;

    const logs =
      await this.activityLogsRepository.getDatesLogsByActivity(activityId);

    const completedDates = logs.map((log) => log.date);
    const targetDays = activity.targetDays ? activity.targetDays : [];

    const { currentStreak, totalCompletions, bestStreak } = calculateStreaks({
      targetDays,
      completedDates,
      createdAt: activity?.createdAt,
    });

    const completionRateMonth = calculateCompletionRate({
      targetDays,
      completedDates,
      startDate: startOfMonth(new Date()),
      endDate: new Date(),
      createdAt: activity.createdAt,
    });

    const completionRateWeek = calculateCompletionRate({
      targetDays,
      completedDates,
      startDate: subDays(new Date(), 7),
      endDate: new Date(),
      createdAt: activity.createdAt,
    });

    return {
      totalCompletions,
      currentStreak,
      bestStreak,
      completionRateMonth,
      completionRateWeek,
    };
  }

  public async getGlobalStatistics() {
    const { now, todayStr } = getTodayFormated();
    const weekAgo = subDays(now, 7);
    const weekAgoStr = format(weekAgo, "yyyy-MM-dd");

    const allActivities = await this.activityRepository.getAll();

    const allLogs =
      await this.activityLogsRepository.getCompletedActivitiesLogs();

    const recentLogs = allLogs.filter((log) => log.date >= weekAgoStr);

    const logsByActivity = new Map<number, string[]>();
    allLogs.forEach((log) => {
      const existing = logsByActivity.get(log.activityId) || [];
      existing.push(log.date);
      logsByActivity.set(log.activityId, existing);
    });

    let totalCompletions = allLogs.length;
    let currentActiveStreak = 0;
    let bestStreakOverall = 0;

    let totalScheduledLastWeek = 0;
    let totalCompletedLastWeek = recentLogs.length;

    allActivities.forEach((habit) => {
      const targetDays = habit.targetDays
        ? habit.targetDays
        : [1, 2, 3, 4, 5, 6, 7];
      const completedDates = logsByActivity.get(habit.id) || [];
      const completedSet = new Set(completedDates);

      let currentStreak = 0;
      let checkDate = startOfDay(now);
      const todayIsoDay = getISODay(checkDate);
      const isTodayScheduled = targetDays.includes(todayIsoDay);
      const isTodayCompleted = completedSet.has(todayStr);

      if (isTodayScheduled && !isTodayCompleted) {
        currentStreak = 0;
      } else {
        if (isTodayCompleted) currentStreak = 1;
        let searchDate = isTodayCompleted ? subDays(checkDate, 1) : checkDate;
        for (let i = 0; i < 365; i++) {
          if (isAfter(startOfDay(habit.createdAt), searchDate)) break;
          const dateStr = format(checkDate, "yyyy-MM-dd");
          const isoDay = getISODay(searchDate);

          if (targetDays.includes(isoDay)) {
            if (completedSet.has(dateStr)) {
              currentStreak++;
            } else {
              break;
            }
          }
          searchDate = subDays(searchDate, 1);
        }
      }
      if (currentStreak > 0) currentActiveStreak++;
      if (currentActiveStreak > bestStreakOverall)
        bestStreakOverall = currentStreak;

      let scheduledThisWeek = 0;
      let cursor = startOfDay(weekAgo);
      while (!isAfter(cursor, now)) {
        if (targetDays.includes(getISODay(cursor))) {
          scheduledThisWeek++;
        }
        cursor = addDays(cursor, 1);
      }
      totalScheduledLastWeek += scheduledThisWeek;
    });

    const weeklyCompletionRate =
      totalCompletedLastWeek > 0
        ? Math.round((totalCompletedLastWeek / totalScheduledLastWeek) * 100)
        : 0;

    return {
      totalCompletions,
      activeHabitsCount: allActivities.length,
      currentActiveStreak,
      bestStreakOverall,
      weeklyCompletionRate,
    };
  }

  public async getGarden() {
    const habits = await this.activityRepository.getActiveHabits();
    const completedLogs =
      await this.activityLogsRepository.getCompletedActivitiesLogs();

    const countByActivity = new Map<number, number>();
    completedLogs.forEach((log) => {
      countByActivity.set(
        log.activityId,
        (countByActivity.get(log.activityId) || 0) + 1,
      );
    });

    return habits.map((habit) => ({
      id: habit.id,
      title: habit.title,
      totalCompletions: countByActivity.get(habit.id) || 0,
    }));
  }
}
const activityRepository = new ActivityRepository(db);
const activityLogsRepository = new ActivityLogsRepository(db);
export const activityService = new ActivityService(
  activityRepository,
  activityLogsRepository,
);

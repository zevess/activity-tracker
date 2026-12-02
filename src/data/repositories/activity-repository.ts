import { calculateCompletionRate } from "@/features/activities/lib/calculate-completion-rate";
import { calculateStreaks } from "@/features/activities/lib/calculate-streaks";
import { transformActivity } from "@/features/activities/lib/transform-activity";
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
import { and, desc, eq, gte, isNotNull, isNull, lt, or } from "drizzle-orm";
import { db } from "../db";
import { activities, activityLogs } from "../db/schema";
import { CreateActivityInput } from "../types/activities.types";

export const activityRepository = {
  async getAll() {
    try {
      const allActivities = await db.query.activities.findMany({
        where: and(
          eq(activities.isArchived, false),
          isNull(activities.completedAt),
        ),
        orderBy: [desc(activities.createdAt)],
        with: {
          category: true,
        },
      });
      return allActivities.map((activity) => ({
        ...activity,
        targetDays: activity.targetDays
          ? (JSON.parse(activity.targetDays) as number[])
          : null,
      }));
    } catch (error) {
      console.error(error);
    }
  },
  async getById(id: number) {
    try {
      const result = await db.query.activities.findFirst({
        where: eq(activities.id, id),
        with: {
          category: true,
        },
      });
      if (!result) {
        return null;
      }
      const transformed = {
        ...result,
        targetDays: result?.targetDays
          ? (JSON.parse(result.targetDays) as number[])
          : null,
      };
      return transformed;
    } catch (error) {
      console.error(error);
    }
  },
  async create(data: CreateActivityInput) {
    try {
      const result = await db
        .insert(activities)
        .values({
          title: data.title,
          description: data.description ?? null,
          type: data.type,
          categoryId: data.categoryId ?? null,

          scheduleType: data.scheduleType ?? null,
          targetDays:
            data.targetDays && data.targetDays.length > 0
              ? JSON.stringify(data.targetDays)
              : null,
          reminderTime: data.reminderTime ?? null,

          dueDate: data.dueDate ?? null,
          priority: data.priority ?? null,
        })
        .returning();
      const transformed = transformActivity(result[0]);
      return transformed;
    } catch (error) {
      console.error(error);
    }
  },

  async update(id: number, data: CreateActivityInput) {
    try {
      const result = await db
        .update(activities)
        .set({
          title: data.title,
          description: data.description ?? null,
          type: data.type,
          categoryId: data.categoryId ?? null,

          scheduleType: data.scheduleType ?? null,
          targetDays:
            data.targetDays && data.targetDays.length > 0
              ? JSON.stringify(data.targetDays)
              : null,
          reminderTime: data.reminderTime ?? null,

          dueDate: data.dueDate ?? null,
          priority: data.priority ?? null,
          updatedAt: new Date(),
        })
        .where(eq(activities.id, id))
        .returning();
      const transformed = transformActivity(result[0]);
      return transformed;
    } catch (error) {
      console.error(error);
    }
  },

  async delete(id: number) {
    try {
      await db
        .update(activities)
        .set({
          isArchived: true,
          archivedAt: new Date(),
          completedAt: new Date(),
          updatedAt: new Date(),
        })
        .where(eq(activities.id, id));
    } catch (error) {
      console.error(error);
    }
  },

  async completeOneOff(id: number) {
    try {
      await db
        .update(activities)
        .set({
          completedAt: new Date(),
          updatedAt: new Date(),
        })
        .where(eq(activities.id, id));
    } catch (error) {
      console.error(error);
    }
  },

  async unmarkOneOffCompleted(id: number) {
    try {
      await db
        .update(activities)
        .set({
          completedAt: null,
          updatedAt: new Date(),
        })
        .where(eq(activities.id, id));
    } catch (error) {
      console.error(error);
    }
  },

  async getArchived() {
    try {
      const archivedActivities = await db.query.activities.findMany({
        where: or(
          eq(activities.isArchived, true),
          isNotNull(activities.completedAt),
        ),
        with: {
          category: true,
        },
      });
      return archivedActivities.map((activity) => ({
        ...activity,
        targetDays: activity.targetDays
          ? (JSON.parse(activity.targetDays) as number[])
          : null,
      }));
    } catch (error) {
      console.error(error);
    }
  },

  async getCompletedToday() {
    try {
      const { todayStr, now } = getTodayFormated();
      const allActivities = await db.query.activities.findMany({
        where: eq(activities.isArchived, false),
        with: {
          category: true,
        },
      });
      const todayLogs = await db
        .select({ activityId: activityLogs.activityId })
        .from(activityLogs)
        .where(
          and(eq(activityLogs.date, todayStr), eq(activityLogs.status, "done")),
        );
      const completedTodayIds = new Set(todayLogs.map((log) => log.activityId));
      const enriched = allActivities.filter((activity) =>
        completedTodayIds.has(activity.id),
      );
      return enriched.map((row) => ({
        ...row,
        targetDays: row.targetDays
          ? (JSON.parse(row.targetDays) as number[])
          : null,
        isCompletedToday: true,
      }));
    } catch (error) {
      console.error(error);
    }
  },

  async getUpcoming(limit: number = 5) {
    try {
      const { now, todayStr } = getTodayFormated();

      const todayLogs = await db
        .select({ activityId: activityLogs.activityId })
        .from(activityLogs)
        .where(
          and(eq(activityLogs.date, todayStr), eq(activityLogs.status, "done")),
        );
      const completedTodayIds = new Set(todayLogs.map((log) => log.activityId));

      const allActivities = await db.query.activities.findMany({
        where: and(
          eq(activities.isArchived, false),
          isNull(activities.completedAt),
        ),
        with: {
          category: true,
        },
      });

      const enriched = allActivities
        .map((activity) => {
          let nextDueDate: Date;
          let isOverdue = false;

          if (activity.type === "one_off") {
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

            const targetDays = activity.targetDays
              ? (JSON.parse(activity.targetDays) as number[])
              : [];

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
            targetDays: activity.targetDays
              ? (JSON.parse(activity.targetDays) as number[])
              : null,
            nextDueDate,
            isOverdue,
          };
        })
        .filter(
          (a): a is NonNullable<typeof a> =>
            a !== null && a.isOverdue === false,
        );

      enriched.sort((a, b) => {
        if (a.isOverdue !== b.isOverdue) {
          return a.isOverdue ? -1 : 1;
        }
        return a.nextDueDate.getTime() - b.nextDueDate.getTime();
      });
      return enriched.slice(0, limit);
    } catch (error) {
      console.error(error);
    }
  },

  async getMissed(limit: number = 10) {
    try {
      const { now, todayStr } = getTodayFormated();
      const weekAgo = subDays(now, 7);
      const allActivities = await db.query.activities.findMany({
        where: eq(activities.isArchived, false),
        with: {
          category: true,
        },
      });

      const recentLogs = await db
        .select({
          activityId: activityLogs.activityId,
          date: activityLogs.date,
        })
        .from(activityLogs)
        .where(
          and(
            eq(activityLogs.status, "done"),
            gte(activityLogs.date, format(weekAgo, "yyyy-MM-dd")),
            lt(activityLogs.date, format(now, "yyyy-MM-dd")),
          ),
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
            const targetDays = activity.targetDays
              ? (JSON.parse(activity.targetDays) as number[])
              : [];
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
            activity.type === "one_off" &&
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
    } catch (error) {
      console.error(error);
    }
  },

  async getStatistics(activityId: number) {
    const activity = await db.query.activities.findFirst({
      where: eq(activities.id, activityId),
    });
    if (!activity) return null;

    const logs = await db
      .select({
        date: activityLogs.date,
      })
      .from(activityLogs)
      .where(
        and(
          eq(activityLogs.activityId, activityId),
          eq(activityLogs.status, "done"),
        ),
      );

    const completedDates = logs.map((log) => log.date);
    const targetDays = activity?.targetDays
      ? (JSON.parse(activity.targetDays) as number[])
      : [];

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
  },

  async getGlobalStatistics() {
    const { now, todayStr } = getTodayFormated();
    const weekAgo = subDays(now, 7);
    const weekAgoStr = format(weekAgo, "yyyy-MM-dd");

    const activeHabits = await db
      .select()
      .from(activities)
      .where(
        and(eq(activities.isArchived, false), eq(activities.type, "habit")),
      );

    const allLogs = await db
      .select({
        date: activityLogs.date,
        activityId: activityLogs.activityId,
      })
      .from(activityLogs)
      .where(eq(activityLogs.status, "done"));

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

    activeHabits.forEach((habit) => {
      const targetDays = habit.targetDays
        ? (JSON.parse(habit.targetDays) as number[])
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
      activeHabitsCount: activeHabits.length,
      currentActiveStreak,
      bestStreakOverall,
      weeklyCompletionRate,
    };
  },

  async getGarden() {
    const habits = await db.query.activities.findMany({
      where: and(
        eq(activities.isArchived, false),
        eq(activities.type, "habit"),
      ),
    });

    const allLogs = await db
      .select({ activityId: activityLogs.activityId })
      .from(activityLogs)
      .where(eq(activityLogs.status, "done"));

    const countByActivity = new Map<number, number>();
    allLogs.forEach((log) => {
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
  },
};

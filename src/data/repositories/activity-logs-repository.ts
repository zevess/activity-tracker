import { getTodayFormated } from "@/utils/date";
import { format } from "date-fns";
import { and, eq, gte, lt } from "drizzle-orm";
import { Database } from "../db";
import { activityLogs } from "../db/schema";

export class ActivityLogsRepository {
  constructor(private db: Database) {}

  public async getStatus(activityId: number, date: Date) {
    const dateStr = format(date, "yyyy-MM-dd");
    const result = await this.db
      .select({ status: activityLogs.status })
      .from(activityLogs)
      .where(
        and(
          eq(activityLogs.activityId, activityId),
          eq(activityLogs.date, dateStr),
        ),
      )
      .limit(1);
    return result[0]?.status ?? null;
  }

  public async getLogsByActivity(activityId: number) {
    const result = await this.db
      .select()
      .from(activityLogs)
      .where(eq(activityLogs.activityId, activityId))
      .orderBy(activityLogs.date);
    return result;
  }
  public async getDatesLogsByActivity(activityId: number) {
    const logs = await this.db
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
    return logs;
  }

  public async getTodayLogs() {
    const { todayStr, now } = getTodayFormated();
    const result = await this.db
      .select({ activityId: activityLogs.activityId })
      .from(activityLogs)
      .where(
        and(eq(activityLogs.date, todayStr), eq(activityLogs.status, "done")),
      );
    return result;
  }

  public async getRecentLogs(before: Date, now: Date) {
    const recentLogs = await this.db
      .select({
        activityId: activityLogs.activityId,
        date: activityLogs.date,
      })
      .from(activityLogs)
      .where(
        and(
          eq(activityLogs.status, "done"),
          gte(activityLogs.date, format(before, "yyyy-MM-dd")),
          lt(activityLogs.date, format(now, "yyyy-MM-dd")),
        ),
      );
    return recentLogs;
  }

  public async getCompletedActivitiesLogs() {
    const allLogs = await this.db
      .select({
        date: activityLogs.date,
        activityId: activityLogs.activityId,
      })
      .from(activityLogs)
      .where(eq(activityLogs.status, "done"));
    return allLogs;
  }

  public async complete(activityId: number, date: Date = new Date()) {
    const dateStr = format(date, "yyyy-MM-dd");
    const existingLog = await this.getStatus(activityId, date);
    if (existingLog === "done") return null;

    if (existingLog) {
      const result = await this.db
        .update(activityLogs)
        .set({
          status: "done",
          createdAt: new Date(),
        })
        .where(
          and(eq(activityLogs.id, activityId), eq(activityLogs.date, dateStr)),
        )
        .returning();
      return result[0];
    }
    const result = await this.db
      .insert(activityLogs)
      .values({
        activityId,
        date: dateStr,
        status: "done",
      })
      .returning();
    return result[0];
  }

  public async undo(activityId: number, date: Date = new Date()) {
    const dateStr = format(date, "yyyy-MM-dd");
    await this.db
      .delete(activityLogs)
      .where(
        and(eq(activityLogs.id, activityId), eq(activityLogs.date, dateStr)),
      );
  }
}

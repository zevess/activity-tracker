import { transformActivity } from "@/features/activities/lib/transform-activity";
import { and, desc, eq, isNotNull, isNull, or } from "drizzle-orm";
import { Database } from "../db";
import { activities } from "../db/schema";
import {
  CreateActivityInput,
  UpdateActivityInput,
} from "../types/activities.types";

export class ActivityRepository {
  constructor(private db: Database) {}

  public async getAll() {
    const allActivities = await this.db.query.activities.findMany({
      where: eq(activities.isArchived, false),
      with: {
        category: true,
      },
    });
    return allActivities.map((activity) => transformActivity(activity));
  }

  public async getAllUncompleted() {
    const allActivities = await this.db.query.activities.findMany({
      where: and(
        eq(activities.isArchived, false),
        isNull(activities.completedAt),
      ),
      orderBy: [desc(activities.createdAt)],
      with: {
        category: true,
      },
    });
    return allActivities.map((activity) => transformActivity(activity));
  }

  public async getActiveHabits() {
    const activeHabits = await this.db.query.activities.findMany({
      where: and(
        eq(activities.isArchived, false),
        eq(activities.type, "habit"),
        isNull(activities.completedAt),
      ),
      orderBy: [desc(activities.createdAt)],
      with: {
        category: true,
      },
    });
    return activeHabits.map((activity) => transformActivity(activity));
  }

  public async getById(id: number) {
    const result = await this.db.query.activities.findFirst({
      where: eq(activities.id, id),
      with: {
        category: true,
      },
    });
    if (!result) {
      return null;
    }
    const transformed = transformActivity(result);
    return transformed;
  }

  public async getArchived() {
    const archivedActivities = await this.db.query.activities.findMany({
      where: or(
        eq(activities.isArchived, true),
        isNotNull(activities.completedAt),
      ),
      with: {
        category: true,
      },
    });
    return archivedActivities.map((activity) => transformActivity(activity));
  }

  public async create(data: CreateActivityInput) {
    const result = await this.db
      .insert(activities)
      .values({
        ...data,
        targetDays:
          data.targetDays && data.targetDays.length > 0
            ? JSON.stringify(data.targetDays)
            : null,
      })
      .returning();
    const transformed = transformActivity(result[0]);
    return transformed;
  }

  public async update(id: number, data: UpdateActivityInput) {
    const result = await this.db
      .update(activities)
      .set({
        ...data,
        targetDays:
          data.targetDays && data.targetDays.length > 0
            ? JSON.stringify(data.targetDays)
            : null,
        updatedAt: new Date(),
      })
      .where(eq(activities.id, id))
      .returning();
    const transformed = transformActivity(result[0]);
    return transformed;
  }

  public async completeTask(id: number) {
    await this.db
      .update(activities)
      .set({
        completedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(activities.id, id));
  }

  public async unmarkCompletedTask(id: number) {
    await this.db
      .update(activities)
      .set({
        completedAt: null,
        updatedAt: new Date(),
      })
      .where(eq(activities.id, id));
  }

  public async delete(id: number) {
    return await this.db
      .update(activities)
      .set({
        isArchived: true,
        archivedAt: new Date(),
        completedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(activities.id, id));
  }
}

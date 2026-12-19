import { eq } from "drizzle-orm";
import { Database } from "../db";
import { settings } from "../db/schema";
import { UpdateSettingsInput } from "../types/settings.types";

export class SettingsRepository {
  constructor(private db: Database) {}

  public async getAll() {
    const result = await this.db.select().from(settings).limit(1);
    if (result.length === 0) {
      const [newSettings] = await this.db
        .insert(settings)
        .values({ name: "", groupActivities: false })
        .returning();
      return newSettings;
    }
    return result[0];
  }

  public async update(data: UpdateSettingsInput) {
    const currentSettings = await this.getAll();
    const [updated] = await this.db
      .update(settings)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(settings.id, currentSettings.id))
      .returning();
    return updated;
  }

  public async resetSettings() {
    const currentSettings = await this.getAll();
    const [reset] = await this.db
      .update(settings)
      .set({
        groupActivities: true,
      })
      .where(eq(settings.id, currentSettings.id))
      .returning();
    return reset;
  }
}

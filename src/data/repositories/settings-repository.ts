import { eq } from "drizzle-orm";
import { db } from "../db";
import { settings } from "../db/schema";
import { UpdateSettingsInput } from "../types/settings.types";

export const settingsRepository = {
  async getSettings() {
    const result = await db.select().from(settings).limit(1);
    if (result.length === 0) {
      const [newSettings] = await db
        .insert(settings)
        .values({ name: "", groupActivities: false })
        .returning();
      return newSettings;
    }
    return result[0];
  },

  async updateSettings(data: UpdateSettingsInput) {
    const currentSettings = await this.getSettings();
    const [updated] = await db
      .update(settings)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(settings.id, currentSettings.id))
      .returning();
    return updated;
  },

  async resetSettings() {
    const currentSettings = await this.getSettings();
    const [reset] = await db
      .update(settings)
      .set({
        groupActivities: true,
      })
      .where(eq(settings.id, currentSettings.id))
      .returning();
    return reset;
  },
};

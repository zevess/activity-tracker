import { desc, eq } from "drizzle-orm";
import { db } from "../db";
import { categories } from "../db/schema";

export const categoryRepository = {
  async getAllCategories() {
    return db.select().from(categories).orderBy(desc(categories));
  },
  async getById(id: number) {
    const result = await db
      .select()
      .from(categories)
      .where(eq(categories.id, id))
      .limit(1);
    return result[0] ?? null;
  },
};

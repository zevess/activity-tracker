import { desc, eq } from "drizzle-orm";
import { Database } from "../db";
import { categories } from "../db/schema";

export class CategoryRepository {
  constructor(private db: Database) {}

  public async getAll() {
    return this.db.select().from(categories).orderBy(desc(categories));
  }

  public async getById(id: number) {
    const result = await this.db
      .select()
      .from(categories)
      .where(eq(categories.id, id))
      .limit(1);
    return result[0] ?? null;
  }
}

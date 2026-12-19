import { db } from "../db";
import { CategoryRepository } from "../repositories/category-repository";

class CategoryService {
  constructor(private categoryRepository: CategoryRepository) {}

  public async getCategories() {
    return await this.categoryRepository.getAll();
  }
}

const categoryRepository = new CategoryRepository(db);
export const categoryService = new CategoryService(categoryRepository);

import { db } from "../db";
import { SettingsRepository } from "../repositories/settings-repository";
import { UpdateSettingsInput } from "../types/settings.types";

class SettingsService {
  constructor(private settingsRepository: SettingsRepository) {}

  public async getSettings() {
    return await this.settingsRepository.getAll();
  }

  public async updateSettings(data: UpdateSettingsInput) {
    return await this.settingsRepository.update(data);
  }
}

const settingsRepository = new SettingsRepository(db);
export const settingsService = new SettingsService(settingsRepository);

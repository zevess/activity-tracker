import { db } from "../db";
import { ActivityLogsRepository } from "../repositories/activity-logs-repository";

class ActivityLogsService {
  constructor(private activityLogsRepository: ActivityLogsRepository) {}

  public async getStatus(id: number, date: Date) {
    return await this.activityLogsRepository.getStatus(id, date);
  }

  public async complete(id: number, date: Date) {
    return await this.activityLogsRepository.complete(id, date);
  }
}

const activityLogsRepository = new ActivityLogsRepository(db);
export const activityLogsService = new ActivityLogsService(
  activityLogsRepository,
);

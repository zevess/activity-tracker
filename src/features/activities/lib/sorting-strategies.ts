import { Activity } from "@/data/types/activities.types";

export interface SortStrategy {
  sort(activities: Activity[]): Activity[];
  name: string;
}

export class SortContext {
  private strategy: SortStrategy;

  constructor(strategy: SortStrategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: SortStrategy) {
    this.strategy = strategy;
  }

  sort(activities: Activity[]): Activity[] {
    return this.strategy.sort(activities);
  }

  getStrategyName(): string {
    return this.strategy.name;
  }
}

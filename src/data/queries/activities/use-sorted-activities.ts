import { Activity } from "@/data/types/activities.types";
import {
  ShellSortByCategoryStrategy,
  ShellSortByDateStrategy,
  ShellSortByNameStrategy,
  ShellSortByTypeStrategy,
} from "@/features/activities/lib/shell-sort-strategy";
import {
  SortContext,
  SortStrategy,
} from "@/features/activities/lib/sorting-strategies";
import { useMemo, useState } from "react";
import { useGetSettings } from "../settings/use-get-settings";

export function useSortedActivities(activities: Activity[] | undefined) {
  const { settings } = useGetSettings();
  const [sortStrategy, setSortStrategy] = useState<SortStrategy>(
    new ShellSortByDateStrategy(),
  );

  const sortedActivities = useMemo(() => {
    if (!activities) return [];

    const context = new SortContext(sortStrategy);
    return context.sort(activities);
  }, [activities, sortStrategy]);

  const strategies = [
    new ShellSortByDateStrategy(),
    new ShellSortByNameStrategy(),
    new ShellSortByCategoryStrategy(),
  ];

  if (settings?.groupActivities === true) {
    strategies.push(new ShellSortByTypeStrategy());
  }

  return {
    sortedActivities,
    sortStrategy,
    setSortStrategy,
    strategies,
  };
}

import { Activity } from "@/data/types/activities.types";
import { SortStrategy } from "./sorting-strategies";

export class ShellSortByDateStrategy implements SortStrategy {
  name = "По дате создания (сначала новые)";

  sort(activities: Activity[]): Activity[] {
    const arr = [...activities];
    const n = arr.length;

    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
      for (let i = gap; i < n; i++) {
        const temp = arr[i];
        let j = i;

        while (
          j >= gap &&
          new Date(arr[j - gap].createdAt).getTime() <
            new Date(temp.createdAt).getTime()
        ) {
          arr[j] = arr[j - gap];
          j -= gap;
        }
        arr[j] = temp;
      }
    }
    return arr;
  }
}

export class ShellSortByNameStrategy implements SortStrategy {
  name = "По названию (А-Я)";

  sort(activities: Activity[]): Activity[] {
    const arr = [...activities];
    const n = arr.length;

    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
      for (let i = gap; i < n; i++) {
        const temp = arr[i];
        let j = i;

        while (j >= gap && arr[j - gap].title.localeCompare(temp.title) > 0) {
          arr[j] = arr[j - gap];
          j -= gap;
        }
        arr[j] = temp;
      }
    }
    return arr;
  }
}

export class ShellSortByCategoryStrategy implements SortStrategy {
  name = "По категории";

  sort(activities: Activity[]): Activity[] {
    const arr = [...activities];
    const n = arr.length;

    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
      for (let i = gap; i < n; i++) {
        const temp = arr[i];
        let j = i;

        const prevId = arr[j - gap].categoryId ?? -1;
        const tempId = temp.categoryId ?? -1;

        while (j >= gap && prevId > tempId) {
          arr[j] = arr[j - gap];
          j -= gap;
        }
        arr[j] = temp;
      }
    }
    return arr;
  }
}

export class ShellSortByTypeStrategy implements SortStrategy {
  name = "По типу (привычки -> активности)";

  sort(activities: Activity[]): Activity[] {
    const arr = [...activities];
    const n = arr.length;

    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
      for (let i = gap; i < n; i++) {
        const temp = arr[i];
        let j = i;

        while (j >= gap && arr[j - gap].type.localeCompare(temp.type) > 0) {
          arr[j] = arr[j - gap];
          j -= gap;
        }
        arr[j] = temp;
      }
    }
    return arr;
  }
}

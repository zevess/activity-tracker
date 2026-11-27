export type TreeStage = 1 | 2 | 3 | 4;

export type TreeInfo = {
  stage: TreeStage;
  label: string;
  currentXP: number;
  nextLevelXP: number | null;
  progressPercent: number;
  imageName: string;
};

export function calculateTreeGrowth(totalCompletions: number): TreeInfo {
  const LEVEL_2_THRESHOLD = 15;
  const LEVEL_3_THRESHOLD = 30;
  const LEVEL_4_THRESHOLD = 50;

  if (totalCompletions < LEVEL_2_THRESHOLD) {
    return {
      stage: 1,
      label: totalCompletions === 0 ? "Посажено" : "Семечко",
      currentXP: totalCompletions,
      nextLevelXP: LEVEL_2_THRESHOLD,
      progressPercent: (totalCompletions / LEVEL_2_THRESHOLD) * 100,
      imageName: "treeStage1",
    };
  }

  if (totalCompletions < LEVEL_3_THRESHOLD) {
    return {
      stage: 2,
      label: "Росток",
      currentXP: totalCompletions,
      nextLevelXP: LEVEL_3_THRESHOLD,
      progressPercent:
        ((totalCompletions - LEVEL_2_THRESHOLD) /
          (LEVEL_3_THRESHOLD - LEVEL_2_THRESHOLD)) *
        100,
      imageName: "treeStage2",
    };
  }

  if (totalCompletions < LEVEL_4_THRESHOLD) {
    return {
      stage: 3,
      label: "Крепкое деревце",
      currentXP: totalCompletions,
      nextLevelXP: LEVEL_4_THRESHOLD,
      progressPercent:
        ((totalCompletions - LEVEL_3_THRESHOLD) /
          (LEVEL_4_THRESHOLD - LEVEL_3_THRESHOLD)) *
        100,
      imageName: "treeStage3",
    };
  }
  return {
    stage: 4,
    label: "Взрослое дерево",
    currentXP: totalCompletions,
    nextLevelXP: null,
    progressPercent: 100,
    imageName: "treeStage4",
  };
}

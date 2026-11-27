import { AppText } from "@/components/ui/app-text";
import { treesImages } from "@/constants/images";
import { useAppTheme } from "@/theme/theme-provider";
import { Image, View } from "react-native";
import { calculateTreeGrowth } from "../lib/tree-growth";

export function GardenTree({ totalCompletions }: { totalCompletions: number }) {
  const { colors, radius, spacing } = useAppTheme();
  const treeInfo = calculateTreeGrowth(totalCompletions);
  const image = treesImages[treeInfo.imageName as keyof typeof treesImages];
  return (
    <View
      style={{
        alignItems: "center",
        gap: spacing.lg,
      }}
    >
      <View style={{ width: "100%", aspectRatio: 1, alignItems: "center" }}>
        <Image
          style={{
            aspectRatio: 1,
            width: "100%",
            height: "100%",
          }}
          resizeMode="cover"
          source={image}
        />
      </View>

      <View style={{ width: "100%", gap: spacing.xs }}>
        <AppText variant="body" tone="muted">
          Прогресс:
        </AppText>
        <View
          style={{
            height: 4,
            backgroundColor: colors.border,
            borderRadius: 2,
            overflow: "hidden",
          }}
        >
          <View
            style={{
              height: "100%",
              width: `${Math.min(treeInfo.progressPercent, 100)}%`,
              backgroundColor: colors.accent,
              borderRadius: 2,
            }}
          />
        </View>

        {treeInfo.nextLevelXP !== null && (
          <>
            <AppText variant="body" tone="muted">
              {treeInfo.currentXP} / {treeInfo.nextLevelXP ?? "MAX"} XP
            </AppText>

            <AppText variant="body">
              Осталось{" "}
              <AppText variant="body" style={{ fontWeight: "800" }}>
                {treeInfo.nextLevelXP - treeInfo.currentXP}
              </AppText>{" "}
              выполнений для перехода на следующий уровень
            </AppText>
          </>
        )}
        {treeInfo.nextLevelXP === null && (
          <AppText variant="body">Ваше дерево выросло!</AppText>
        )}
      </View>
    </View>
  );
}

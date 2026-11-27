import { AppText } from "@/components/ui/app-text";
import { Card } from "@/components/ui/card";
import { treesImages } from "@/constants/images";
import { GardenActivity } from "@/data/types/activities.types";
import { useAppTheme } from "@/theme/theme-provider";
import { useRouter } from "expo-router";
import { Image, View } from "react-native";
import { calculateTreeGrowth } from "../lib/tree-growth";

type GardenTreeCardProps = {
  onPress?: () => void;
  title?: string;
  subtitle?: string;
  activity: GardenActivity;
};

export function GardenTreeCard({
  onPress,
  title,
  subtitle,
  activity,
}: GardenTreeCardProps) {
  const router = useRouter();
  const { colors, radius, spacing } = useAppTheme();
  const treeInfo = calculateTreeGrowth(activity.totalCompletions);
  const image = treesImages[treeInfo.imageName as keyof typeof treesImages];
  return (
    <Card
      onPress={() =>
        router.navigate({
          pathname: "/activity/[id]",
          params: { id: activity.id },
        })
      }
      style={{
        aspectRatio: 1,
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
        padding: spacing.sm,
        gap: spacing.xs,
      }}
    >
      <Image
        source={image}
        style={{
          width: "70%",
          height: "70%",
        }}
        resizeMode="cover"
      />

      <View style={{ width: "100%", gap: spacing.xs }}>
        <AppText
          variant="caption"
          style={{ fontWeight: "600", textAlign: "center" }}
          numberOfLines={1}
        >
          {activity.title}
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

        <AppText
          variant="caption"
          tone="muted"
          style={{ textAlign: "center", fontSize: 10 }}
        >
          {treeInfo.nextLevelXP !== null
            ? `${treeInfo.currentXP} / ${treeInfo.nextLevelXP} XP`
            : "MAX"}
        </AppText>
      </View>
    </Card>
  );
}

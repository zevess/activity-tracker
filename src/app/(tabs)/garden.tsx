import { EmptyScreenMessage } from "@/components/ui/empty-screen-message";
import { ScreenTitle } from "@/components/ui/screen-title";
import { StatusMessage } from "@/components/ui/status-message";
import { useGetGarden } from "@/data/queries/activities/use-get-garden";
import { GardenTreeCard } from "@/features/garden/ui/garden-tree-card";
import { useScreenStyles } from "@/hooks/use-screen-styles";
import { useAppTheme } from "@/theme/theme-provider";
import { FlatList, View } from "react-native";

export default function GardenScreen() {
  const { spacing, colors } = useAppTheme();
  const { baseContentStyles, containerStyles } = useScreenStyles(
    undefined,
    true,
  );

  const { garden, isGardenError, isGardenLoading, isGardenSuccess } =
    useGetGarden();

  if (isGardenError) return <StatusMessage text="Ошибка при получении сада" />;

  if (isGardenLoading) return <StatusMessage isLoading />;

  if (!garden || garden.length === 0) {
    return (
      <View style={baseContentStyles}>
        <ScreenTitle title="Сад" />
        <EmptyScreenMessage
          icon="leaf-outline"
          title="Ваш сад пуст"
          body="Создайте привычку, чтобы вырастить своё дерево 🌱"
        />
      </View>
    );
  }

  return (
    <FlatList
      data={garden}
      keyExtractor={(item) => String(item.id)}
      numColumns={2}
      contentContainerStyle={baseContentStyles}
      columnWrapperStyle={{ gap: spacing.md }}
      ListHeaderComponent={
        <ScreenTitle style={{ paddingBottom: spacing.xs }} title="Сад" />
      }
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => (
        <View style={{ flex: 1, maxWidth: "50%" }}>
          <GardenTreeCard
            activity={item}
            title={item.title}
            onPress={() => console.log(item.title)}
          />
        </View>
      )}
    />
  );
}

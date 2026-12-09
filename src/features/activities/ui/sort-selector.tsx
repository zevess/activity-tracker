import { AppText } from "@/components/ui/app-text";
import { useAppTheme } from "@/theme/theme-provider";
import { Pressable, View } from "react-native";
import { SortStrategy } from "../lib/sorting-strategies";

type SortSelectorProps = {
  currentStrategy: SortStrategy;
  strategies: SortStrategy[];
  onStrategyChange: (strategy: SortStrategy) => void;
};

export function SortSelector({
  currentStrategy,
  strategies,
  onStrategyChange,
}: SortSelectorProps) {
  const { colors, spacing, radius } = useAppTheme();

  return (
    <View style={{ gap: spacing.sm }}>
      <AppText variant="subtitle" tone="muted">
        Сортировка:
      </AppText>
      <View style={{ gap: spacing.sm }}>
        {strategies.map((strategy) => {
          const isActive = strategy.name === currentStrategy.name;

          return (
            <Pressable
              key={strategy.name}
              onPress={() => onStrategyChange(strategy)}
              style={{
                padding: spacing.md,
                borderRadius: radius.md,
                backgroundColor: isActive ? colors.accent : colors.surface,
                borderWidth: 1,
                borderColor: isActive ? colors.accent : colors.border,
              }}
            >
              <AppText
                variant="body"
                style={{
                  color: isActive ? "white" : colors.text,
                  fontWeight: "600",
                }}
              >
                {strategy.name}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

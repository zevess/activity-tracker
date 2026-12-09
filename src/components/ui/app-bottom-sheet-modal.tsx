import { useAppTheme } from "@/theme/theme-provider";
import {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetModal,
  BottomSheetView,
} from "@gorhom/bottom-sheet";

import { useCallback } from "react";
import { StyleProp, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface AppBottomSheetModalProps {
  sheetRef: React.RefObject<BottomSheetModal | null>;
  children: React.ReactNode;
  snapPoints?: (string | number)[];
  contentContainerStyle?: StyleProp<ViewStyle>;
}

export function AppBottomSheetModal({
  sheetRef,
  children,
  snapPoints,
  contentContainerStyle,
}: AppBottomSheetModalProps) {
  const { spacing, colors } = useAppTheme();
  const insets = useSafeAreaInsets();

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        pressBehavior="close"
      />
    ),
    [],
  );

  return (
    <BottomSheetModal
      ref={sheetRef}
      snapPoints={snapPoints}
      enableDynamicSizing={!snapPoints}
      enablePanDownToClose
      topInset={insets.top}
      bottomInset={insets.bottom}
      backdropComponent={renderBackdrop}
      backgroundStyle={{
        backgroundColor: colors.backgroundHigh,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
      }}
      handleIndicatorStyle={{
        backgroundColor: colors.primary,
      }}
    >
      <BottomSheetView
        style={[
          {
            padding: spacing.lg,
          },
          contentContainerStyle,
        ]}
      >
        {children}
      </BottomSheetView>
    </BottomSheetModal>
  );
}

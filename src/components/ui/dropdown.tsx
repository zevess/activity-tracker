import { useAppTheme } from "@/theme/theme-provider";
import { ComponentRef, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Modal,
  Pressable,
  StyleProp,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { AppText } from "./app-text";

export type DropdownOption<T> = {
  label: string;
  value: T;
};

type DropdownProps<T> = {
  data: DropdownOption<T>[];
  value?: T;
  onSelect?: (item: T) => void;
  placeholder?: string;
  style?: StyleProp<ViewStyle>;
  menuWidth?: number;
};

export function Dropdown<T extends string | number | boolean>({
  data,
  value,
  onSelect,
  placeholder = "Выберите опцию",
  style,
  menuWidth = 200,
}: DropdownProps<T>) {
  const { spacing, colors, radius } = useAppTheme();
  const [visible, setVisible] = useState(false);
  const [internalValue, setInternalValue] = useState<T | undefined>(undefined);
  const [dropdownPosition, setDropdownPosition] = useState({
    top: 0,
    right: 0,
    width: 0,
  });

  const triggerRef = useRef<ComponentRef<typeof View>>(null);
  const selectedValue = value !== undefined ? value : internalValue;

  const selectedOption = data.find((item) => item.value === selectedValue);

  const openDropdown = () => {
    triggerRef.current?.measureInWindow((x, y, width, height) => {
      const screenWidth = Dimensions.get("window").width;
      setDropdownPosition({
        top: y + height + 6,
        right: screenWidth - (x + width),
        width: Math.max(width, menuWidth),
      });
      setVisible(true);
    });
  };

  const handleSelect = (option: DropdownOption<T>) => {
    setInternalValue(option.value);
    onSelect?.(option.value);
    setVisible(false);
  };

  return (
    <View ref={triggerRef} collapsable={false} style={style}>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={openDropdown}
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "flex-end",
          paddingVertical: spacing.xs,
          paddingHorizontal: spacing.sm,
          minWidth: 110,
        }}
      >
        <AppText
          variant="subtitle"
          tone={visible ? "default" : "muted"}
          numberOfLines={1}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </AppText>
      </TouchableOpacity>

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <Pressable style={{ flex: 1 }} onPress={() => setVisible(false)}>
          <View
            style={{
              position: "absolute",
              top: dropdownPosition.top,
              right: dropdownPosition.right,
              width: dropdownPosition.width,
              maxHeight: 240,
              backgroundColor: colors.surface,
              borderRadius: radius.md,
              borderWidth: 1,
              borderColor: colors.border,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.15,
              shadowRadius: 8,
              elevation: 6,
              overflow: "hidden",
            }}
          >
            <FlatList
              data={data}
              keyExtractor={(item, index) => `${item}-${index}`}
              renderItem={({ item }) => {
                const isSelected = item.value === selectedValue;
                return (
                  <TouchableOpacity
                    onPress={() => handleSelect(item)}
                    style={{
                      paddingVertical: spacing.md,
                      paddingHorizontal: spacing.lg,
                      backgroundColor: isSelected
                        ? colors.border
                        : "transparent",
                    }}
                  >
                    <AppText variant="subtitle">{item.label}</AppText>
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

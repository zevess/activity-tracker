import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUpdateSettings } from "@/data/queries/settings/use-update-settings";
import { useState } from "react";
import { StyleProp, View, ViewStyle } from "react-native";

type UserSettingsFormProps = {
  userName?: string | null;
  onSuccess?: () => void;
  style?: StyleProp<ViewStyle>;
};

export function UserSettingsForm({
  onSuccess,
  userName,
  style,
}: UserSettingsFormProps) {
  const [name, setName] = useState<string>(userName || "");
  const { updateSettings } = useUpdateSettings();

  function handlePress() {
    if (name) {
      updateSettings(
        {
          name,
        },
        {
          onSuccess,
        },
      );
    }
  }
  return (
    <>
      <View style={style}>
        <Input
          label="Имя"
          size="lg"
          value={name}
          onChangeText={setName}
          placeholder="Как к вам обращаться?"
        />
      </View>
      <Button disabled={!name} onPress={handlePress} label="Сохранить" />
    </>
  );
}

import { ColorName, colors, ThemeMode } from "@/theme/colors";

export function getThemeColor(color: string, theme: ThemeMode) {
  const pallete = colors[theme];

  if (color && color in pallete) {
    return pallete[color as ColorName];
  }

  return pallete.default;
}

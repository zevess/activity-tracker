import { Screen } from "@/components/ui/screen";
import { ScreenTitle } from "@/components/ui/screen-title";
import { useGetSettings } from "@/data/queries/settings/use-get-settings";
import { ActivitiesSections } from "@/features/activities/ui/activities-sections";
import { getTimeOfDay } from "@/utils/get-time-of-day";

export default function HomeScreen() {
  const { settings } = useGetSettings();
  const timeOfDay = getTimeOfDay();

  return (
    <Screen>
      <ScreenTitle title={`${timeOfDay}, ${settings?.name}`} />
      <ActivitiesSections />
    </Screen>
  );
}

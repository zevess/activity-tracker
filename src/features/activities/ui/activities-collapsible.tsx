import { AppText } from "@/components/ui/app-text";
import { Collapsible } from "@/components/ui/collapsible";
import { Activity } from "@/data/types/activities.types";
import { ActivityCard } from "./activity-card";
import { MissedActivities } from "./missed-activities";

type ActivitiesCollapsibleProps = {
  activities: Activity[];
  title: string;
  emptyTitle: string;
  defaultOpen?: boolean;
  isMissed?: boolean;
};

export function ActivitiesCollapsible({
  activities,
  title,
  emptyTitle,
  defaultOpen = false,
  isMissed,
}: ActivitiesCollapsibleProps) {
  return (
    <Collapsible title={title} defaultOpen={defaultOpen}>
      {activities && activities.length > 0 ? (
        isMissed ? (
          <MissedActivities missedActivities={activities} />
        ) : (
          activities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))
        )
      ) : (
        <AppText
          variant="subtitle"
          tone="muted"
          style={{ textAlign: "center" }}
        >
          {emptyTitle}
        </AppText>
      )}
    </Collapsible>
  );
}

import { Activity, Status } from "@/data/types/activities.types";
import { getISODay } from "date-fns";
import { getFormatedStatus } from "./get-formated-status";

export type ActivityCompletionStatusParams = {
  activity?: Activity | null;
  activityStatus: Status | undefined;
  date: Date;
};

export function activityCompletionStatus({
  activity,
  activityStatus,
  date,
}: ActivityCompletionStatusParams) {
  const isoDayNumber = getISODay(date);

  const status = getFormatedStatus(activityStatus);
  const isScheduledToday = activity?.targetDays?.includes(isoDayNumber);
  const isCompleted = status?.value === "done" || activity?.completedAt;
  const isArchived = activity?.isArchived;

  const shouldShowCompleteButton =
    (activity?.type === "habit" && isScheduledToday && !isCompleted) ||
    (activity?.type === "one_off" && !isCompleted);
  const shouldShowCompletedMessage = isCompleted && !isArchived;
  const shouldShowNotScheduledMessage =
    activity?.type === "habit" && !isScheduledToday && !isArchived;
  const shouldShowArchivedMessage = isArchived;

  return {
    shouldShowArchivedMessage,
    shouldShowCompletedMessage,
    shouldShowCompleteButton,
    shouldShowNotScheduledMessage,
  };
}

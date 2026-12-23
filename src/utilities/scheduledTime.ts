import { assignTimezone, unassignTimezone } from '@/utilities/timezone'

export function combineDateAndTime(date: Date, time: Date): Date {
  const dateInTimezone = assignTimezone(date)
  const scheduledTime = assignTimezone(time)
  const scheduledDate = new Date(dateInTimezone)

  scheduledDate.setHours(scheduledTime.getHours(), scheduledTime.getMinutes(), 0, 0)

  return unassignTimezone(scheduledDate)
}

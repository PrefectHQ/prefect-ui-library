import { formatInTimeZone, fromZonedTime } from 'date-fns-tz'
import { afterEach, describe, expect, it } from 'vitest'
import { combineDateAndTime } from '@/utilities/scheduledTime'
import { selectedTimezone } from '@/utilities/timezone'

describe('combineDateAndTime', () => {
  afterEach(() => {
    selectedTimezone.value = null
  })

  it('combines the chosen date and time in the active timezone', () => {
    const timezone = 'America/New_York'
    selectedTimezone.value = timezone

    const date = fromZonedTime(new Date(2025, 0, 15), timezone)
    const time = fromZonedTime(new Date(2025, 0, 1, 16, 45), timezone)

    const result = combineDateAndTime(date, time)

    expect(formatInTimeZone(result, timezone, 'yyyy-MM-dd HH:mm')).toBe('2025-01-15 16:45')
    expect(formatInTimeZone(date, timezone, 'yyyy-MM-dd HH:mm')).toBe('2025-01-15 00:00')
    expect(formatInTimeZone(time, timezone, 'yyyy-MM-dd HH:mm')).toBe('2025-01-01 16:45')
  })

  it('uses the browser timezone when no timezone is selected', () => {
    const date = new Date(2025, 0, 15, 0, 0)
    const time = new Date(2025, 0, 1, 16, 45)

    const result = combineDateAndTime(date, time)

    expect(result.getFullYear()).toBe(2025)
    expect(result.getMonth()).toBe(0)
    expect(result.getDate()).toBe(15)
    expect(result.getHours()).toBe(16)
    expect(result.getMinutes()).toBe(45)
  })
})

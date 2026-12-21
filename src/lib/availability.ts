import { useSyncExternalStore } from 'react'

// Per client email 21 Dec 2026: from 24 December, listings flagged with
// `holidayHold` show as available from 21 January 2027 instead of now.
// The switch happens by date, so no deploy is needed on the 24th.
export const HOLIDAY_HOLD = {
  startsOn: '2026-12-24',
  availableFrom: '2027-01-21',
}

interface Availability {
  availableFrom?: string // ISO date
  holidayHold?: boolean
}

/**
 * The upcoming availability date to show on `today` (YYYY-MM-DD), or undefined
 * when there is none or it has already passed.
 */
export function getUpcomingDate(
  { availableFrom, holidayHold }: Availability,
  today: string
): string | undefined {
  const date =
    holidayHold && today >= HOLIDAY_HOLD.startsOn
      ? HOLIDAY_HOLD.availableFrom
      : availableFrom
  return date && date > today ? date : undefined
}

export function formatDate(
  isoDate: string,
  month: 'short' | 'long' = 'long'
): string {
  return new Date(isoDate).toLocaleDateString('en-AU', {
    day: 'numeric',
    month,
    year: 'numeric',
    timeZone: 'UTC', // ISO dates parse as UTC midnight
  })
}

const melbourneToday = () =>
  new Date().toLocaleDateString('en-CA', { timeZone: 'Australia/Melbourne' })
const noSubscription = () => () => {}

/**
 * Today's date in Melbourne. Empty while server rendering and hydrating, so
 * statically built pages never disagree with the browser.
 */
export function useMelbourneToday(): string {
  return useSyncExternalStore(noSubscription, melbourneToday, () => '')
}

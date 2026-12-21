'use client'

import {
  formatDate,
  getUpcomingDate,
  useMelbourneToday,
} from '@/lib/availability'

interface AvailableDateProps {
  availableFrom?: string
  holidayHold?: boolean
}

/** "Available from <date>" while a date is upcoming, otherwise nothing. */
export function AvailableDate(props: AvailableDateProps) {
  const upcomingDate = getUpcomingDate(props, useMelbourneToday())
  if (!upcomingDate) return null

  return (
    <p className="text-sm font-semibold text-green-700">
      Available from {formatDate(upcomingDate)}
    </p>
  )
}

/** Time-of-day + season greetings (Africa/Lagos / WAT) */

const TZ = 'Africa/Lagos'

function lagosParts(date = new Date()) {
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ,
    hour: 'numeric',
    hour12: false,
    month: 'numeric',
    day: 'numeric',
  })
  const parts = fmt.formatToParts(date)
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 12)
  const month = Number(parts.find((p) => p.type === 'month')?.value ?? 1)
  const day = Number(parts.find((p) => p.type === 'day')?.value ?? 1)
  return { hour, month, day }
}

export type DayPart = 'morning' | 'afternoon' | 'evening' | 'night'

export function dayPart(date = new Date()): DayPart {
  const { hour } = lagosParts(date)
  if (hour >= 5 && hour < 12) return 'morning'
  if (hour >= 12 && hour < 17) return 'afternoon'
  if (hour >= 17 && hour < 21) return 'evening'
  return 'night'
}

export function timeGreeting(date = new Date()): string {
  switch (dayPart(date)) {
    case 'morning':
      return 'Good morning'
    case 'afternoon':
      return 'Good afternoon'
    case 'evening':
      return 'Good evening'
    default:
      return 'Hello'
  }
}

/** Nigeria-flavoured season / calendar note (optional short line) */
export function seasonNote(date = new Date()): string | null {
  const { month, day } = lagosParts(date)

  // Fixed festive windows
  if (month === 12 && day >= 20) return 'Season’s greetings — wrap the year with clear ₦ orders.'
  if (month === 1 && day <= 7) return 'Happy New Year — start small, track real delivery.'
  if (month === 10 && day >= 28) return 'Independence season — push local campaigns with proof.'
  if (month === 4 && day >= 18 && day <= 22) return 'Holiday period — keep budgets tight and proofs clear.'
  if (month === 12 && day >= 1 && day < 20) return 'December rush — real people still need time to deliver.'

  // Climate-style seasons (broad, not weather API)
  // Approx: rainy peak ~May–Sep; dry ~Nov–Mar; transition Apr/Oct
  if (month >= 5 && month <= 9) {
    return 'Rainy-season pace — plan delivery windows, not overnight fills.'
  }
  if (month === 11 || month <= 3) {
    return 'Dry-season focus — good time for steady Earn activity.'
  }
  if (month === 4 || month === 10) {
    return 'Season change — keep packages clear so earners know the job.'
  }
  return null
}

export type GreetingName = { username?: string | null; full_name?: string | null }

/** e.g. "Good morning, Ada" or "Good evening @ada" */
export function personalGreeting(name?: GreetingName | null, date = new Date()): string {
  const base = timeGreeting(date)
  const u = name?.username?.trim()
  const full = name?.full_name?.trim()
  if (u) return `${base}, @${u.replace(/^@/, '')}`
  if (full) {
    const first = full.split(/\s+/)[0]
    return `${base}, ${first}`
  }
  return base
}

export function greetingSubtitle(name?: GreetingName | null, date = new Date()): string {
  const note = seasonNote(date)
  if (note) return note
  switch (dayPart(date)) {
    case 'morning':
      return 'Fresh start — check Earn jobs or place a clear Buy order.'
    case 'afternoon':
      return 'Midday is good for proofs and small ₦ budgets.'
    case 'evening':
      return 'Evening check-in — review orders and balance.'
    default:
      return 'Rest when you can — queues still move with real people.'
  }
}

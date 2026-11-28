// Dates from the API are midnight UTC, so format them in UTC to avoid showing the wrong day
export const formatDate = (date) =>
  date ? new Date(date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', timeZone: 'UTC' }) : ''

export const todayString = () => new Date().toISOString().slice(0, 10)

export const countNights = (from, to) => {
  if (!from || !to) return 0
  const days = (new Date(to) - new Date(from)) / 86400000
  return days > 0 ? Math.round(days) : 0
}

export const filterLabel = 'Filter trace events'
export const filterPlaceholder = 'Filter events, workers, or source URLs'

export const matchingEvents = (count: number): string => `${count.toLocaleString()} matching events`

export const omittedEvents = (count: number): string =>
  `${count.toLocaleString()} metadata or unsupported events were omitted.`

export const visibleEvents = (visibleCount: number, matchingCount: number): string =>
  `Showing the first ${visibleCount.toLocaleString()} events. ${matchingCount.toLocaleString()} events match the current filter.`

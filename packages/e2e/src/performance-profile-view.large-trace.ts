import type { Test } from '@lvce-editor/test-with-playwright'
import { openTrace } from './_performanceProfileTestUtils.ts'

export const name = 'performance-profile-view.large-trace'

export const test: Test = async ({ expect, FileSystem, Locator, Main, Workspace }) => {
  const events = Array.from({ length: 6000 }, (_, index) => ({
    dur: 100,
    name: `worker event ${index}`,
    ph: 'X',
    ts: index * 1000,
  }))
  await openTrace({ FileSystem, Main, Workspace }, 'large-trace', JSON.stringify({ traceEvents: events }))
  const performanceProfileEvent = Locator('.PerformanceProfileEvent')
  await expect(performanceProfileEvent).toHaveCount(5000)
  const performanceProfileNotice = Locator('.PerformanceProfileNotice')
  await expect(performanceProfileNotice).toContainText('first 5,000 events')
}

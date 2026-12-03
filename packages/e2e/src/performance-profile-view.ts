import type { Test } from '@lvce-editor/test-with-playwright'
import { openTrace } from './_performanceProfileTestUtils.ts'

export const name = 'performance-profile-view'

export const test: Test = async ({ expect, FileSystem, Locator, Main, Workspace }) => {
  await openTrace(
    { FileSystem, Main, Workspace },
    'eslint-worker',
    JSON.stringify({
      traceEvents: [
        { args: { name: 'LVCE Editor' }, name: 'process_name', ph: 'M', pid: 10 },
        { args: { name: 'ESLint worker' }, name: 'thread_name', ph: 'M', pid: 10, tid: 22 },
        { cat: 'devtools.timeline', dur: 3500, name: 'Lint workspace', ph: 'X', pid: 10, tid: 22, ts: 1000 },
      ],
    }),
  )
  const performanceProfileView = Locator('.PerformanceProfileView')
  await expect(performanceProfileView).toBeVisible()
  const performanceProfileSummary = Locator('.PerformanceProfileSummary')
  await expect(performanceProfileSummary).toContainText('1 events')
  const performanceProfileEventName = Locator('.PerformanceProfileEventName')
  await expect(performanceProfileEventName).toHaveText('Lint workspace')
  const performanceProfileEventDetail = Locator('.PerformanceProfileEventDetail')
  await expect(performanceProfileEventDetail).toContainText('ESLint worker')
  const performanceProfileEventBar = Locator('.PerformanceProfileEventBar')
  await expect(performanceProfileEventBar).toHaveCount(1)
  const performanceProfileEventDuration = Locator('.PerformanceProfileEventDuration')
  await expect(performanceProfileEventDuration).toHaveText('3.50 ms')
}

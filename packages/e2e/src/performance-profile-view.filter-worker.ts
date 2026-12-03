import type { Test } from '@lvce-editor/test-with-playwright'
import { openTrace } from './_performanceProfileTestUtils.ts'

export const name = 'performance-profile-view.filter-worker'

export const test: Test = async ({ Command, expect, FileSystem, Locator, Main, Workspace }) => {
  const events = Array.from({ length: 5001 }, (_, index) => ({ dur: 1, name: 'Other work', ph: 'X', ts: index }))
  const source = 'lvce-oss://-/extensions/builtin.eslint/dist/eslintEvaluationWorkerMain.js'
  await openTrace(
    { FileSystem, Main, Workspace },
    'filter-worker',
    JSON.stringify({
      traceEvents: [...events, { args: { data: { url: source } }, dur: 981, name: 'FunctionCall', ph: 'X', ts: 6000 }],
    }),
  )
  const states = (await Command.execute('Viewlet.getAllStates')) as Record<
    string,
    { readonly uid: number; readonly viewId?: string }
  >
  const view = Object.values(states).find(({ viewId }) => viewId === 'builtin.performance-profile-view')
  if (!view) {
    throw new Error('Performance profile view was not created')
  }
  const filter = (value: string): Promise<unknown> =>
    Command.execute('Viewlet.executeViewletCommand', view.uid, 'handleInput', 'filter', value)
  await filter('ESLINT')
  const performanceProfileFilterStatus = Locator('.PerformanceProfileFilterStatus')
  await expect(performanceProfileFilterStatus).toContainText('1 matching events')
  const performanceProfileEvent = Locator('.PerformanceProfileEvent')
  await expect(performanceProfileEvent).toHaveCount(1)
  const performanceProfileEventDetail = Locator('.PerformanceProfileEventDetail')
  await expect(performanceProfileEventDetail).toContainText(source)
  const performanceProfileEventDuration = Locator('.PerformanceProfileEventDuration')
  await expect(performanceProfileEventDuration).toHaveText('0.98 ms')
  await filter('no matching worker')
  const performanceProfileFilterStatus2 = Locator('.PerformanceProfileFilterStatus')
  await expect(performanceProfileFilterStatus2).toContainText('0 matching events')
  const performanceProfileEvent2 = Locator('.PerformanceProfileEvent')
  await expect(performanceProfileEvent2).toHaveCount(0)
  await filter('')
  const performanceProfileNotice = Locator('.PerformanceProfileNotice')
  await expect(performanceProfileNotice).toContainText('first 5,000 events')
  const performanceProfileEvent3 = Locator('.PerformanceProfileEvent')
  await expect(performanceProfileEvent3).toHaveCount(5000)
}

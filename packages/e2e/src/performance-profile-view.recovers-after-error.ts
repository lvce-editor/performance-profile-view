import type { Test } from '@lvce-editor/test-with-playwright'
import { openTrace } from './_performanceProfileTestUtils.ts'

export const name = 'performance-profile-view.recovers-after-error'

export const test: Test = async ({ expect, FileSystem, Locator, Main, Workspace }) => {
  const viewletError = Locator('.Viewlet.Error')
  await openTrace({ FileSystem, Main, Workspace }, 'recover-invalid', '{')
  await expect(viewletError).toBeVisible()
  await openTrace(
    { FileSystem, Main, Workspace },
    'recover-valid',
    '[{"name":"recovered event","ph":"X","ts":1,"dur":2}]',
  )
  const performanceProfileEventName = Locator('.PerformanceProfileEventName')
  await expect(performanceProfileEventName).toHaveText('recovered event')
}

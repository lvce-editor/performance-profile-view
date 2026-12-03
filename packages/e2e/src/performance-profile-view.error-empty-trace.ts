import type { Test } from '@lvce-editor/test-with-playwright'
import { expectTraceError } from './_performanceProfileTestUtils.ts'

export const name = 'performance-profile-view.error-empty-trace'

export const test: Test = async ({ expect, FileSystem, Locator, Main, Workspace }) => {
  await expectTraceError(
    { expect, FileSystem, Locator, Main, Workspace },
    'empty-trace',
    '{"traceEvents":[]}',
    'Performance trace contains no events',
  )
}

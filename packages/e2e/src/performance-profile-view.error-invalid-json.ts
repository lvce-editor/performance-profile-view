import type { Test } from '@lvce-editor/test-with-playwright'
import { expectTraceError } from './_performanceProfileTestUtils.ts'

export const name = 'performance-profile-view.error-invalid-json'

export const test: Test = async ({ expect, FileSystem, Locator, Main, Workspace }) => {
  await expectTraceError(
    { expect, FileSystem, Locator, Main, Workspace },
    'invalid-json',
    '{',
    'Performance trace is not valid JSON',
  )
}

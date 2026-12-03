import type { TestApi } from '@lvce-editor/test-with-playwright'

type TraceFileApi = Pick<TestApi, 'FileSystem' | 'Main' | 'Workspace'>
type TraceAssertionApi = Pick<TestApi, 'expect' | 'FileSystem' | 'Locator' | 'Main' | 'Workspace'>

export const openTrace = async (
  { FileSystem, Main, Workspace }: TraceFileApi,
  name: string,
  trace: string,
): Promise<void> => {
  const directory = await FileSystem.getTmpDir()
  const uri = `${directory}/${name}.trace`
  await FileSystem.writeFile(uri, trace)
  await Workspace.setUri(directory)
  await Main.openUri(uri)
}

export const expectTraceError = async (
  { expect, FileSystem, Locator, Main, Workspace }: TraceAssertionApi,
  name: string,
  trace: string,
  message: string,
): Promise<void> => {
  await openTrace({ FileSystem, Main, Workspace }, name, trace)
  const error = Locator('.Viewlet.Error')
  await expect(error).toBeVisible()
  await expect(error).toContainText(`Error: ${message}`)
}

export const expectUnreadableTraceError = async ({
  expect,
  FileSystem,
  Locator,
  Main,
  Workspace,
}: TraceAssertionApi): Promise<void> => {
  const directory = await FileSystem.getTmpDir()
  await Workspace.setUri(directory)
  await Main.openUri(`${directory}/missing.trace`)
  const error = Locator('.Viewlet.Error')
  await expect(error).toBeVisible()
}

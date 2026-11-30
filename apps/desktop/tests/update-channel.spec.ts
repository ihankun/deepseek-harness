import { expect, it } from 'vitest'
import { desktopUpdateFeedChannel } from '../src/update-channel.ts'

it('reads the packaged feed file independently of the distribution channel', () => {
  expect(desktopUpdateFeedChannel({ dshDesktopUpdateFeedChannel: 'latest' }, 'nightly')).toBe('latest')
  expect(desktopUpdateFeedChannel({ dshDesktopUpdateFeedChannel: 'stable' }, 'nightly')).toBe('stable')
  expect(desktopUpdateFeedChannel({ dshDesktopUpdateFeedChannel: 'nightly' }, 'stable')).toBe('nightly')
  expect(desktopUpdateFeedChannel({ version: '1.0.0' }, 'stable')).toBe('stable')
  expect(() => desktopUpdateFeedChannel({ dshDesktopUpdateFeedChannel: 'beta' }, 'nightly')).toThrow(/feed channel/u)
  expect(() => desktopUpdateFeedChannel(null, 'nightly')).toThrow(/manifest/u)
})

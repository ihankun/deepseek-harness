/** Desktop update channel identifier shared across local settings, coordinator, and IPC. */
import { isDesktopUpdateChannel, type DesktopUpdatePreferences } from './settings-file.ts'

/** Update channel identifier (`stable`, `develop` or `nightly`). */
export type DesktopUpdateChannel = DesktopUpdatePreferences['channel']

/** Feed file the packaged updater requests; `latest` follows the newest GitHub Release. */
export type DesktopUpdateFeedChannel = DesktopUpdateChannel | 'latest'

/**
 * Read the feed file the updater requests. Manifests without the field keep using
 * the selected distribution channel, so older packages and update fixtures retain
 * their existing feeds.
 * @param manifest Parsed application manifest.
 * @param channel Installer-owned distribution channel used as the fallback.
 * @returns Validated feed channel.
 */
export function desktopUpdateFeedChannel(manifest: unknown, channel: DesktopUpdateChannel): DesktopUpdateFeedChannel {
  if (typeof manifest !== 'object' || manifest === null) throw new Error('desktop update: invalid application manifest')
  if (!('dshDesktopUpdateFeedChannel' in manifest)) return channel
  const feedChannel = manifest.dshDesktopUpdateFeedChannel
  if (feedChannel !== 'latest' && !isDesktopUpdateChannel(feedChannel)) {
    throw new Error('desktop update: invalid packaged feed channel')
  }
  return feedChannel
}

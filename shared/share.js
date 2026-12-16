let latestRequest = 0

export async function shareContent(payload, copyText, changed = () => false) {
  const request = ++latestRequest
  const stale = () => request !== latestRequest || changed() || document.querySelector('dialog[open]')
  try {
    if (navigator.share) {
      await navigator.share(payload)
      return
    }
  } catch (error) {
    if (error?.name === 'AbortError') return
  }
  if (stale()) return
  let copied
  try {
    await navigator.clipboard.writeText(copyText)
    copied = true
  } catch {
    copied = false
  }
  if (!stale()) return { copied }
}

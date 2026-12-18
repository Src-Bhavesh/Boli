// Only the deployment address is public. Pair passes are delivered out of band.
const boliEndpoint =
  'https://vspvxytmvxxskhzpxukt.supabase.co/functions/v1/miso-live'
const cloudSite = location.origin === 'https://src-bhavesh.github.io'
const passKey = 'boli-miso-pass-v1'
function phonePass() {
  try {
    return (cloudSite && localStorage.getItem(passKey)) || ''
  } catch {
    return ''
  }
}
if (cloudSite && location.hash.startsWith('#pair=')) {
  const value = location.hash.slice(6)
  history.replaceState(null, '', location.pathname)
  if (/^[a-f0-9]{32}$/.test(value)) {
    try {
      localStorage.setItem(passKey, value)
      location.hash = 'speak'
    } catch {
      alert('Allow site storage to pair this phone.')
    }
  }
}
const geminiLive = !!phonePass()
async function voiceToken(pass, body, signal) {
  const res = await fetch(boliEndpoint, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-boli-pass': pass },
    body: JSON.stringify(body),
    signal,
    redirect: 'error',
    cache: 'no-store',
    referrerPolicy: 'no-referrer',
  })
  const result = await res.json()
  if (!res.ok) {
    if (res.status === 401) localStorage.removeItem(passKey)
    throw new Error(result.error || 'Voice connection unavailable.')
  }
  return result
}
function showPairing() {
  html(
    '<h3>Pair your phone</h3><p>Scan the private Boli QR code in your camera app, or paste the device pass below. Keep it private. Never enter a Gemini key here.</p><input id="pairPass" type="password" autocomplete="off" maxlength="32" placeholder="Private device pass" aria-label="Private device pass" style="width:100%;padding:14px;border-radius:14px;border:2px solid #d5cbe9"><p id="pairStatus" role="status"></p>',
  )
  const field = el('#pairPass'),
    status = el('#pairStatus')
  const pair = button(
    'Pair this browser',
    async () => {
      const value = field.value.trim()
      field.value = ''
      if (!/^[a-f0-9]{32}$/.test(value)) {
        status.textContent = 'Use the 32-character Boli pass.'
        return
      }
      pair.disabled = true
      try {
        await voiceToken(value, { check: true }, AbortSignal.timeout(15000))
        if (!pair.isConnected) return
        localStorage.setItem(passKey, value)
        location.replace(chatURL())
      } catch (e) {
        status.textContent = e.message
        pair.disabled = false
      }
    },
    'primary',
  )
}

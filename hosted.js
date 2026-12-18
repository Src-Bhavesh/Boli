const boliEndpoint =
  'https://vspvxytmvxxskhzpxukt.supabase.co/functions/v1/miso-live'
const cloudSite = location.origin === 'https://src-bhavesh.github.io'
const geminiLive = cloudSite
if (cloudSite) {
  // Discard any credentials from the former private pilot.
  try {
    localStorage.removeItem('boli-miso-pass-v1')
  } catch {}
  if (location.hash.startsWith('#pair='))
    history.replaceState(null, '', location.pathname + '#speak')
}
async function voiceToken(body, signal) {
  const res = await fetch(boliEndpoint, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
    signal,
    redirect: 'error',
    cache: 'no-store',
    referrerPolicy: 'no-referrer',
    credentials: 'omit',
  })
  const result = await res.json()
  if (!res.ok) throw new Error(result.error || 'Voice connection unavailable.')
  return result
}

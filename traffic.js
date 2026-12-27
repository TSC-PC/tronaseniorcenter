(() => {
  const server = 'https://tronaseniorcenter.org'
  if (![server, 'https://www.tronaseniorcenter.org'].includes(location.origin)) return
  const slug = location.pathname.replace(/^\//, '').replace(/\/$/, '').replace(/\.(html|php)$/, '') || 'index'
  const pages = ['index', 'services', 'tech-support', 'free-support', 'donations-referrals', 'quality-guaranteed', 'how-it-works']
  const page = pages.includes(slug) ? slug : 'unknown'
  const post = fields => fetch(server + '/tsc-traffic/view.php', {
    method: 'POST', body: new URLSearchParams({page, ...fields}),
    credentials: 'omit', keepalive: true, referrerPolicy: 'origin'
  })
  let start = document.visibilityState === 'visible' ? performance.now() : null
  let pending = 0, hour = '', first = true
  function flush() {
    if (!hour || pending < 1) return
    const ms = Math.floor(pending)
    pending -= ms
    post({event:'time', hour, ms, first:first ? '1' : '0'}).catch(() => {})
    first = false
  }
  function checkpoint(active) {
    const now = performance.now()
    if (start !== null) pending += Math.max(0, now - start)
    start = active ? now : null
    flush()
  }
  const visible = () => checkpoint(document.visibilityState === 'visible')
  document.addEventListener('visibilitychange', visible)
  window.addEventListener('pagehide', () => checkpoint(false))
  window.addEventListener('pageshow', e => { if (e.persisted) visible() })
  // Older servers return no body. Only send timing updates after an explicit handshake.
  post({event:'view'}).then(async response => {
    if (!response.ok) return
    const token = await response.text()
    if (!/^timer:[0-9]+$/.test(token)) return
    hour = token.slice(6)
    flush()
    setInterval(visible, 30000)
  }).catch(() => {})
})()

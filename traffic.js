(() => {
  const server = 'https://tronaseniorcenter.org'
  if (![server, 'https://www.tronaseniorcenter.org'].includes(location.origin)) return
  const slug = location.pathname.replace(/^\//, '').replace(/\/$/, '').replace(/\.(html|php)$/, '') || 'index'
  const pages = ['index', 'services', 'tech-support', 'free-support', 'donations-referrals', 'quality-guaranteed', 'how-it-works']
  const page = pages.includes(slug) ? slug : 'unknown'
  fetch(server + '/tsc-traffic/view.php', {
    method: 'POST', body: new URLSearchParams({page}), credentials: 'omit',
    keepalive: true, referrerPolicy: 'origin'
  }).catch(() => {})
})()

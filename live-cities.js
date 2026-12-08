// The cities remark is live in, read from launch_cities (anyone may read the
// active rows; same list the app opens on). A city switched on in
// Admin → Cities shows here with no deploy (founder, 2026-12-05). The pages
// already say the first city, so nothing changes until there are two, and a
// failed read leaves them as they are.
//   <span data-cities>Trivandrum</span>      → "Trivandrum and Kochi"
//   <span data-cities="or">Trivandrum</span> → "Trivandrum or Kochi"
(function () {
  var URL = 'https://zdncdimmfsbwplpfpkbq.supabase.co/rest/v1/launch_cities?select=city_name&is_active=eq.true&order=launched_at.asc';
  var KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpkbmNkaW1tZnNid3BscGZwa2JxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc2Njc2OTcsImV4cCI6MjA5MzI0MzY5N30.JdPuwN6R-rdtF2Q8ejcHLMVLTI6inzah6AsOOf8E9zU';
  var els = document.querySelectorAll('[data-cities]');
  if (!els.length || !window.fetch) return;
  fetch(URL, { headers: { apikey: KEY, Authorization: 'Bearer ' + KEY } })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (rows) {
      var names = (rows || []).map(function (r) { return r.city_name; }).filter(Boolean);
      if (names.length < 2) return;
      var head = names.slice(0, -1).join(', ');
      var last = names[names.length - 1];
      els.forEach(function (el) {
        el.textContent = head + (el.getAttribute('data-cities') === 'or' ? ' or ' : ' and ') + last;
      });
    })
    .catch(function () {});
})();

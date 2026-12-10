/* The Nail Juice Academy — community + mailing list connector
   Fill in the two values below once (from Supabase → Project Settings → API Keys).
   key = your Publishable key (starts with sb_publishable_). An older "anon public" key (starts with eyJ) works too. */
window.TNJA_SB = {
  url: 'https://yalkagjvfiwtgkvooxzu.supabase.co',
  key: 'sb_publishable_1-K5XDOB8U-69RpcGlzlyQ_me_4VrIT'
};

(function () {
  var C = window.TNJA_SB;
  C.ready = /^https:\/\/.+\.supabase\.co$/.test(C.url) && C.key.length > 30;
  // Publishable keys go in the apikey header only; older anon keys (eyJ...) also go in Authorization.
  C.headers = function (extra) {
    var h = { 'apikey': C.key };
    if (/^eyJ/.test(C.key)) h['Authorization'] = 'Bearer ' + C.key;
    for (var k in (extra || {})) h[k] = extra[k];
    return h;
  };

  // Calls a database function by name. Resolves with the result or rejects with a friendly message.
  C.rpc = function (fn, args) {
    if (!C.ready) return Promise.reject(new Error('We’re putting the finishing touches on this — check back soon!'));
    return fetch(C.url + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: C.headers({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(args || {})
    }).then(function (r) {
      return r.text().then(function (t) {
        var d = null; try { d = t ? JSON.parse(t) : null; } catch (e) {}
        if (!r.ok) throw new Error((d && d.message) || 'Something went wrong — please try again.');
        return d;
      });
    }, function () { throw new Error('Can’t connect right now — please check your internet and try again.'); });
  };

  // ---------- "Get the Juice" mailing list signup ----------
  var CONSENT = 'Yes, send me TNJA news, workshop dates &amp; special offers. I’m 13 or older. Unsubscribe anytime.';
  var css = ''
    + '.juicesu{max-width:440px;margin:0 auto 18px;text-align:center}'
    + '.juicesu h5{font-family:"Bricolage Grotesque",sans-serif;font-size:16px;margin:0 0 4px;color:#FFD9C2;letter-spacing:.2px}'
    + '.juicesu .js-sub{font-size:12.5px;opacity:.85;margin:0 0 10px}'
    + '.juicesu form{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}'
    + '.juicesu input[type=email]{flex:1 1 210px;min-width:0;border:2px solid #FFD9C2;border-radius:999px;padding:9px 14px;font:inherit;font-size:14px;background:#FFF7F0;color:#2E150B}'
    + '.juicesu button{border:none;border-radius:999px;padding:9px 18px;font:inherit;font-weight:800;font-size:14px;cursor:pointer;background:linear-gradient(90deg,#FF3D8A,#FF6B35);color:#fff}'
    + '.juicesu label.js-ok{flex-basis:100%;display:flex;gap:7px;align-items:flex-start;text-align:left;font-size:11.5px;line-height:1.45;opacity:.9;cursor:pointer}'
    + '.juicesu label.js-ok input{margin-top:2px;flex:0 0 auto}'
    + '.juicesu .js-note{flex-basis:100%;font-size:11px;opacity:.75;margin:0}'
    + '.juicesu .js-note a{color:inherit}'
    + '.juicesu .js-msg{flex-basis:100%;min-height:18px;font-size:13px;font-weight:700;margin:2px 0 0}'
    + '.juicesu .hpf{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}'
    + '.juicesu.big{max-width:560px;background:#FFF7F0;border:3px solid #FFD9C2;border-radius:24px;padding:22px 20px;color:#4A2412;box-shadow:0 14px 34px rgba(232,85,46,.14)}'
    + '.juicesu.big h5{color:#2E150B;font-size:21px}'
    + '.juicesu.big .js-sub{color:#A8562F;opacity:1;font-size:14px}'
    + '.juicesu.big .js-msg{color:#2e7d4f}'
    + '.juicesu.big label.js-ok,.juicesu.big .js-note{opacity:1;color:#4A2412}';

  function mount() {
    var spots = document.querySelectorAll('[data-juice-signup]');
    if (!spots.length) return;
    if (!document.getElementById('juicesu-css')) {
      var st = document.createElement('style'); st.id = 'juicesu-css'; st.textContent = css; document.head.appendChild(st);
    }
    spots.forEach(function (el, n) {
      var big = el.getAttribute('data-juice-signup') === 'big';
      var id = 'jsu' + n;
      el.className = 'juicesu' + (big ? ' big' : '');
      el.innerHTML =
        '<h5>Get the Juice 🧃</h5>' +
        '<p class="js-sub">Workshop dates, specials &amp; what’s new — straight to your inbox.</p>' +
        '<form novalidate>' +
        '<label class="hpf" aria-hidden="true">Leave blank<input name="website" tabindex="-1" autocomplete="off"></label>' +
        '<input type="email" name="email" required placeholder="you@email.com" aria-label="Email address" autocomplete="email">' +
        '<button type="submit">Sign me up</button>' +
        '<label class="js-ok"><input type="checkbox" name="ok" required> <span>' + CONSENT + '</span></label>' +
        '<p class="js-note">We’ll email a confirm link first. Never sold or shared. <a href="privacy.html#mailing-list">Privacy</a></p>' +
        '<p class="js-msg" role="status" aria-live="polite"></p>' +
        '</form>';
      var f = el.querySelector('form'), msg = el.querySelector('.js-msg'), btn = el.querySelector('button');
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!f.email.value || !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(f.email.value.trim())) { msg.textContent = 'Please enter a valid email.'; return; }
        if (!f.ok.checked) { msg.textContent = 'Please check the box to confirm.'; return; }
        btn.disabled = true; msg.textContent = 'Sending…';
        C.rpc('subscribe_newsletter', {
          p_email: f.email.value.trim(), p_age_ok: true,
          p_source: (location.pathname.split('/').pop() || 'index.html'), p_hp: f.website.value
        }).then(function () {
          f.reset(); msg.textContent = 'Almost there! Check your inbox (and your spam or promotions folder) and tap the confirm link 🧃';
          if (window.TNJA_BADGES) window.TNJA_BADGES.confetti(45);
          if (window.TNJA_BADGES && window.TNJA_BADGES.askEasy) setTimeout(function () { window.TNJA_BADGES.askEasy('newsletter', 'how easy was signing up?'); }, 1800);
        }).catch(function (err) { msg.textContent = err.message; })
          .then(function () { btn.disabled = false; });
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();

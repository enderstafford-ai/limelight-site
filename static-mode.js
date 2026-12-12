/*
 * STATIC MODE (2026-12-12).
 *
 * limelight.show is served as plain files for now (GitHub Pages), so the
 * site's own server pieces under /api/ are not there. This file is loaded
 * first on every page and stands in for them:
 *
 *   - visit counting, first-visit hello, review notes: dropped quietly.
 *   - screenshots for feedback: "no picture".
 *   - the beta sign-up and every feedback/contact form: a small box opens
 *     with the message already written, and one button opens an email to
 *     support@limelight.show (another copies it). The form only says "sent"
 *     after they picked one; closing the box keeps what they typed.
 *
 * When the site has its server again, remove the <script> tag (added by
 * scripts/static-pages.mjs) and nothing else changes.
 *
 * FALLBACK MODE (Cloudflare, the tag carries data-fallback): the server IS
 * there, so everything goes to it as normal. Only when the beta form or a
 * feedback form gets no answer (offline server, used-up free plan, an error)
 * does the email box above open instead, so a sign-up or a message is never
 * lost. Visit notes and pictures just fail quietly.
 *
 * SERVER ADDRESS (data-api="https://api.limelight.show"): the pages are on
 * GitHub Pages and the server is on Cloudflare, so every /api/... call the
 * site makes (fetch and sendBeacon) is sent to that address instead. This
 * attribute, written by scripts/static-pages.mjs, is the ONE place it is set.
 */
(function () {
  'use strict';
  var TO = 'support@limelight.show';
  var me = document.currentScript;
  var FALLBACK = !!(me && me.hasAttribute('data-fallback'));
  var API = String((me && me.getAttribute('data-api')) || '').replace(/\/+$/, '');
  /** The same /api/... call, sent to the server's own address. */
  function toServer(input) {
    if (!API) return input;
    try {
      var u = new URL(typeof input === 'string' ? input : input.url, location.href);
      var to = API + u.pathname + u.search;
      return typeof input === 'string' ? to : new Request(to, input);
    } catch (e) { return input; }
  }
  var realFetch = window.fetch ? window.fetch.bind(window) : null;
  var realBeacon = navigator.sendBeacon ? navigator.sendBeacon.bind(navigator) : null;

  function apiName(input) {
    try {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      var u = new URL(url, location.href);
      if (u.origin !== location.origin) return '';
      var m = /^\/api\/([a-z-]+)/.exec(u.pathname);
      return m ? m[1] : '';
    } catch (e) { return ''; }
  }
  function json(status, obj) {
    return new Response(JSON.stringify(obj), { status: status, headers: { 'Content-Type': 'application/json' } });
  }
  function parse(body) {
    if (!body) return {};
    if (typeof body === 'string') { try { return JSON.parse(body); } catch (e) { return { body: body }; } }
    return {};
  }

  var LABELS = {
    name: 'Name', email: 'Email', replyTo: 'Reply to', role: 'I am a', kind: 'Kind of place', place: 'Where',
    theater: 'Has a theater', size: 'Theater size', board: 'Light board', computer: 'Computer', model: 'Computer model',
    reason: 'Reason', source: 'From', body: 'Message', subject: 'Subject', title: 'Title', detail: 'Details',
  };
  var SKIP = { website: 1, elapsed: 1, image: 1, shot: 1 };

  function mailFor(api, data) {
    var subject, lines = [];
    if (api === 'beta') {
      subject = 'Limelight App beta sign-up: ' + (data.name || 'no name');
      lines.push('Please sign me up for the Limelight App beta.', '');
    } else {
      subject = data.subject || ('Limelight feedback' + (data.reason || data.source ? ' (' + (data.reason || data.source) + ')' : ''));
    }
    var mainBody = data.body || data.detail || '';
    if (mainBody && api !== 'beta') lines.push(String(mainBody), '');
    Object.keys(data).forEach(function (k) {
      if (SKIP[k] || k === 'subject' || k === 'body' || k === 'detail') return;
      if (api !== 'beta' && (k === 'kind' || k === 'source')) return;
      var v = data[k];
      if (v === '' || v == null) return;
      if (typeof v === 'boolean') v = v ? 'yes' : 'no';
      if (typeof v === 'object') { try { v = JSON.stringify(v); } catch (e) { return; } }
      lines.push((LABELS[k] || k) + ': ' + v);
    });
    var text = lines.join('\n').trim();
    // mailto links get cut off by some mail apps past ~1,800 characters.
    var mailBody = text.length > 1800 ? text.slice(0, 1800) + '\n…' : text;
    return { subject: subject, text: text, href: 'mailto:' + TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(mailBody) };
  }

  function el(tag, css, text) {
    var e = document.createElement(tag);
    if (css) e.style.cssText = css;
    if (text != null) e.textContent = text;
    return e;
  }

  function ask(api, data) {
    return new Promise(function (resolve) {
      var mail = mailFor(api, data);
      var dark = document.documentElement.getAttribute('data-theme') !== 'light'
        && !(document.documentElement.getAttribute('data-theme') == null && window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches);
      var fg = dark ? '#f2f2f2' : '#1a1a1a', bg = dark ? '#1d1f22' : '#ffffff', sub = dark ? '#b8bcc2' : '#555b63', line = dark ? '#34373c' : '#d9dce0';
      var veil = el('div', 'position:fixed;inset:0;z-index:2147483646;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px;font-family:roboto-regular,Roboto,system-ui,sans-serif');
      var box = el('div', 'background:' + bg + ';color:' + fg + ';border:1px solid ' + line + ';border-radius:12px;max-width:440px;width:100%;padding:20px 20px 16px;box-shadow:0 12px 40px rgba(0,0,0,.4)');
      box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
      var h = el('div', 'font-size:18px;font-weight:600;margin:0 0 8px', api === 'beta' ? 'One more step: send it by email' : 'Send it by email');
      var p = el('div', 'font-size:14px;line-height:1.45;color:' + sub + ';margin:0 0 14px',
        'For a few days, ' + (api === 'beta' ? 'sign-ups' : 'messages') + ' go by email. Everything you typed is already in it. Press Open email, then Send.');
      var pre = el('div', 'font:12px/1.4 ui-monospace,Menlo,monospace;white-space:pre-wrap;max-height:150px;overflow:auto;border:1px solid ' + line + ';border-radius:8px;padding:8px 10px;margin:0 0 14px;color:' + fg, mail.text);
      var row = el('div', 'display:flex;gap:8px;flex-wrap:wrap');
      var btn = 'font:600 14px roboto-medium,Roboto,system-ui,sans-serif;border-radius:8px;padding:9px 14px;cursor:pointer;border:1px solid ';
      var open = el('a', btn + fg + ';background:' + fg + ';color:' + bg + ';text-decoration:none', 'Open email');
      open.href = mail.href;
      var copy = el('button', btn + line + ';background:transparent;color:' + fg, 'Copy');
      copy.type = 'button';
      var close = el('button', btn + 'transparent;background:transparent;color:' + sub + ';margin-left:auto', 'Close');
      close.type = 'button';
      var note = el('div', 'font-size:13px;color:' + sub + ';margin-top:10px', 'Or write to ' + TO);
      var done = false;
      function finish(ok) {
        if (veil.parentNode) veil.parentNode.removeChild(veil);
        document.removeEventListener('keydown', onKey, true);
        resolve(ok ? json(200, { ok: true, byEmail: true }) : json(503, { ok: false, error: 'not sent' }));
      }
      function onKey(e) { if (e.key === 'Escape') { e.stopPropagation(); finish(done); } }
      open.addEventListener('click', function () { done = true; setTimeout(function () { finish(true); }, 400); });
      copy.addEventListener('click', function () {
        var t = 'To: ' + TO + '\nSubject: ' + mail.subject + '\n\n' + mail.text;
        var ok = function () { done = true; copy.textContent = 'Copied'; note.textContent = 'Copied. Paste it into an email to ' + TO + ', then press Close.'; };
        try { navigator.clipboard.writeText(t).then(ok, ok); } catch (e) { ok(); }
      });
      close.addEventListener('click', function () { finish(done); });
      veil.addEventListener('click', function (e) { if (e.target === veil) finish(done); });
      document.addEventListener('keydown', onKey, true);
      row.appendChild(open); row.appendChild(copy); row.appendChild(close);
      box.appendChild(h); box.appendChild(p); box.appendChild(pre); box.appendChild(row); box.appendChild(note);
      veil.appendChild(box);
      (document.body || document.documentElement).appendChild(veil);
      try { open.focus(); } catch (e) { /* fine */ }
    });
  }

  if (realFetch) {
    window.fetch = function (input, init) {
      var api = apiName(input);
      if (!api) return realFetch(input, init);
      var method = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
      var form = (api === 'beta' || api === 'feedback') && method === 'POST';
      if (FALLBACK) {
        if (!form) return realFetch(toServer(input), init);
        var data = parse(init && init.body);
        return realFetch(toServer(input), init).then(function (res) {
          // 429 (too many) and 400 (form not filled) are real answers the page explains itself.
          return (res.status >= 500 || res.status === 404 || res.status === 405 || res.status === 403) ? ask(api, data) : res;
        }, function () { return ask(api, data); });
      }
      if (api === 'shot') return Promise.resolve(json(200, { ok: false }));
      if (form) return ask(api, parse(init && init.body));
      return Promise.resolve(json(200, { ok: true, off: true }));
    };
  }
  if (realBeacon) {
    navigator.sendBeacon = function (url, data) {
      if (apiName(url)) return FALLBACK ? realBeacon(toServer(url), data) : true;
      return realBeacon(url, data);
    };
  }
}());

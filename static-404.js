/* static-pages.mjs: what vercel.json's redirects did */
(function () {
  var p = location.pathname, q = location.search, h = location.hash, to = null;
  var low = p.toLowerCase().replace(/\/+$/, '');
  var acma = ['/acmatheatercompany', '/acmatheatrecompany', '/acma', '/acmatheatreco', '/acmatheater', '/acmatheatre'];
  if (acma.indexOf(low) >= 0 || /^\/acma\/(sets|es|espanol|photos|admin|media)(\/|$)/.test(low) || low === '/acma/photos.js') to = '/acma/';
  else if (/^\/(universe|functions|group|visualizer)(\/|$)/.test(p) || low === '/lab' ) to = '/lab' + q + h;
  else if (/^\/(motion|science-motion-test|intro)(\/|$)/.test(low)) to = '/';
  else if (/^\/(sound12345678|soundlab12345678)$/.test(low)) to = '/sound/';
  else if (/^\/(mix12345678|mix|learn12345678)$/.test(low)) to = '/learn';
  else if (low === '/teach') to = '/learn/teacher';
  else if (/^\/learn\/sound12345678$/.test(low)) to = '/learnsound12345678';
  else if (/^\/learn(sound12345678)?\//.test(p)) {
    // The course turns an old "#/..." address into its real one the moment it opens.
    var base = p.indexOf('/learnsound12345678') === 0 ? '/learnsound12345678' : '/learn';
    var rest = p.slice(base.length).split('/').filter(Boolean);
    var IN = { teacher: 'teach', check: 'quiz' };
    var hash = '#/';
    if (rest.length) {
      if (IN[rest[0]]) hash = '#/' + [IN[rest[0]]].concat(rest.slice(1)).join('/');
      else if (["all","course","notes","path","project","rules","glossary","progress","credits","certificate","verify","paper","slips","print","handout","code","mix"].indexOf(rest[0]) >= 0) hash = '#/' + rest.join('/');
      else { var n = Number(rest[1]); hash = '#/lesson/' + rest[0] + (n > 1 ? '/' + (n - 1) : ''); }
    }
    to = base + '/' + q + hash;
  }
  if (to && to !== p) location.replace(to);
}());

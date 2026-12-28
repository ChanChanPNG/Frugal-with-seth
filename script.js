const menu=document.querySelector('.menu-btn');const nav=document.querySelector('.nav');if(menu&&nav){menu.addEventListener('click',()=>{let open=nav.classList.toggle('nav-open');menu.setAttribute('aria-expanded',open?'true':'false')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('nav-open');menu.setAttribute('aria-expanded','false')}))}document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());

// TikTok cards: load the player only when someone presses play
document.querySelectorAll('[data-tiktok]').forEach(function (card) {
  card.addEventListener('click', function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    var f = document.createElement('iframe');
    f.className = 'tt-player';
    f.src = 'https://www.tiktok.com/player/v1/' + card.dataset.tiktok + '?music_info=1&description=1&autoplay=1&rel=0';
    f.title = card.dataset.title;
    f.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture; web-share';
    f.allowFullscreen = true;
    card.replaceWith(f);
    f.focus();
  });
});

// Google Analytics events. Never send anything a visitor typed.
(function () {
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  function track(name, params) {
    params = params || {};
    params.send_to = 'G-R9QQ4J30F8';
    gtag('event', name, params);
  }

  // Which part of the page a link or button sits in
  function placeOf(el) {
    if (el.closest('.header, header')) return 'header';
    if (el.closest('footer')) return 'footer';
    var s = el.closest('section');
    if (!s) return 'page';
    return s.id || s.className.split(' ').filter(function (c) { return !/^section(-soft|-dark)?$/.test(c); })[0] || 'page';
  }
  function labelOf(el) {
    var t = el.querySelector('strong') || el;
    return (el.dataset.title || el.getAttribute('aria-label') || t.textContent.trim()).replace(/\s+/g, ' ').slice(0, 80);
  }

  // Every link and button. Capture phase, because TikTok cards remove themselves when clicked.
  document.addEventListener('click', function (e) {
    var el = e.target.closest('a, button');
    if (!el) return;
    var p = { button_text: labelOf(el), button_location: placeOf(el), link_url: el.href || '' };
    track(el.hash === '#newsletter' ? 'newsletter_click' : 'button_click', p);
  }, true);

  // Newsletter section seen
  var news = document.querySelector('#newsletter .newsletter-form');
  if (news && 'IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (es) {
      if (!es.some(function (x) { return x.isIntersecting; })) return;
      seen.disconnect();
      track('newsletter_view');
    }, { threshold: 0.3 });
    seen.observe(news);
  }

  // Newsletter and contact forms: hosted by LeadConnector in an iframe, so clicks inside are not visible here
  document.querySelectorAll('.newsletter-form iframe').forEach(function (form) {
    var kind = form.closest('#newsletter') ? 'newsletter' : 'contact', started, sent;
    addEventListener('blur', function () {
      setTimeout(function () {
        if (started || document.activeElement !== form) return;
        started = true;
        track(kind + '_form_start');
      }, 0);
    });
    // The form posts this message only after a submission is accepted
    addEventListener('message', function (e) {
      if (sent || e.source !== form.contentWindow || !Array.isArray(e.data)) return;
      if (e.data[0] !== 'set-sticky-contacts' || String(e.data[1]).indexOf('embedded_iframe_') !== 0) return;
      sent = true;
      track(kind === 'newsletter' ? 'newsletter_signup' : 'contact_submit');
    });
  });

  // Tools: first real use per page view, plus links and named buttons inside the tool
  var frame = document.querySelector('.tool-frame');
  if (frame) {
    var tool = frame.getAttribute('src').split('/').pop(), used, wired;
    var use = function () {
      if (used) return;
      used = true;
      track('tool_use', { tool_name: tool });
    };
    var wire = function () {
      try {
        var d = frame.contentDocument;
        if (!d || d === wired || d.URL === 'about:blank') return;
        wired = d;
        d.addEventListener('input', use, true);
        d.addEventListener('change', use, true);
        d.addEventListener('click', function (e) {
          var el = e.target.closest('a, button, [role="button"], [data-code]');
          if (!el) return;
          use();
          // Use the id, not the text: button text can hold names people typed
          if (el.tagName === 'A') track('button_click', { button_text: 'tool link', button_location: 'tool', link_url: el.href, tool_name: tool });
          else if (el.id) track('button_click', { button_text: el.id, button_location: 'tool', tool_name: tool });
        }, true);
      } catch (err) {}
    };
    frame.addEventListener('load', wire);
    if (frame.contentDocument && frame.contentDocument.readyState === 'complete') wire();
  }
})();

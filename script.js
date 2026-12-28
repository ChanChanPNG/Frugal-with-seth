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

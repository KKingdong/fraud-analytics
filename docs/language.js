// Language travels in the URL. The site uses no cookies or browser storage.
const english = new URLSearchParams(location.search).get('lang') === 'en';
if (english) {
  document.documentElement.lang = 'en';
  document.title = document.querySelector('title').dataset.en;
}
document.addEventListener('DOMContentLoaded', () => {
  if (english) {
    document.querySelectorAll('a[data-page]').forEach(link => {
      const url = new URL(link.href);
      url.searchParams.set('lang', 'en');
      link.href = url.href;
    });
  }
  const toggle = document.querySelector('.lang');
  function setToggle() {
    toggle.href = (english ? '?lang=ko' : '?lang=en') + location.hash;
    toggle.hreflang = english ? 'ko' : 'en';
  }
  setToggle();
  window.addEventListener('hashchange', setToggle);

  const video = document.querySelector('.demo video');
  if (video) {
    document.querySelectorAll('[data-seek]').forEach(link => {
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        video.currentTime = Number(link.dataset.seek);
        video.focus();
        video.scrollIntoView({block: 'center'});
        video.play().catch(() => video.focus());
      });
    });
  }
});

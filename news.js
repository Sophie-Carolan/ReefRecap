/* Dates follow Europe/London. Expiry dates are exclusive. Archived work stays on its own page. */
(() => {
  function updateNews() {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const part = (name) => parts.find((value) => value.type === name).value;
    const today = `${part('year')}-${part('month')}-${part('day')}`;
    document.querySelectorAll('[data-news-expires]').forEach((item) => {
      item.hidden = today >= item.dataset.newsExpires;
    });
    document.querySelectorAll('[data-news-section]').forEach((section) => {
      section.hidden = !Array.from(section.querySelectorAll('[data-news-expires]')).some((item) => !item.hidden);
    });
    document.querySelectorAll('[data-talk-status]').forEach((item) => {
      item.textContent = today > item.dataset.talkStatus ? 'Past talk' : 'Upcoming';
    });
    document.querySelectorAll('[data-talk-heading]').forEach((item) => {
      item.textContent = today > item.dataset.talkHeading ? 'Previous talks' : 'Upcoming talks';
    });
  }
  updateNews();
  window.addEventListener('pageshow', updateNews);
  document.addEventListener('visibilitychange', updateNews);
  setInterval(updateNews, 60000);
})();

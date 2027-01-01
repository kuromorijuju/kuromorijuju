const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');
menuToggle.addEventListener('click', () => {
  const open = siteNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
siteNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  siteNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
document.querySelectorAll('.art-card').forEach(card => {
  card.addEventListener('click', () => {
    const src = card.dataset.image;
    lightboxImage.src = src;
    lightboxImage.alt = card.dataset.title || '黒守珠々のイラスト';
    lightboxCaption.textContent = `${card.dataset.title || ''} — Illust: ${card.dataset.credit || ''}`;
    lightbox.showModal();
    lightboxImage.onerror = () => {
      lightboxImage.removeAttribute('src');
      lightboxCaption.textContent = '画像ファイルがまだ登録されていません。READMEを見て画像を追加してください。';
    };
  });
});
document.getElementById('lightboxClose').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) lightbox.close();
});

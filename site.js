const imageDialog = document.getElementById('image-dialog');
const imageTitle = document.getElementById('image-title');
const imageFull = document.getElementById('image-full');
const imageCaption = document.getElementById('image-caption');
let imageTrigger = null;

const featuredWorks = {
  organizer: {
    src: 'assets/organizer-editor.png',
    name: 'Desktop Organizer',
    target: '#organizer',
    description: 'アイコンの配置を確認してからデスクトップに反映',
    title: 'Desktop Organizer — レイアウト編集',
    caption: '実アプリのレイアウト編集コンポーネントを、サンプルデータで描画したプレビューです。',
    alt: '制作・資料・ツールのエリアにアイコンを整理するレイアウト編集画面'
  },
  lyric: {
    src: 'assets/lyric-workspace.png',
    name: 'Lyric Studio Engine',
    target: '#lyric',
    description: '歌詞の翻訳・同期から編集用データの書き出しまで',
    title: 'Lyric Studio — 制作画面',
    caption: 'Lyric Studio v1.3.0の実UI。曲名・アーティスト名はデモ入力です。',
    alt: '曲名とローカル動画を指定して字幕制作を進めるLyric Studioの画面'
  },
  paperloop: {
    src: 'assets/paperloop-book.png',
    name: 'PaperLoop',
    target: '#paperloop',
    description: '大学の8人チームで制作した交換日記アプリ',
    title: 'PaperLoop — 交換日記の見開き',
    caption: '実アプリの撮影専用デモ版。日記本文・名前は同梱の架空データです。',
    alt: 'グループで書き継いだ交換日記を見開きで読むPaperLoopの画面'
  }
};

document.querySelectorAll('[data-featured]').forEach(button => {
  button.addEventListener('click', () => {
    const work = featuredWorks[button.dataset.featured];
    if (!work) return;
    const image = document.getElementById('featured-image');
    const link = document.getElementById('featured-image-link');
    const name = document.getElementById('featured-name');
    image.src = work.src;
    image.alt = work.alt;
    link.href = work.src;
    link.dataset.title = work.title;
    link.dataset.caption = work.caption;
    link.setAttribute('aria-label', work.name + 'の画面を拡大');
    name.firstChild.textContent = work.name + ' ';
    name.href = work.target;
    document.getElementById('featured-description').textContent = work.description;
    document.querySelectorAll('[data-featured]').forEach(item => {
      item.setAttribute('aria-pressed', String(item === button));
    });
  });
});

document.querySelectorAll('[data-lightbox]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (!imageDialog || typeof imageDialog.showModal !== 'function') return;
    event.preventDefault();
    imageTrigger = link;
    imageTitle.textContent = link.dataset.title;
    imageFull.src = link.href;
    imageFull.alt = link.querySelector('img')?.alt || link.dataset.title;
    imageCaption.textContent = link.dataset.caption;
    imageDialog.showModal();
  });
});

imageDialog.querySelector('.dialog-close').addEventListener('click', () => imageDialog.close());
imageDialog.addEventListener('click', event => {
  if (event.target !== imageDialog) return;
  const bounds = imageDialog.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right
    || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) imageDialog.close();
});
imageDialog.addEventListener('close', () => imageTrigger?.focus({preventScroll: true}));

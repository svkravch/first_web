const LOCAL_TRANSLATIONS = {
  ru: {
    pageTitle: 'Привет, Я Света',
    title: 'Привет, Я Света',
    bio1: 'Я ваша милая знакомая из Усти над Лабем',
    bio2: 'День Рождения у меня 11 августа',
    bio3: 'Если вы ищите идею, как меня порадовать,<br> то этот сайт Вам в этом поможет',
    cta: 'Примеры подарков для Светы',
    giftsHeading: 'Здесь вы найдете примеры того,<br>что поможет вам порадовать Свету',
    btnBeautiful: 'КРАСИВОЕ',
    btnDelicious: 'ВКУСНОЕ',
    btnInteresting: 'ИНТЕРЕСНОЕ',
    giftsDoubts: 'ЕСЛИ ЕСТЬ СОМНЕНИЯ КАСАТЕЛЬНО ПОДАРКА,<br> КОТОРОГО НЕТ В ПРИМЕРАХ,<br> ВЫ МОЖЕТЕ УТОЧНИТЬ У МЕНЯ',
    btnContact: 'НАПИСАТЬ СВЕТЕ',
  },
  cs: {
    pageTitle: 'Ahoj, jsem Světa',
    title: 'Ahoj, jsem Světa',
    bio1: 'Jsem vaše milá známá z Ústí nad Labem',
    bio2: 'Narozeniny mám 11. srpna',
    bio3: 'Pokud hledáte nápad, jak mi udělat radost,<br> tento web vám s tím pomůže',
    cta: 'Tipy na dárky pro Světu',
    giftsHeading: 'Tady najdete příklady toho,<br>co vám pomůže udělat Světě radost',
    btnBeautiful: 'KRÁSNÉ',
    btnDelicious: 'DOBROTY',
    btnInteresting: 'ZAJÍMAVÉ',
    giftsDoubts: 'POKUD MÁTE POCHYBNOSTI O DÁRKU,<br> KTERÝ NENÍ V PŘÍKLADECH,<br> MŮŽETE SE MĚ ZEPTAT',
    btnContact: 'NAPSAT SVĚTĚ',
  },
};

const SUPPORTED_LANGS = ['ru', 'cs'];
const DEFAULT_LANG = 'ru';

function normalizeLang(lang) {
  return SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
}

function getSavedLang() {
  try {
    return normalizeLang(localStorage.getItem('site_lang'));
  } catch (e) {
    return DEFAULT_LANG;
  }
}

function saveLang(lang) {
  try {
    localStorage.setItem('site_lang', lang);
  } catch (e) {
    // Игнорируем ошибку доступа к localStorage при открытии по file://
  }
}

function applyLocalLanguage(lang) {
  const safeLang = normalizeLang(lang);
  const dict = LOCAL_TRANSLATIONS[safeLang] || LOCAL_TRANSLATIONS.ru;

  document.documentElement.lang = safeLang;
  if (dict.pageTitle) {
    document.title = dict.pageTitle;
  }

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === safeLang);
  });

  saveLang(safeLang);
}

function renderLocalHeader() {
  const placeholder = document.getElementById('site-header');
  if (!placeholder) return;

  placeholder.innerHTML = `
    <header class="site-header">
      <div class="lang-switch" role="group" aria-label="Выбор языка">
        <button type="button" class="lang-btn" data-lang="ru">RU</button>
        <button type="button" class="lang-btn" data-lang="cs">CS</button>
      </div>
    </header>
  `;

  placeholder.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLocalLanguage(btn.dataset.lang);
    });
  });

  applyLocalLanguage(getSavedLang());
}

window.addEventListener('DOMContentLoaded', renderLocalHeader);
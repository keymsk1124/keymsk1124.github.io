(() => {
  'use strict';

  const examples = {
    bin: {
      phrase: 'ごみ箱に\n次の袋をかけた。',
      art: 'art/light/bin.svg'
    },
    tea: {
      phrase: '麦茶を\nもう一本作った。',
      art: 'art/light/tea.svg'
    },
    bottle: {
      phrase: 'シャンプーを\n逆さに立てた。',
      art: 'art/light/bottle.svg'
    }
  };

  const landing = document.getElementById('landing');
  const trial = document.getElementById('trial');
  const trialTitle = document.getElementById('trial-title');
  const trialCard = document.getElementById('trial-card');
  const trialPhrase = document.getElementById('trial-phrase');
  const trialArt = document.getElementById('trial-art');
  const again = document.getElementById('try-again');
  const datebar = document.querySelector('.datebar');
  const dateDay = datebar ? datebar.querySelector('.date-day') : null;
  const dateYear = datebar ? datebar.querySelector('.date-year') : null;

  if (!landing || !trial || !trialTitle || !trialCard || !trialPhrase || !trialArt || !again) {
    return;
  }

  const choices = Array.from(landing.querySelectorAll('.webchoice[data-example]'));
  const artImages = {};
  let currentKey = null;

  trialArt.querySelectorAll('img[data-example]').forEach(img => {
    artImages[img.dataset.example] = img;
    img.hidden = true;
    img.addEventListener('load', () => {
      if (currentKey === img.dataset.example && img.naturalWidth > 0) {
        img.hidden = false;
        trialArt.hidden = false;
      }
    });
    img.addEventListener('error', () => {
      if (currentKey === img.dataset.example) {
        img.hidden = true;
        trialArt.hidden = true;
      }
    });
  });
  trialArt.hidden = true;

  function renderDate() {
    if (!datebar || !dateDay || !dateYear) return;
    const now = new Date();
    const weekdays = ['日曜日', '月曜日', '火曜日', '水曜日', '木曜日', '金曜日', '土曜日'];
    dateDay.textContent = `${now.getMonth() + 1}月${now.getDate()}日 ${weekdays[now.getDay()]}`;
    dateYear.textContent = `${now.getFullYear()}年`;
    datebar.hidden = false;
  }

  function showTrial(key) {
    const example = examples[key];
    if (!example) return;

    currentKey = key;
    trialPhrase.textContent = example.phrase;
    trialCard.dataset.example = key;
    renderDate();

    let showArt = false;
    Object.entries(artImages).forEach(([artKey, img]) => {
      img.hidden = true;
      if (artKey === key && img.complete && img.naturalWidth > 0) {
        img.hidden = false;
        showArt = true;
      }
    });
    trialArt.hidden = !showArt;

    landing.hidden = true;
    trial.hidden = false;

    trialTitle.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function showLanding() {
    trial.hidden = true;
    landing.hidden = false;

    const target = choices.find(choice => choice.dataset.example === currentKey) || choices[0];
    if (target) target.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  choices.forEach(choice => {
    choice.disabled = false;
    choice.addEventListener('click', () => showTrial(choice.dataset.example));
  });

  again.addEventListener('click', showLanding);
})();

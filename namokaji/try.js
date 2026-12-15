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

  if (!landing || !trial || !trialTitle || !trialCard || !trialPhrase || !trialArt || !again) {
    return;
  }

  const choices = Array.from(landing.querySelectorAll('.webchoice[data-example]'));
  let currentKey = null;

  function showTrial(key) {
    const example = examples[key];
    if (!example) return;

    currentKey = key;
    trialPhrase.textContent = example.phrase;
    trialArt.src = example.art;
    trialCard.dataset.example = key;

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
    choice.addEventListener('click', () => showTrial(choice.dataset.example));
  });

  again.addEventListener('click', showLanding);
})();

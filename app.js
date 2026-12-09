import { generateStory } from './story.mjs';

const form = document.querySelector('#story-form');
const result = document.querySelector('#result');
const error = document.querySelector('#form-error');
const copyButton = document.querySelector('#copy-button');
const copyStatus = document.querySelector('#copy-status');
let currentStory;

const fields = {
  name: document.querySelector('#result-name'),
  opening: document.querySelector('#result-opening'),
  role: document.querySelector('#result-role'),
  place: document.querySelector('#result-place'),
  era: document.querySelector('#result-era'),
  story: document.querySelector('#result-story'),
  echo: document.querySelector('#result-echo'),
  career: document.querySelector('#result-career'),
  love: document.querySelector('#result-love'),
  turningPoint: document.querySelector('#result-turning-point'),
  legacy: document.querySelector('#result-legacy'),
  message: document.querySelector('#result-message')
};
const portrait = document.querySelector('#result-portrait');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  error.hidden = true;
  copyStatus.textContent = '';

  if (!form.reportValidity()) return;

  try {
    const data = new FormData(form);
    currentStory = generateStory({
      name: data.get('nickname'),
      month: data.get('month'),
      trait: data.get('trait')
    });
    for (const [key, element] of Object.entries(fields)) {
      element.textContent = currentStory[key];
    }
    portrait.src = currentStory.portrait;
    portrait.alt = currentStory.portraitAlt;
    result.hidden = false;
    result.focus({ preventScroll: true });
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (cause) {
    error.textContent = cause instanceof Error ? cause.message : 'Periksa kembali jawabanmu.';
    error.hidden = false;
    error.focus();
  }
});

document.querySelector('#again-button').addEventListener('click', () => {
  form.reset();
  result.hidden = true;
  currentStory = undefined;
  document.querySelector('#nickname').focus();
  form.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

copyButton.addEventListener('click', async () => {
  if (!currentStory) return;
  const text = `${currentStory.name}: ${currentStory.role} di ${currentStory.place} (${currentStory.era})\n\n${currentStory.opening}\n\n${currentStory.story}\n\nPekerjaan\n${currentStory.career}\n\nKisah cinta\n${currentStory.love}\n\nTitik balik\n${currentStory.turningPoint}\n\nJejak yang tertinggal\n${currentStory.legacy}\n\n${currentStory.echo}\n\n${currentStory.message}\n\nKisah fiksi untuk hiburan — Sebelum Ini`;
  try {
    await navigator.clipboard.writeText(text);
    copyStatus.textContent = 'Kisah berhasil disalin.';
  } catch {
    copyStatus.textContent = 'Gagal menyalin. Coba lagi atau salin teks secara manual.';
  }
});

const services = [
  {
    id: 'whatsapp', name: 'WhatsApp', note: 'Web + app · message supported', color: '#25D366',
    icon: 'assets/whatsapp.png', fallback: 'W',
    build: ({ digits, message }) => `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ''}`
  },
  {
    id: 'telegram', name: 'Telegram', note: 'Web + app · message supported', color: '#2AABEE',
    icon: 'assets/telegram.svg', fallback: 'T',
    build: ({ digits, message }) => `https://t.me/+${digits}${message ? `?text=${encodeURIComponent(message)}` : ''}`
  },
  {
    id: 'signal', name: 'Signal', note: 'Web handoff · privacy may restrict', color: '#3A76F0',
    icon: 'assets/signal.svg', fallback: 'S',
    build: ({ e164 }) => `https://signal.me/#p/${e164}`
  },
  {
    id: 'viber', name: 'Viber', note: 'App required · phone deep link', color: '#7360F2',
    icon: 'assets/viber.svg', fallback: 'V',
    build: ({ e164 }) => `viber://chat?number=${encodeURIComponent(e164)}`
  },
  {
    id: 'skype', name: 'Skype', note: 'Legacy app link · support varies', color: '#00AFF0',
    icon: 'assets/skype.svg', fallback: 'S',
    build: ({ e164 }) => `skype:${e164}?chat`
  },
  {
    id: 'sms', name: 'SMS / Messages', note: 'Uses your default messaging app', color: '#34C759',
    icon: 'assets/messages.svg', fallback: 'M',
    build: ({ e164, message }) => `sms:${e164}${message ? `?body=${encodeURIComponent(message)}` : ''}`
  }
];

const phoneInput = document.querySelector('#phoneInput');
const messageInput = document.querySelector('#messageInput');
const phoneField = document.querySelector('#phoneField');
const phoneError = document.querySelector('#phoneError');
const clearPhone = document.querySelector('#clearPhone');
const characterCount = document.querySelector('#characterCount');
const messengerGrid = document.querySelector('#messengerGrid');
const readyLabel = document.querySelector('#readyLabel');
const linkPreview = document.querySelector('#linkPreview');
const linkPreviewText = document.querySelector('#linkPreviewText');
const copyLinkButton = document.querySelector('#copyLinkButton');
const installButton = document.querySelector('#installButton');
const toast = document.querySelector('#toast');
let selectedLink = '';
let selectedId = '';
let deferredInstallPrompt;

function normalizeNumber(value) {
  let raw = value.trim();
  if (raw.startsWith('00')) raw = raw.slice(2);
  raw = raw.replace(/^\+/, '');
  const digits = raw.replace(/\D/g, '');
  if (!digits) return { valid: false, digits: '', e164: '', error: '' };
  if (digits.length < 7) return { valid: false, digits, e164: `+${digits}`, error: 'That number looks too short.' };
  if (digits.length > 15) return { valid: false, digits, e164: `+${digits}`, error: 'International numbers can contain at most 15 digits.' };
  if (digits.startsWith('0')) return { valid: false, digits, e164: `+${digits}`, error: 'Use the country code instead of a leading 0.' };
  return { valid: true, digits, e164: `+${digits}`, error: '' };
}

function getPayload() {
  return { ...normalizeNumber(phoneInput.value), message: messageInput.value.trim() };
}

function makeCard(service) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'messenger-card';
  button.dataset.service = service.id;
  button.style.setProperty('--brand', service.color);
  button.innerHTML = `
    <span class="messenger-icon" style="--brand:${service.color}">
      <img src="${service.icon}" alt="" loading="lazy">
    </span>
    <span class="messenger-copy"><strong>${service.name}</strong><small>${service.note}</small></span>`;
  const img = button.querySelector('img');
  img.addEventListener('error', () => {
    const icon = img.parentElement;
    icon.classList.add('fallback');
    icon.textContent = service.fallback;
  });
  button.addEventListener('click', () => openService(service));
  return button;
}

function renderServices() {
  messengerGrid.replaceChildren(...services.map(makeCard));
  updateState();
}

function updateState() {
  const payload = getPayload();
  const hasInput = Boolean(phoneInput.value.trim());
  phoneField.classList.toggle('invalid', hasInput && !payload.valid && Boolean(payload.error));
  phoneError.textContent = hasInput ? payload.error : '';
  clearPhone.classList.toggle('hidden', !hasInput);
  characterCount.textContent = `${messageInput.value.length} / 500`;
  readyLabel.textContent = payload.valid ? `Ready for ${payload.e164}` : 'Enter a number to activate';
  messengerGrid.querySelectorAll('button').forEach(button => { button.disabled = !payload.valid; });

  if (selectedId && payload.valid) {
    const service = services.find(item => item.id === selectedId);
    selectedLink = service.build(payload);
    linkPreviewText.textContent = selectedLink;
  } else if (!payload.valid) {
    selectedId = '';
    selectedLink = '';
    linkPreview.classList.add('hidden');
    messengerGrid.querySelectorAll('.selected').forEach(card => card.classList.remove('selected'));
  }
}

function openService(service) {
  const payload = getPayload();
  if (!payload.valid) {
    phoneInput.focus();
    return;
  }
  selectedId = service.id;
  selectedLink = service.build(payload);
  messengerGrid.querySelectorAll('.messenger-card').forEach(card => card.classList.toggle('selected', card.dataset.service === service.id));
  linkPreviewText.textContent = selectedLink;
  linkPreview.classList.remove('hidden');
  window.location.href = selectedLink;
}

async function copySelectedLink() {
  if (!selectedLink) return;
  try {
    await navigator.clipboard.writeText(selectedLink);
    showToast('Link copied');
  } catch {
    const helper = document.createElement('textarea');
    helper.value = selectedLink;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.append(helper);
    helper.select();
    document.execCommand('copy');
    helper.remove();
    showToast('Link copied');
  }
}

let toastTimer;
function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

phoneInput.addEventListener('input', updateState);
messageInput.addEventListener('input', updateState);
clearPhone.addEventListener('click', () => {
  phoneInput.value = '';
  updateState();
  phoneInput.focus();
});
copyLinkButton.addEventListener('click', copySelectedLink);

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.classList.remove('hidden');
});
installButton.addEventListener('click', async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = undefined;
  installButton.classList.add('hidden');
});
window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = undefined;
  installButton.classList.add('hidden');
  showToast('PingLink installed');
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js'));
}

renderServices();

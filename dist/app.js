const services = [
  {
    id: 'whatsapp', name: 'WhatsApp', note: 'Web + app', color: '#25D366',
    icon: 'assets/whatsapp.png', fallback: 'W',
    build: ({ digits }) => `https://wa.me/${digits}`
  },
  {
    id: 'telegram', name: 'Telegram', note: 'Web + app', color: '#2AABEE',
    icon: 'assets/telegram.svg', fallback: 'T',
    build: ({ digits }) => `https://t.me/+${digits}`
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
    build: ({ e164 }) => `sms:${e164}`
  }
];

const phoneInput = document.querySelector('#phoneInput');
const countrySelect = document.querySelector('#countrySelect');
const phoneField = document.querySelector('#phoneField');
const phoneError = document.querySelector('#phoneError');
const clearPhone = document.querySelector('#clearPhone');
const messengerGrid = document.querySelector('#messengerGrid');
const readyLabel = document.querySelector('#readyLabel');
const linkPreview = document.querySelector('#linkPreview');
const linkPreviewText = document.querySelector('#linkPreviewText');
const copyLinkButton = document.querySelector('#copyLinkButton');
const installTriggers = [...document.querySelectorAll('.install-trigger')];
const installHint = document.querySelector('#installHint');
const toast = document.querySelector('#toast');
let selectedLink = '';
let selectedId = '';
let deferredInstallPrompt;
let countryEntries = [];

const countryDisplayNames = typeof Intl.DisplayNames === 'function'
  ? new Intl.DisplayNames([navigator.language || 'en'], { type: 'region' })
  : null;

function getCountryName(country) {
  try { return countryDisplayNames?.of(country) || country; } catch { return country; }
}

function getFlag(country) {
  return country.replace(/./g, character => String.fromCodePoint(127397 + character.charCodeAt(0)));
}

function getLocaleCountry() {
  const locales = [
    ...(Array.isArray(navigator.languages) ? navigator.languages : []),
    navigator.language,
    Intl.DateTimeFormat().resolvedOptions().locale
  ].filter(Boolean);

  for (const locale of locales) {
    try {
      const parsedLocale = new Intl.Locale(locale);
      const region = parsedLocale.region || parsedLocale.maximize().region;
      if (region) return region;
    } catch { /* Try the next browser or system locale. */ }
  }

  return 'US';
}

function populateCountries() {
  countryEntries = libphonenumber.getCountries()
    .map(country => ({ country, name: getCountryName(country), callingCode: libphonenumber.getCountryCallingCode(country) }))
    .sort((a, b) => a.name.localeCompare(b.name, navigator.language));
  const savedCountry = localStorage.getItem('pinglink-country');
  const preferredCountry = countryEntries.some(item => item.country === savedCountry)
    ? savedCountry
    : getLocaleCountry();

  countrySelect.replaceChildren(...countryEntries.map(item => {
    const option = document.createElement('option');
    option.value = item.country;
    option.textContent = `${getFlag(item.country)} ${item.name} (+${item.callingCode})`;
    return option;
  }));
  countrySelect.value = countryEntries.some(item => item.country === preferredCountry) ? preferredCountry : 'US';
  showSelectedCallingCode();
}

function showCountryChoices() {
  for (const item of countryEntries) {
    const option = countrySelect.querySelector(`option[value="${item.country}"]`);
    if (option) option.textContent = `${getFlag(item.country)} ${item.name} (+${item.callingCode})`;
  }
}

function showSelectedCallingCode() {
  showCountryChoices();
  const selected = countryEntries.find(item => item.country === countrySelect.value);
  const option = countrySelect.selectedOptions[0];
  if (!selected || !option) return;
  option.textContent = `+${selected.callingCode}`;
  countrySelect.setAttribute('aria-label', `Country code +${selected.callingCode}, ${selected.name}`);
}

function selectCountry(country) {
  if (!countryEntries.some(item => item.country === country)) return false;
  countrySelect.value = country;
  showSelectedCallingCode();
  return true;
}

function countryFromCallingCode(value) {
  const raw = value.trim();
  if (!raw.startsWith('+') && !raw.startsWith('00')) return '';
  const digits = (raw.startsWith('+') ? raw.slice(1) : raw.slice(2)).replace(/\D/g, '');
  if (!digits) return '';

  const matches = countryEntries
    .filter(item => digits.startsWith(item.callingCode))
    .sort((a, b) => b.callingCode.length - a.callingCode.length);
  if (!matches.length) return '';

  const longestCode = matches[0].callingCode;
  const longestMatches = matches.filter(item => item.callingCode === longestCode);
  const currentMatch = longestMatches.find(item => item.country === countrySelect.value);
  return (currentMatch || longestMatches[0]).country;
}

function showInstalledState() {
  installTriggers.forEach(button => {
    button.disabled = true;
    button.textContent = 'Installed';
  });
  installHint.textContent = 'PingLink is installed on this device.';
}

function normalizeNumber(value) {
  let raw = value.trim().replace(/\(0\)/g, '');
  const isInternational = raw.startsWith('+') || raw.startsWith('00');
  if (raw.startsWith('00')) raw = `+${raw.slice(2)}`;

  try {
    const parsed = libphonenumber.parsePhoneNumberFromString(raw, countrySelect.value);
    if (parsed) {
      const digits = parsed.number.slice(1);
      if (digits.length < 7) return { valid: false, digits, e164: parsed.number, error: 'That number looks too short.' };
      if (digits.length > 15) return { valid: false, digits, e164: parsed.number, error: 'International numbers can contain at most 15 digits.' };
      return { valid: true, digits, e164: parsed.number, error: '', country: parsed.country || countrySelect.value, nationalNumber: parsed.nationalNumber };
    }
  } catch { /* Fall back to digit normalization below. */ }

  raw = raw.replace(/^\+/, '');
  let digits = raw.replace(/\D/g, '');
  if (!digits) return { valid: false, digits: '', e164: '', error: '' };
  if (!isInternational) {
    digits = digits.replace(/^0+/, '');
    digits = `${libphonenumber.getCountryCallingCode(countrySelect.value)}${digits}`;
  }
  if (digits.length < 7) return { valid: false, digits, e164: `+${digits}`, error: 'That number looks too short.' };
  if (digits.length > 15) return { valid: false, digits, e164: `+${digits}`, error: 'International numbers can contain at most 15 digits.' };
  return { valid: true, digits, e164: `+${digits}`, error: '' };
}

function syncCountryFromInternationalInput() {
  const raw = phoneInput.value.trim();
  if (!raw.startsWith('+') && !raw.startsWith('00')) return;
  try {
    const parsed = libphonenumber.parsePhoneNumberFromString(raw.startsWith('00') ? `+${raw.slice(2)}` : raw);
    if (parsed?.country) {
      selectCountry(parsed.country);
      return;
    }
  } catch { /* Keep the selected country for incomplete input. */ }
  const callingCodeCountry = countryFromCallingCode(raw);
  if (callingCodeCountry) selectCountry(callingCodeCountry);
}

function setInternationalNumber(value) {
  try {
    const parsed = libphonenumber.parsePhoneNumberFromString(value);
    if (parsed) {
      if (parsed.country) selectCountry(parsed.country);
      phoneInput.value = parsed.nationalNumber;
      return;
    }
  } catch { /* Use the raw number as a fallback. */ }
  phoneInput.value = value.replace(/^\+/, '');
}

function extractSharedNumber(value) {
  const decoded = (() => {
    try { return decodeURIComponent(value); } catch { return value; }
  })();
  const candidates = decoded.match(/(?:\+|00)?\d[\d\s()./-]{5,}\d/g) || [];
  for (const candidate of candidates) {
    const normalized = normalizeNumber(candidate);
    if (normalized.valid) return normalized;
  }
  return null;
}

function getPayload() {
  return normalizeNumber(phoneInput.value);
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

function handleShareTarget() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('share_target') !== '1') return;

  const sharedContent = [params.get('text'), params.get('url'), params.get('title')]
    .filter(Boolean)
    .join(' ');
  const number = extractSharedNumber(sharedContent);

  history.replaceState({}, '', `${window.location.pathname}${window.location.hash}`);
  if (!number) {
    showToast('No phone number found in the shared content');
    phoneInput.focus();
    return;
  }

  setInternationalNumber(number.e164);
  updateState();
  showToast(`Shared number ready: ${number.e164}`);
  document.querySelector('.workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

phoneInput.addEventListener('input', () => {
  syncCountryFromInternationalInput();
  updateState();
});
countrySelect.addEventListener('change', () => {
  localStorage.setItem('pinglink-country', countrySelect.value);
  updateState();
  setTimeout(showSelectedCallingCode, 0);
});
countrySelect.addEventListener('pointerdown', showCountryChoices);
countrySelect.addEventListener('keydown', event => {
  if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) showCountryChoices();
});
countrySelect.addEventListener('blur', showSelectedCallingCode);
clearPhone.addEventListener('click', () => {
  phoneInput.value = '';
  updateState();
  phoneInput.focus();
});
copyLinkButton.addEventListener('click', copySelectedLink);

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installHint.textContent = 'Ready to install on this device.';
});

installTriggers.forEach(button => button.addEventListener('click', async () => {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = undefined;
    return;
  }
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  showToast(isIos ? 'In Safari: Share → Add to Home Screen' : 'Use your browser menu → Install PingLink');
}));

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = undefined;
  showInstalledState();
  showToast('PingLink installed');
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js'));
}

populateCountries();
renderServices();
handleShareTarget();

if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true) {
  showInstalledState();
}

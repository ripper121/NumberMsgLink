const translations = {
  en: {
    pageTitle: 'PingLink — Open a chat by phone number',
    metaDescription: 'Turn any international phone number into a one-tap messenger link.',
    brandHome: 'PingLink home',
    languageLabel: 'Language',
    install: 'Install',
    supportHeart: 'Support <span aria-hidden="true">♥</span>',
    createLink: 'Create a chat link',
    formTitle: 'Who do you want to message?',
    privacyPill: '<i></i> Stays on this device',
    phoneNumber: 'Phone number',
    countryCallingCode: 'Country and calling code',
    countryCodeLabel: 'Country code +{code}, {country}',
    clearPhone: 'Clear phone number',
    phoneHint: 'Choose a country, then enter the number. International numbers with + also work.',
    openWith: 'Open with',
    enterNumber: 'Enter a number to activate',
    readyFor: 'Ready for {number}',
    selectedLink: 'Selected link',
    copy: 'Copy',
    supportedServices: 'Supported services',
    supportedTitle: 'Six direct routes.<br>Zero saved contacts.',
    factFormatTitle: 'International format',
    factFormatCopy: 'Use a country code such as +49 or +1. PingLink removes spaces, brackets, and dashes for you.',
    factLinksTitle: 'App-aware links',
    factLinksCopy: 'Universal links open the web fallback where available. App-only links need the messenger installed.',
    factPrivacyTitle: 'Private by design',
    factPrivacyCopy: 'Your phone number is processed only in your browser and is never uploaded by PingLink.',
    installApp: 'Install the app',
    installTitle: 'Keep every messenger one tap away.',
    installCopy: 'Add PingLink to your home screen for the fastest route from a phone number to a new conversation. Once installed, share phone numbers or contact text directly to PingLink.',
    installPingLink: 'Install PingLink',
    installHint: 'Available in supported browsers.',
    footerNav: 'Legal and support links',
    legalNotice: 'Legal notice',
    disclaimer: 'Not affiliated with the listed messenger providers. Logos and names belong to their respective owners.',
    serviceWebApp: 'Web + app',
    serviceSignal: 'Web handoff · privacy may restrict',
    serviceViber: 'App required · phone deep link',
    serviceSkype: 'Legacy app link · support varies',
    serviceSmsName: 'SMS / Messages',
    serviceSms: 'Uses your default messaging app',
    installed: 'Installed',
    installedHint: 'PingLink is installed on this device.',
    tooShort: 'That number looks too short.',
    tooLong: 'International numbers can contain at most 15 digits.',
    linkCopied: 'Link copied',
    noSharedNumber: 'No phone number found in the shared content',
    sharedReady: 'Shared number ready: {number}',
    readyToInstall: 'Ready to install on this device.',
    iosInstall: 'In Safari: Share → Add to Home Screen',
    browserInstall: 'Use your browser menu → Install PingLink',
    appInstalled: 'PingLink installed'
  },
  de: {
    pageTitle: 'PingLink — Chat per Telefonnummer öffnen',
    metaDescription: 'Verwandle jede internationale Telefonnummer mit einem Fingertipp in einen Messenger-Link.',
    brandHome: 'PingLink-Startseite',
    languageLabel: 'Sprache',
    install: 'Installieren',
    supportHeart: 'Unterstützen <span aria-hidden="true">♥</span>',
    createLink: 'Chat-Link erstellen',
    formTitle: 'Wem möchtest du schreiben?',
    privacyPill: '<i></i> Bleibt auf diesem Gerät',
    phoneNumber: 'Telefonnummer',
    countryCallingCode: 'Land und Ländervorwahl',
    countryCodeLabel: 'Ländervorwahl +{code}, {country}',
    clearPhone: 'Telefonnummer löschen',
    phoneHint: 'Wähle ein Land und gib dann die Nummer ein. Internationale Nummern mit + funktionieren ebenfalls.',
    openWith: 'Öffnen mit',
    enterNumber: 'Nummer eingeben, um die Auswahl zu aktivieren',
    readyFor: 'Bereit für {number}',
    selectedLink: 'Ausgewählter Link',
    copy: 'Kopieren',
    supportedServices: 'Unterstützte Dienste',
    supportedTitle: 'Sechs direkte Wege.<br>Null gespeicherte Kontakte.',
    factFormatTitle: 'Internationales Format',
    factFormatCopy: 'Verwende eine Ländervorwahl wie +49 oder +1. PingLink entfernt Leerzeichen, Klammern und Bindestriche automatisch.',
    factLinksTitle: 'App-kompatible Links',
    factLinksCopy: 'Universelle Links öffnen, falls verfügbar, die Webversion. Reine App-Links benötigen den installierten Messenger.',
    factPrivacyTitle: 'Privatsphäre inklusive',
    factPrivacyCopy: 'Deine Telefonnummer wird nur in deinem Browser verarbeitet und niemals von PingLink hochgeladen.',
    installApp: 'App installieren',
    installTitle: 'Jeder Messenger nur einen Fingertipp entfernt.',
    installCopy: 'Füge PingLink zum Startbildschirm hinzu, um besonders schnell von einer Telefonnummer zu einer neuen Unterhaltung zu gelangen. Nach der Installation kannst du Telefonnummern oder Kontakttexte direkt mit PingLink teilen.',
    installPingLink: 'PingLink installieren',
    installHint: 'In unterstützten Browsern verfügbar.',
    footerNav: 'Rechtliche Hinweise und Support',
    legalNotice: 'Impressum',
    disclaimer: 'Keine Verbindung zu den aufgeführten Messenger-Anbietern. Logos und Namen gehören den jeweiligen Eigentümern.',
    serviceWebApp: 'Web + App',
    serviceSignal: 'Web-Weiterleitung · Privatsphäre kann Zugriff einschränken',
    serviceViber: 'App erforderlich · direkter Telefon-Link',
    serviceSkype: 'Älterer App-Link · Unterstützung variiert',
    serviceSmsName: 'SMS / Nachrichten',
    serviceSms: 'Verwendet deine Standard-Nachrichten-App',
    installed: 'Installiert',
    installedHint: 'PingLink ist auf diesem Gerät installiert.',
    tooShort: 'Diese Nummer scheint zu kurz zu sein.',
    tooLong: 'Internationale Nummern dürfen höchstens 15 Ziffern enthalten.',
    linkCopied: 'Link kopiert',
    noSharedNumber: 'Im geteilten Inhalt wurde keine Telefonnummer gefunden',
    sharedReady: 'Geteilte Nummer bereit: {number}',
    readyToInstall: 'Bereit zur Installation auf diesem Gerät.',
    iosInstall: 'In Safari: Teilen → Zum Home-Bildschirm',
    browserInstall: 'Browsermenü öffnen → PingLink installieren',
    appInstalled: 'PingLink installiert'
  }
};

function getInterfaceLanguage() {
  try {
    const savedLanguage = localStorage.getItem('pinglink-language');
    if (savedLanguage === 'de' || savedLanguage === 'en') return savedLanguage;
  } catch { /* Continue with the browser or system locale. */ }

  const locales = [
    ...(Array.isArray(navigator.languages) ? navigator.languages : []),
    navigator.language
  ].filter(Boolean);

  for (const locale of locales) {
    try {
      const language = new Intl.Locale(locale).language;
      if (language === 'de' || language === 'en') return language;
    } catch { /* Try the next browser or system locale. */ }
  }

  return 'en';
}

let interfaceLanguage = getInterfaceLanguage();

function translate(key, replacements = {}) {
  const template = translations[interfaceLanguage][key] ?? translations.en[key] ?? key;
  return Object.entries(replacements).reduce(
    (value, [name, replacement]) => value.replaceAll(`{${name}}`, replacement),
    template
  );
}

function applyTranslations() {
  document.documentElement.lang = interfaceLanguage;
  document.title = translate('pageTitle');
  languageSelect.value = interfaceLanguage;
  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = translate(element.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach(element => {
    element.innerHTML = translate(element.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
    element.setAttribute('aria-label', translate(element.dataset.i18nAriaLabel));
  });
  document.querySelectorAll('[data-i18n-content]').forEach(element => {
    element.setAttribute('content', translate(element.dataset.i18nContent));
  });
}

const services = [
  {
    id: 'whatsapp', name: 'WhatsApp', noteKey: 'serviceWebApp', color: '#25D366',
    icon: 'assets/whatsapp.png', fallback: 'W',
    build: ({ digits }) => `https://wa.me/${digits}`
  },
  {
    id: 'telegram', name: 'Telegram', noteKey: 'serviceWebApp', color: '#2AABEE',
    icon: 'assets/telegram.svg', fallback: 'T',
    build: ({ digits }) => `https://t.me/+${digits}`
  },
  {
    id: 'signal', name: 'Signal', noteKey: 'serviceSignal', color: '#3A76F0',
    icon: 'assets/signal.svg', fallback: 'S',
    build: ({ e164 }) => `https://signal.me/#p/${e164}`
  },
  {
    id: 'viber', name: 'Viber', noteKey: 'serviceViber', color: '#7360F2',
    icon: 'assets/viber.svg', fallback: 'V',
    build: ({ e164 }) => `viber://chat?number=${encodeURIComponent(e164)}`
  },
  {
    id: 'skype', name: 'Skype', noteKey: 'serviceSkype', color: '#00AFF0',
    icon: 'assets/skype.svg', fallback: 'S',
    build: ({ e164 }) => `skype:${e164}?chat`
  },
  {
    id: 'sms', nameKey: 'serviceSmsName', noteKey: 'serviceSms', color: '#34C759',
    icon: 'assets/messages.svg', fallback: 'M',
    build: ({ e164 }) => `sms:${e164}`
  }
];

const phoneInput = document.querySelector('#phoneInput');
const countrySelect = document.querySelector('#countrySelect');
const languageSelect = document.querySelector('#languageSelect');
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
let installedState = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

function createCountryDisplayNames() {
  return typeof Intl.DisplayNames === 'function'
    ? new Intl.DisplayNames([interfaceLanguage], { type: 'region' })
    : null;
}

let countryDisplayNames = createCountryDisplayNames();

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

function populateCountries(countryOverride = '') {
  countryEntries = libphonenumber.getCountries()
    .map(country => ({ country, name: getCountryName(country), callingCode: libphonenumber.getCountryCallingCode(country) }))
    .sort((a, b) => a.name.localeCompare(b.name, interfaceLanguage));
  const savedCountry = localStorage.getItem('pinglink-country');
  const preferredCountry = countryEntries.some(item => item.country === countryOverride)
    ? countryOverride
    : countryEntries.some(item => item.country === savedCountry)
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
  countrySelect.setAttribute('aria-label', translate('countryCodeLabel', {
    code: selected.callingCode,
    country: selected.name
  }));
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
    button.textContent = translate('installed');
  });
  installHint.textContent = translate('installedHint');
}

function setInterfaceLanguage(language) {
  if (language !== 'de' && language !== 'en') return;

  const currentCountry = countrySelect.value;
  interfaceLanguage = language;
  try { localStorage.setItem('pinglink-language', language); } catch { /* Continue without persistence. */ }

  countryDisplayNames = createCountryDisplayNames();
  applyTranslations();
  populateCountries(currentCountry);
  renderServices();

  if (selectedId) {
    messengerGrid.querySelector(`[data-service="${selectedId}"]`)?.classList.add('selected');
  }
  if (deferredInstallPrompt) installHint.textContent = translate('readyToInstall');
  if (installedState) showInstalledState();
}

function normalizeNumber(value) {
  let raw = value.trim().replace(/\(0\)/g, '');
  const isInternational = raw.startsWith('+') || raw.startsWith('00');
  if (raw.startsWith('00')) raw = `+${raw.slice(2)}`;

  try {
    const parsed = libphonenumber.parsePhoneNumberFromString(raw, countrySelect.value);
    if (parsed) {
      const digits = parsed.number.slice(1);
      if (digits.length < 7) return { valid: false, digits, e164: parsed.number, error: translate('tooShort') };
      if (digits.length > 15) return { valid: false, digits, e164: parsed.number, error: translate('tooLong') };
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
  if (digits.length < 7) return { valid: false, digits, e164: `+${digits}`, error: translate('tooShort') };
  if (digits.length > 15) return { valid: false, digits, e164: `+${digits}`, error: translate('tooLong') };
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
  const serviceName = service.nameKey ? translate(service.nameKey) : service.name;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'messenger-card';
  button.dataset.service = service.id;
  button.style.setProperty('--brand', service.color);
  button.innerHTML = `
    <span class="messenger-icon" style="--brand:${service.color}">
      <img src="${service.icon}" alt="" loading="lazy">
    </span>
    <span class="messenger-copy"><strong>${serviceName}</strong><small>${translate(service.noteKey)}</small></span>`;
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
  readyLabel.textContent = payload.valid
    ? translate('readyFor', { number: payload.e164 })
    : translate('enterNumber');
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
    showToast(translate('linkCopied'));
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
    showToast(translate('linkCopied'));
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
    showToast(translate('noSharedNumber'));
    phoneInput.focus();
    return;
  }

  setInternationalNumber(number.e164);
  updateState();
  showToast(translate('sharedReady', { number: number.e164 }));
  document.querySelector('.workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

phoneInput.addEventListener('input', () => {
  syncCountryFromInternationalInput();
  updateState();
});
languageSelect.addEventListener('change', () => setInterfaceLanguage(languageSelect.value));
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
  installHint.textContent = translate('readyToInstall');
});

installTriggers.forEach(button => button.addEventListener('click', async () => {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = undefined;
    return;
  }
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  showToast(isIos ? translate('iosInstall') : translate('browserInstall'));
}));

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = undefined;
  installedState = true;
  showInstalledState();
  showToast(translate('appInstalled'));
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js'));
}

applyTranslations();
populateCountries();
renderServices();
handleShareTarget();

if (installedState) showInstalledState();

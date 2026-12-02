# PingLink

PingLink is a mobile-first installable web app that turns an international phone number into a direct messenger link.

Supported launch targets:

- WhatsApp
- Telegram
- Signal
- Viber
- Skype
- SMS / the device's default Messages app

Phone numbers stay in the browser. The static site lives in `dist/` and can be served by any local web server.

The country selector is generated from bundled `libphonenumber-js` metadata and is preselected from the browser/system locale, including language-only locales such as `de` or `en`. A manual selection is remembered. Users can enter a national number after choosing a country or paste a complete international number beginning with `+`.

The closed selector shows only the calling code. Opening it reveals the country names and flags. Pasting an international prefix such as `+49` or `0049` immediately selects Germany, even before the rest of the phone number is complete.

When installed on a platform that supports Web Share Target, PingLink appears in the device share sheet. Sharing text, a URL, or a contact snippet containing an international phone number opens PingLink with that number prefilled.

## Preview locally

```powershell
python -m http.server 8080 --directory dist
```

Then open `http://localhost:8080`.

## Notes

- Use a full international number including the country code.
- Messenger apps may refuse a link when the number has no account or privacy settings prevent lookup.
- Viber and Skype use app URI schemes and require a compatible installed client.

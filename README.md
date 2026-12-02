# PingLink

PingLink is a mobile-first installable web app that turns an international phone number into a direct messenger link.

Supported launch targets:

- WhatsApp
- Telegram
- Signal
- Viber
- Skype
- SMS / the device's default Messages app

Phone numbers and draft messages stay in the browser. The static site lives in `dist/` and can be served by any local web server.

## Preview locally

```powershell
python -m http.server 8080 --directory dist
```

Then open `http://localhost:8080`.

## Notes

- Use a full international number including the country code.
- Prefilled messages are supported by WhatsApp, Telegram, and SMS.
- Messenger apps may refuse a link when the number has no account or privacy settings prevent lookup.
- Viber and Skype use app URI schemes and require a compatible installed client.

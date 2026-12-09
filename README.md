# Shiv Privacy Blur for WhatsApp Web

A Chromium browser extension that blurs WhatsApp Web messages and other selected areas until you hover over them. This can help keep conversations private when someone might glance at your screen.

## Features

- Blur message bubbles, the chat list, the chat header, and the message composer.
- Reveal a message bubble while hovering over it.
- Adjust blur strength from 3px to 20px.
- Toggle blurring with **Alt+B** or from the extension popup.
- Preferences are saved with the browser's `storage.sync` API.

## Install from source

1. Download or clone this repository.
2. Open `chrome://extensions` in Chrome or a compatible Chromium browser.
3. Turn on **Developer mode**.
4. Select **Load unpacked** and choose this project folder.
5. Open or refresh [WhatsApp Web](https://web.whatsapp.com/).

## Use

Select the extension icon to configure which areas are blurred and adjust the blur strength. Hover over a message bubble to reveal it. Press **Alt+B** to turn the blur on or off.

## Privacy

The extension uses the `storage` permission to save your preferences. Its source contains no analytics or code that sends conversation content to an external service. WhatsApp Web itself remains a third-party service and is subject to its own privacy practices.

## Project files

- `manifest.json` — extension metadata and content-script registration.
- `content.js` / `content.css` — blur behavior and styling on WhatsApp Web.
- `popup.html` / `popup.js` / `popup.css` — extension settings popup.
- `icons/` — extension icons.

By Shiv Computer.

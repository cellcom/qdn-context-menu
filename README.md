# QDN Context Menu Extension

Right-click any phone number to search it in QDN. Works on Chrome and Edge.

## Development

1. Go to `chrome://extensions` (or `edge://extensions`)
2. Enable **Developer mode**
3. Click **Load unpacked** and select this folder
4. After editing files, click the reload icon on the extension card

## Publishing

Run `publish.ps1` to create a ZIP in `Cellcom.Qdn.Web/wwwroot/web-extension/`. The install page is served at `/web-extension/`.

## Phone Number Detection

The context menu appears when:

- The user **selects** text that is a valid phone number (digits, spaces, `-`, `+` only; 9-20 digits after filtering)
- The user **hovers** over an element containing a phone number and right-clicks (no selection needed)

All non-digit characters are stripped before opening QDN.

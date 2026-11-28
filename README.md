<div align="center">

# QRDrop

**Scan a QR code. Send text, photos and files between your phone and PC.**
Direct device to device. No upload, no account, no app to install.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Shri7ul/qrdrop)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/Shri7ul/qrdrop)

![license](https://img.shields.io/badge/license-MIT-2748FF)
![size](https://img.shields.io/badge/single%20file-175%20KB-0E9F6E)
![deps](https://img.shields.io/badge/runtime%20dependencies-0-FF6A3D)
![webrtc](https://img.shields.io/badge/transport-WebRTC-111)

</div>

---

## The problem

You need to get a link, a screenshot or a PDF from your phone to your computer. So you email it to yourself, open WhatsApp Web, or plug in a cable. It takes a minute every time, and you do it ten times a week.

QRDrop does it in about five seconds:

1. Open the site on your PC. A QR code appears.
2. Scan it with your phone camera.
3. Type, paste or pick files. They show up on the other device instantly. Tap **Copy** or **Download**.

It works both ways, so you can send from the PC to the phone too.

## Why you will like it

- **Nothing to install.** It is one web page. It works on Android, iPhone, Windows, macOS and Linux.
- **Private by design.** Files travel straight between your two devices over an encrypted WebRTC connection. They never touch a server, so there is nothing to leak or delete.
- **Works from anywhere.** Unlike local-network tools, your phone can be on mobile data and your PC on home Wi-Fi.
- **You stay in control.** The PC shows an **Allow / Deny** prompt before any device can connect.
- **Real transfer UI.** Live progress with speed, image previews, drag and drop anywhere on the page, and `Ctrl+V` to paste screenshots.
- **One file.** The whole app, including its two libraries, is a single `index.html`. Host it on anything that serves static files.

## Screenshots

<table>
<tr>
<td width="50%"><img src="docs/ui-pairing.png" alt="Pairing screen with QR code"></td>
<td width="50%"><img src="docs/ui-dark.png" alt="Dark mode"></td>
</tr>
<tr>
<td align="center"><sub>Pair by scanning the QR code</sub></td>
<td align="center"><sub>Light and dark themes follow your system</sub></td>
</tr>
</table>

<p align="center"><img src="docs/ui-mobile.png" alt="QRDrop on a phone" width="300"></p>

## Deploy your own in one minute

Pick one:

- **Vercel:** click the Deploy with Vercel button above, or run `npx vercel --prod` in this folder.
- **Netlify:** click the Deploy to Netlify button, or drag this folder onto [app.netlify.com/drop](https://app.netlify.com/drop).
- **GitHub Pages, Cloudflare Pages, any static host:** upload `index.html`. That is the whole app.

It must be served over **HTTPS** (all of the hosts above do this for free). Browsers require it for WebRTC and the clipboard.

### Use your own domain

On Vercel, open the project, go to **Settings → Domains** and add a subdomain such as `drop.yourdomain.com`. Then add the CNAME record Vercel shows you at your DNS provider.

## How it works

```
   PC browser                                     Phone browser
  ┌───────────┐     1. QR contains PC's id       ┌───────────┐
  │  QRDrop   │ ───────────────────────────────▶ │  QRDrop   │
  └─────┬─────┘                                  └─────┬─────┘
        │        2. tiny handshake (PeerJS)            │
        └──────────────▶  signaling  ◀─────────────────┘
        │                                              │
        └══════ 3. direct encrypted WebRTC link ═══════┘
                  text and files go here only
```

1. The PC page registers a random id and puts it in the QR code.
2. Your phone opens that link. A small public signaling server (PeerJS) helps the two browsers find each other. It only sees connection setup data, never your content.
3. The browsers open a direct WebRTC data channel. Files are split into 64 KB chunks, streamed with back-pressure, and rebuilt on the other side.

## Privacy and security

- Transfers are encrypted in transit (WebRTC uses DTLS).
- Your files are never uploaded to any server and are never stored anywhere. Close the tab and they are gone from memory.
- The connection id is random and unguessable, and every new device needs your approval on the PC.
- Press **Reset code** to invalidate the current QR code immediately.
- Treat the QR code like a door key. Do not post a screenshot of it while a session is open.

## Good to know

QRDrop is honest about what it is. A few limits to be aware of:

- **Both devices must be online with the page open.** There is no cloud storage. If you need to drop a file and pick it up later, this is not the tool.
- **Very strict networks can block direct connections** (some mobile carriers, locked-down office Wi-Fi). Direct WebRTC needs a TURN relay in those cases. See [Self-hosting the signaling server](#self-hosting-the-signaling-server-and-turn) below.
- **Received files are held in browser memory** until you download them, so very large files (several GB) can be a problem on phones.
- Pairing uses the free public PeerJS server by default. It is great for personal use. For heavy or business use, run your own.

## Self-hosting the signaling server and TURN

You can point QRDrop at your own [PeerJS server](https://github.com/peers/peerjs-server) and add a TURN server without changing any code. Set `window.QRDROP_PEER` before the app script runs, for example in a small `<script>` tag at the top of `index.html`:

```html
<script>
  window.QRDROP_PEER = {
    host: 'peer.example.com', port: 443, path: '/', secure: true,
    config: { iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'turn:turn.example.com:3478', username: 'user', credential: 'pass' }
    ]}
  };
</script>
```

## Develop

The readable source lives in `src/index.src.html`. `build.mjs` inlines the two libraries and writes the deployable `index.html`.

```bash
git clone https://github.com/Shri7ul/qrdrop.git
cd qrdrop
npm install
npm run build        # regenerates index.html
npx serve .          # or any static server, then open it in two browsers
```

Built with [PeerJS](https://peerjs.com) for WebRTC and [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) for the QR code. No framework, no bundler, no tracking.

## Roadmap

- [ ] Optional end-to-end passcode on top of the connection
- [ ] Resume interrupted transfers
- [ ] Installable PWA with a phone share-sheet target
- [ ] Multiple devices in one room with a device list

Ideas and pull requests are welcome. Open an issue first for anything big.

## Contributing

1. Fork the repo and create a branch.
2. Edit `src/index.src.html`, then run `npm run build`.
3. Test with two browser windows (or a phone), then open a pull request.

## License

[MIT](LICENSE). Use it, fork it, ship it.

---

<div align="center">

**Built by [Shriful](https://shriful.tech)** &nbsp;·&nbsp; [GitHub @Shri7ul](https://github.com/Shri7ul) &nbsp;·&nbsp; [shriful.tech](https://shriful.tech)

If QRDrop saved you a trip to WhatsApp Web, a star helps other people find it.

</div>

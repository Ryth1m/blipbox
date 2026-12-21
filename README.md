# blipbox

anonymous messages + drawings, straight to your inbox. soft + happy look (warm cream / orange / yellow / teal, with a softened dark mode), EN / SR toggle, full in-browser drawing studio.

```
blipbox/
├── index.html                 the whole page + drawing studio
├── config/socials.js          ★ your keys, links, chips, page text (EN + SR)
├── config/socials.example.js  blank template to copy
├── css/theme.css              old base styles
├── css/cyber.css              earlier cyber skin (kept as a base)
├── css/soft.css               ★ the look — colors are at the top
├── css/sparkle.css            ✦ twinkles, shimmer, glow (delete it + the SPARKLE script to remove)
├── css/studio.css             drawing-studio upgrade: stamps, fullscreen studio mode, dice, sfx
└── EMAILJS_TEMPLATE.txt       paste into emailjs
```

## setup (3 steps)
1. **emailjs.com** — add a service (Gmail), create a template from `EMAILJS_TEMPLATE.txt` (needs `{{message}}` `{{drawing}}` `{{sent_at}}`), copy Service ID / Template ID / Public Key into `config/socials.js`.
2. **imgbb.com** — Account → API → copy key into `config/socials.js`. drawings auto-delete from imgbb after `expirationSeconds` (default 86400 = 24h; min 60, max 15552000). open the drawing link from your email within that time, or save it.
3. **deploy** — GitHub Pages or Netlify drag-and-drop. or open `index.html` locally to test.

## customise
- text, chips, links: `config/socials.js` (`text` = English, `text_sr` = Serbian, chip `label_sr`)
- colours: top of `css/soft.css` (light and dark blocks)
- the page opens in the light theme; the ☾ button switches to dark. language is picked from the browser and remembered.

## studio features
- **studio mode** (⛶ or the fullscreen button): edge-to-edge drawing, Esc exits, page scroll is locked
- **opacity**, **custom colors** (rainbow +, saved to recent), **stamps**, **mirror** (|↔|), **flip view** (⇄), **stylus pressure** (✍, pen only)
- **pan/zoom**: Space+drag or middle-drag, Ctrl+wheel, two-finger pinch/pan on touch
- **shortcuts**: B pen · E eraser · I picker · G fill · [ ] size (Shift = x5) · Alt+click eyedropper · Ctrl+Z / Ctrl+Y / Ctrl+Shift+Z · hold Space to pan
- 🎲 prompt dice, 🔊 retro sound toggle (off by default), click the hero star for a surprise

## sparkle
- twinkling background stars, shimmering headline, glowing buttons, star bursts on tap and after sending, mouse sparkle trail (never over the canvas)
- everything stops automatically for people with "reduce motion" turned on

## built-in protection
- honeypot field catches simple bots
- 30 s cooldown per browser between blips, 500 char limit

## security (read this)
a static site has no secret place to keep keys, so **anything in `socials.js` is public** once deployed.
- **emailjs**: public key is meant to be public. in the emailjs dashboard → Account → Security, **restrict allowed domains** to your site and turn on rate limiting.
- **imgbb**: the key can be abused by anyone who copies it. **regenerate it** if it was ever pushed to a public repo, and treat it as low-value (it only uploads images).
- never put passwords or private tokens in this repo.

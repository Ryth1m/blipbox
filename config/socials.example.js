// ============================================================
//  config/socials.example.js
//  copy this to socials.js and fill in YOUR keys.
//  (a static site ships these keys to the browser — see README "security")
// ============================================================
const BLIPBOX_CONFIG = {
  emailjs: { publicKey: 'YOUR_EMAILJS_PUBLIC_KEY', serviceId: 'service_xxxxxxx', templateId: 'template_xxxxxxx' },
  imgbb:   { apiKey: 'YOUR_IMGBB_KEY', expirationSeconds: 86400 },  // auto-delete drawings after 24h
  links: { kofi: '', instagram: '', roblox: '', tiktok: '' },
  chips: [ { icon: '</>', label: 'what you do', label_sr: 'sta radis', link: '' } ],
  text:    { headline_line1: 'hey! drop', headline_line2: 'me a blip.', subtitle: 'about you', placeholder: 'ask me anything...', kofi_label: '☕ support me on ko-fi' },
  text_sr: { headline_line1: 'hej! ostavi', headline_line2: 'mi blip.', subtitle: 'o tebi', placeholder: 'pitaj me bilo šta...', kofi_label: '☕ podrži me na ko-fi' },
};

// ============================================================
//  config/socials.js  ← THE ONLY FILE YOU EDIT
// ============================================================
const BLIPBOX_CONFIG = {

  // -- emailjs (emailjs.com — free) -------------------------
  emailjs: {
    publicKey:  'ZrZDs1KOG2AvAfoQU',   // Account → Public Key
    serviceId:  'service_jo2laxr',           // Email Services → Service ID
    templateId: 'template_bgoutxr',          // Email Templates → Template ID
  },

  // -- imgbb (imgbb.com — free, for drawings) ---------------
  imgbb: {
    apiKey: 'ca80da132948cdca0fc24391fc35f26e',
    expirationSeconds: 86400,   // drawings auto-delete from ImgBB after this long (60 – 15552000). 86400 = 24h
  },

  // -- your links -------------------------------------------
  links: {
    kofi:    'https://ko-fi.com/ryth1ms',
    instagram: 'https://instagram.com/k._.mark0',
    roblox:  'https://www.roblox.com/users/525456810/profile',
    tiktok:  'https://www.tiktok.com/@ryth1m',
  },

  // -- chips (label_sr = Serbian label, optional) ----------
  chips: [
    { icon: '</>', label: 'Python dev',  label_sr: 'Python programer', link: '' },
    { icon: '◉',   label: 'Voice actor', label_sr: 'Glasovni glumac',  link: '' },
    { icon: '19',  label: 'years old',   label_sr: 'godina',           link: '' },
    { icon: '✎',   label: 'Writer',      label_sr: 'Pisac',            link: '' },
  ],

  // -- page text --------------------------------------------
  text: {
    headline_line1: 'hey! drop',
    headline_line2: 'me a blip.',
    subtitle: `i'm Ryth1m / Marko. i make games in Roblox and Python, love sea bunnies, and do a lot of random things. this page is yours — ask anything, say hi, or just draw something.`,
    placeholder: `ask me about anything really...`,
    kofi_label:  '☕ support me on ko-fi',
  },

  // -- page text (Serbian) ----------------------------------
  text_sr: {
    headline_line1: 'hej! ostavi',
    headline_line2: 'mi blip.',
    subtitle: `ja sam Ryth1m / Marko. pravim igrice u Robloxu i Pythonu, volim morske zečeve i radim razne nasumične stvari. ovo je tvoja stranica — pitaj bilo šta, pozdravi se ili samo nešto nacrtaj.`,
    placeholder: `pitaj me bilo šta...`,
    kofi_label:  '☕ podrži me na ko-fi',
  },

};

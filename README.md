# La Dolce Café — Website

Website for **La Dolce Café**, an Italian beach café on Palolem Beach, South Goa.
Built as the Website Development final project (IIM Bangalore BBA – DBE).

**Live site:** https://sakshmohri08.github.io/la-dolce-cafe/

## Pages
| Page | File | What it does |
|------|------|--------------|
| Home | `index.html` | Hero, intro, signature dishes, testimonials slider, gallery preview, booking call-to-action |
| About Us | `about.html` | Café story, values, opening hours, location |
| Menu | `menu.html` | 21 items in 5 categories with tab filtering |
| Gallery | `gallery.html` | Filterable photo grid with a lightbox (keyboard arrows + Esc) |
| Reserve / Contact | `reserve.html` | Validated booking form that sends the booking via WhatsApp, contact details, Google Map |

## Tech
- HTML5, CSS3 (custom properties, Flexbox, Grid, media queries), vanilla JavaScript
- Google Fonts (Cormorant Garamond, Jost)
- WhatsApp click-to-chat (`wa.me`) links for bookings, since GitHub Pages has no server
- Google Maps embed
- Photos from Unsplash
- Hosted on GitHub Pages

## Structure
```
la-dolce-cafe/
├── index.html
├── about.html
├── menu.html
├── gallery.html
├── reserve.html
├── css/style.css
├── js/script.js
└── images/ (logo, wordmark, favicon)
```

## Editing
- WhatsApp number: change `WHATSAPP_NUMBER` at the top of `js/script.js`, and the `wa.me` / `tel:` links in the HTML.
- Brand colours: the `:root` variables at the top of `css/style.css`.

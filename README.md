# 🌿 Local Greenz Market — Homepage v2

**Homepage only · WhatsApp ordering · Shopify store link**

---

## 📁 Structure

```
greenz-v2/
├── index.html           ← Single-page homepage
├── css/main.css         ← Full design system
├── js/main.js           ← Interactions, reveal animations
├── images/
│   └── logo.png         ← ⚠️ ADD YOUR LOGO HERE
├── Dockerfile
├── docker-compose.yml
└── nginx.conf
```

---

## 🔧 Setup (2 things to update)

### 1. Add your logo
Place your logo at: `images/logo.png`
Recommended: **240 × 80px**, transparent background PNG.

### 2. Replace placeholders

| Find | Replace with |
|------|------|
| `YOUR_SHOPIFY_URL` | Your Shopify store URL e.g. `https://localgreenz.myshopify.com` |
| `254700000000` | Your real WhatsApp number (no + sign) |
| `hello@localgreenz.co.ke` | Your real email |

Run this to find all occurrences:
```bash
grep -rn "YOUR_SHOPIFY_URL\|254700000000" --include="*.html" --include="*.js"
```

---

## 🚀 Run with Docker

```bash
# Start
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

→ Site live at **http://localhost** or **http://localhost:8080**

---

## 🎨 Colour Reference (from logo)

| Token | Value | Use |
|-------|-------|-----|
| `--g-deep` | `#2C5F1A` | Buttons, nav, deep brand |
| `--g-mid` | `#3D7A23` | Italic text, accents |
| `--gold` | `#C8A227` | Labels, highlights |
| `--cream` | `#F5F0E8` | Main background |
| `--ink` | `#1C1C14` | Body text |

---

## 🗂 Page Sections

1. **Nav** — Logo · Links · Shopify button · WhatsApp button
2. **Hero** — Headline + WhatsApp primary CTA + Shopify secondary link
3. **Ticker** — Scrolling brand values
4. **Philosophy** — "Growing starts here" — three nopes
5. **Harmony** — "We don't shout. We simplify."
6. **Essentials** — 4 product category cards linking to Shopify
7. **Saver Bag** — Feature section with WhatsApp order button
8. **Community** — 3 testimonials + WhatsApp CTA
9. **Greenz Circle** — Email signup + WhatsApp alternative
10. **Final CTA** — WhatsApp + Shopify dual CTA
11. **Footer** — Links to Shopify collections
12. **Floating WhatsApp** — Always-visible order button

---

## 📦 Deployment to Production

```bash
# On your VPS
git clone / scp your files
cd greenz-v2
docker-compose up -d
```

Point your domain A record → server IP, then update `nginx.conf`:
```nginx
server_name localgreenz.co.ke www.localgreenz.co.ke;
```

*Clean. Honest. Nairobi.* 🌿

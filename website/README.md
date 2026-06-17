# Shawn Kanungo Digital — Landing Page

A complete, mobile-responsive landing page for Shawn Kanungo's digital products, coaching services, and Personal Brand Accelerator program.

## Features

- **Hero Section** — Value prop, stats, visual card showing metrics dashboard
- **Problem Section** — Paint-point framing for aspiring creators
- **Product Showcase** — 3 digital products (templates, calendars, swipe files) + bundle
- **Coaching Section** — 1:1 brand audit sessions and 3-pack accelerator
- **Accelerator Program** — 8-week cohort program with timeline visual
- **Testimonials** — Social proof from past clients
- **Email Capture** — Waitlist signup form
- **FAQ** — Expandable accordion
- **Stripe Integration** — Payment buttons ready for Stripe Checkout
- **Mobile Responsive** — Fully responsive down to mobile widths

## File Structure

```
website/
├── index.html          # Main landing page
├── css/
│   └── styles.css      # All styles (dark theme, responsive)
├── js/
│   └── scripts.js      # Stripe, email capture, nav, FAQs, toasts
├── assets/             # (optional — for images, icons, etc.)
└── _headers            # Cloudflare Pages headers config
```

## Deployment: Cloudflare Pages

### Option 1: CLI (recommended)

1. Install Wrangler CLI:
   ```bash
   npm install -g wrangler
   ```

2. Login to Cloudflare:
   ```bash
   wrangler login
   ```

3. Deploy from the `website/` directory:
   ```bash
   cd /home/team/shared/shawn-project/website
   wrangler pages deploy .
   ```

4. Follow the prompts — project name: `shawn-kanungo-digital`

### Option 2: Cloudflare Dashboard

1. Go to **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages**
2. Connect your Git repository or upload the `website/` directory directly
3. Build settings:
   - **Build command:** (leave blank — static site)
   - **Build output directory:** `/` (or `.`)
4. Deploy

### Custom Domain (optional)

Add a custom domain in Cloudflare Pages settings → **Custom domains**.

## Stripe Configuration

Before going live:

1. Replace the Stripe publishable key in `js/scripts.js`:
   ```js
   stripePublishableKey: 'pk_live_YOUR_LIVE_KEY'
   ```

2. Set up a backend endpoint that creates Stripe Checkout Sessions:
   ```
   POST /api/create-checkout-session
   Body: { priceId: "price_xxx" }
   Response: { sessionId: "cs_xxx" }
   ```

3. Uncomment the live checkout logic in the `redirectToCheckout()` function.

### Stripe Price IDs

Update the `prices` object in `CONFIG` with your actual Stripe Price IDs:

| Product Key         | Product Name                         | Suggested Price |
|---------------------|---------------------------------------|-----------------|
| `prod_strategy`     | Content Strategy Template Pack        | $47             |
| `prod_calendar`     | Content Calendar System               | $27             |
| `prod_swipe`        | Swipe File Bundle                     | $37             |
| `bundle_starter`    | Complete Creator Starter Bundle       | $67             |
| `coaching_audit`    | Brand Audit & Strategy Session        | $197            |
| `coaching_accel`    | Growth Accelerator (3-session)        | $497            |

## Email Capture (Waitlist)

The waitlist form posts to `/api/waitlist`. Set up a serverless function (or use the automation-specialist's email marketing system) to:

1. Accept POST requests with `{ name, email, source }`
2. Add the contact to your email list (Mailchimp, ConvertKit, etc.)
3. Send a welcome email

For Cloudflare Pages, create a `/functions/api/waitlist.js` serverless function:

```js
export async function onRequest(context) {
  const { request } = context;
  const { name, email } = await request.json();
  // Add to email provider API...
  return new Response(JSON.stringify({ ok: true }), {
    headers: { 'Content-Type': 'application/json' }
  });
}
```

## Customization

- **Colors**: Edit CSS custom properties in `:root` in `styles.css`
- **Content**: Edit text in `index.html`
- **Pricing**: Update the `CONFIG.prices` object in `scripts.js`
- **Testimonials**: Edit the testimonial cards in `index.html`
# RASPURNA by Prem & Honey — React website

A multi-page React + Vite website for RASPURNA, styled around the supplied burgundy, gold and ivory identity.

## Pages included

- `/` — Home
- `/our-story` — Our Story
- `/menu` — The Menu / Collections
- `/our-craft` — Our Craft
- `/gallery` — Gallery with image lightbox
- `/contact` — Contact and enquiry form
- `/faq` — Frequently Asked Questions
- `/privacy` — Privacy notice starter
- `/terms` — Website terms starter
- Unknown routes show a designed 404 page.

The site uses a small client-side history router and does not require an additional routing package. It presents three primary offerings: artisanal ice cream, botanical desserts and wood-fired pizzas. Direct page loads and refreshes are supported by the included rewrites for Netlify, Vercel and Apache/Hostinger.

## Run locally

Use Node.js 20 or later.

```bash
npm install
npm run dev
```

Open the local address printed by Vite (usually `http://localhost:5173`). Do not open `index.html` directly from the file manager.

## Production build

```bash
npm run build
npm run preview
```

Publish the contents of the `dist` directory.

## Hosting rewrites

- Netlify: `public/_redirects`
- Vercel: `vercel.json`
- Apache / Hostinger: `public/.htaccess`

For another hosting provider, configure unknown page paths to fall back to `/index.html`.

## Edit brand content

Edit `src/data/siteContent.js`:

- `story`: approved brand story.
- `products`: actual flavours / product items. Each item can include `id`, `name`, `category`, `description`, `ingredients`, `price`, `image` and `alt`.
- `contactEmail`, `phone`, `address`, `instagram`: confirmed brand contact information. Set `whatsapp` to the verified full WhatsApp chat URL (for example, a `https://wa.me/...` link).
- `formEndpoint`: a JSON POST endpoint for receiving enquiry form submissions.

Product names, flavours, ingredients, prices, testimonials and business contact details were not invented. The original Claude artifact was not accessible when this project was created. The Menu page presents the three confirmed offering categories: **Artisanal Ice Cream**, **Botanical Desserts** and **Wood-Fired Pizzas**. Detailed menus, flavours, ingredients and prices remain editable when approved information is available.

The contact form validates fields in the browser but will show a clear setup notice until `formEndpoint` is configured. It does not pretend to have sent an enquiry without a connected endpoint.

## Before launch

1. Add the approved story, flavour list, descriptions and pricing.
2. Add verified phone, email, address and social links.
3. Connect the enquiry form to a real endpoint and test delivery.
4. Replace the temporary Unsplash reference photographs with approved RASPURNA product photography.
5. Review the Privacy and Terms pages with the brand owner / legal adviser; these are clearly marked as starter copy.
6. Add the final production domain to canonical, Open Graph and sitemap metadata; a sitemap is intentionally not shipped until the real domain is known.
7. Test all routes on the chosen hosting provider after deployment.

## Design system

- Burgundy `#570813`
- Royal gold `#D9A83E`
- Warm ivory `#FAF3E7`
- Pistachio `#A8B68D`
- Soft rose `#DDA99F`
- Deep cocoa `#38231D`

Typography: Cormorant Garamond + DM Sans.


## Brand artwork and collections
The original lotus emblem and RASPURNA wordmark have been extracted from the supplied burgundy card image. The site uses `public/images/raspurna-logo-lockup.png` for the full lockup, `public/images/raspurna-wordmark.png` for the header and `public/images/raspurna-favicon.png` for the favicon. The three primary collections and their images are editable in `src/data/siteContent.js`.

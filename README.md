# PRECISION AUTO SERVICE

> **Official Informational Corporate Website**  
> Established 1969 • Kolhapur, Maharashtra, India  
> *"Trusted Automotive Care Since 1969"* • *"A Legacy of Automotive Excellence"*

---

## 1. Project Overview & Architectural Standards

This project is a modern, responsive, static corporate website for **PRECISION AUTO SERVICE**, an automobile service centre and automotive products distributor in Kolhapur, Maharashtra, founded in 1969.

### Strict Functional & Informational Governance
- **Informational Only**: The website is purely an informational business profile and digital identity platform.
- **Zero Online Transactions / E-Commerce**: No online booking, service request forms, customer registrations, shopping carts, payment gateways, databases, or automated chatbots.
- **Direct Business Contacts**: Verified telephone dialer (`0231-2520818`), official email (`precisionauto1969@gmail.com`), and Instagram profile (`@precisionautokop`).

---

## 2. Technology Stack

- **Framework**: [Astro 5.x](https://astro.build/) (`output: 'static'`)
- **Language**: TypeScript (Strict mode enabled)
- **Styling**: Tailwind CSS with custom automotive tokens
- **Icons**: Lucide Icons
- **SEO & Structured Data**: Schema.org `AutomotiveBusiness` JSON-LD, XML Sitemap (`@astrojs/sitemap`), and canonical `robots.txt`
- **Hosting Target**: Cloudflare Pages / Static CDN

---

## 3. Brand Identity & Color Palette

| Token | Hex | Role |
| :--- | :--- | :--- |
| `charcoal` (Primary Background) | `#17191C` | Deep charcoal foundation |
| `graphite` (Card Background) | `#24282D` | Elevated modules, cards |
| `text-primary` | `#FFFFFF` | High-contrast headlines & text |
| `text-muted` | `#B8BEC5` | Secondary text, specifications |
| `accent-silver` | `#AEB6BF` | Metallic industrial accent |
| `heritage-gold` | `#C5A059` / `#E2C68A` | Subdued gold honoring the 1969 heritage |

---

## 4. Website Information Architecture

| Route | Page | Purpose & Scope |
| :--- | :--- | :--- |
| `/` | **Home** | Comprehensive business introduction, 1969 heritage showcase, 7 services overview, 4 brand associations, product spotlight, workshop preview, gallery preview, and contact profile. |
| `/about-us` | **About Us** | Complete corporate narrative, 57-year operating history, business philosophy, and core principles. |
| `/services` | **Our Services** | In-depth breakdown of all 7 automotive services with technical parameters and maintenance focus. |
| `/tyres-and-brands`| **Tyres & Brands** | Authorised Goodyear tyre dealership and Continental Tyres partnership showcase, tread care, and tyre safety guidance. |
| `/products` | **Automotive Products** | Authorised distribution catalog of IFTEX fuel-system additives (System G+, System D+) and ROGERAB suspension modulators. |
| `/workshop` | **Workshop & Facilities**| Installed machinery: 2-post lift, computerized alignment, dynamic balancer, nitrogen generator, washers, and compressors. |
| `/gallery` | **Photo Gallery** | Filterable visual showcase covering workshop, tyres, alignment, servicing, detailing, and products. |
| `/contact` | **Contact Us** | Direct phone, email, Instagram channels, verified location context, and workshop relocation guidance. |

---

## 5. Centralized Data Architecture (`src/data/`)

To allow effortless maintenance without touching presentation code, all content is managed centrally:
- `src/data/business.ts`: Business legal name, telephone, email, Instagram handle, and workshop relocation notes.
- `src/data/services.ts`: Descriptions, highlights, and images for all 7 automotive services.
- `src/data/brands.ts`: Authorised partnership records for Goodyear, Continental, IFTEX, and ROGERAB.
- `src/data/products.ts`: Technical specifications, application notes, and manufacturer statements.
- `src/data/workshop.ts`: Operational machinery inventory and station purposes.
- `src/data/gallery.ts`: Media library entries with category filters and accessibility captions.
- `src/config/site.ts`: Global navigation structure, URL routes, and SEO constants.

---

## 6. Asset Replacement Checklist

High-resolution vector assets have been generated in `public/images/`. When the business owner provides original photographic RAW/JPEG files, replace them using this mapping:

- [ ] `public/images/logo/precision-logo.svg` &rarr; Official Precision Auto Service high-res logo file (SVG/PNG).
- [ ] `public/images/hero/hero-automotive.svg` &rarr; High-res photograph of Precision Auto Service workshop floor.
- [ ] `public/images/tyres/goodyear-tyres.svg` &rarr; Physical Goodyear tyre showroom/display photograph.
- [ ] `public/images/tyres/continental-tyres.svg` &rarr; Physical Continental tyre inventory photograph.
- [ ] `public/images/iftex/iftex-system-g-plus.svg` &rarr; Physical IFTEX System G+ bottle photograph.
- [ ] `public/images/iftex/iftex-system-d-plus.svg` &rarr; Physical IFTEX System D+ bottle photograph.
- [ ] `public/images/iftex/iftex-range.svg` &rarr; Combined IFTEX product family shelf photograph.
- [ ] `public/images/rogerab/rogerab-modulator.svg` &rarr; Physical ROGERAB white buffer, spring, and box photograph.
- [ ] `public/images/workshop/*.svg` &rarr; Photographs of the actual installed equipment in the workshop bays.

---

## 7. Content Verification & Business Policies

1. **Exact Business Name**: Consistently published as **PRECISION AUTO SERVICE**.
2. **Heritage Landmark**: **SINCE 1969** (57 years of experience as of 2026) prominently featured across all pages.
3. **Physical Address Notice**: Historical address was `1220, 'E' Rajaram Road, Kolhapur`. The website explicitly notes that workshop relocation is underway and advises visitors to telephone `0231-2520818` for current directions.
4. **No E-Commerce**: No prices, no shopping cart, no checkout, and no forms.

---

## 8. Development & Production Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run TypeScript & diagnostic check
npm run check

# Build production static website (dist/)
npm run build

# Preview production static build locally
npm run preview
```

---

## 9. Cloudflare Pages Deployment Instructions

1. Push this repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: complete production-ready static website for Precision Auto Service"
   git branch -M main
   git remote add origin https://github.com/<owner>/precision-auto-service.git
   git push -u origin main
   ```
2. In the **Cloudflare Dashboard**:
   - Navigate to **Workers & Pages** &rarr; **Create application** &rarr; **Pages** &rarr; **Connect to Git**.
   - Select the repository.
   - Set Build Settings:
     - **Framework preset**: `Astro`
     - **Build command**: `npm run build`
     - **Build output directory**: `dist`
     - **Node.js Version**: `20.x` or `22.x` (set environment variable `NODE_VERSION=22`)
3. Click **Save and Deploy**.
4. Under **Custom Domains**, connect your custom domain (e.g. `precisionautoservice.in`).


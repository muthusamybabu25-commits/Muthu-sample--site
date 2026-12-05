# Platform Prototypes

Two independent, fully responsive frontend prototypes — an **education ERP marketing site + workspace** and a **dark editorial commerce storefront** — built as pure HTML / CSS / JS with no build step or framework dependency.

---

## Table of contents

1. [Quick start](#quick-start)
2. [Project structure](#project-structure)
3. [AUREL — Commerce storefront](#aurel--commerce-storefront)
4. [EduFlow ERP — Education platform](#eduflow-erp--education-platform)
5. [Shared conventions](#shared-conventions)
6. [Customising the content](#customising-the-content)
7. [Known boundaries](#known-boundaries)
8. [Connecting a backend](#connecting-a-backend)

---

## Quick start

No installation, no build command.

```bash
cd /path/to/sample-sites
python3 -m http.server 4173
```

Then open your browser:

| URL | Page |
| --- | --- |
| `http://localhost:4173/` | Landing page — links to both prototypes |
| `http://localhost:4173/commerce/` | AUREL storefront |
| `http://localhost:4173/commerce/checkout.html` | AUREL checkout |
| `http://localhost:4173/edu-erp/` | EduFlow marketing site |
| `http://localhost:4173/edu-erp/app.html` | EduFlow workspace (app) |

> **Internet connection required** for product photography (Unsplash CDN) and web fonts (Google Fonts). All other functionality works offline.

---

## Project structure

```
sample-sites/
├── index.html                        # Launcher — links to both prototypes
├── README.md
├── SITE_RECONSTRUCTION_REFERENCE.md  # Visual research / design reference
│
├── commerce/                         # AUREL storefront
│   ├── index.html                    # Main storefront page
│   ├── checkout.html                 # Checkout & order confirmation
│   ├── store.js                      # All storefront logic + product catalogue
│   └── styles.css                    # Complete stylesheet (storefront + checkout)
│
└── edu-erp/                          # EduFlow ERP
    ├── index.html                    # Marketing / landing page
    ├── app.html                      # Workspace shell (SPA-style)
    ├── main.js                       # Marketing page interactions
    ├── workspace.js                  # Workspace data, views, and interactions
    ├── styles.css                    # Marketing page stylesheet
    └── workspace.css                 # Workspace stylesheet
```

---

## AUREL — Commerce storefront

A dark, editorial product store for physical lifestyle goods.

### Pages

| File | Description |
| --- | --- |
| `commerce/index.html` | Hero, catalogue, editorial, newsletter, footer |
| `commerce/checkout.html` | Address form, order summary, confirmation screen |

### Features

**Hero carousel**
- Auto-rotates every 5 seconds through three featured products.
- Updates the slide counter (`01 / 03`), "FEATURED OBJECT / 00X" label, and the feature copy.
- Smooth opacity fade between slides.
- Defined in `heroSlides` array in `store.js`. Edit the array to change the featured products.

**Product catalogue**
- Eight sample products across four categories: Audio, Wear, Carry, Home.
- Category filter tabs — including a **New arrivals** filter that shows only products tagged `New`.
- Sort by: Featured, Price low → high, Price high → low, Name.
- Keyword search — searches name, category, and caption simultaneously; auto-scrolls to the grid.
- Product count updates live with every filter / search change.

**"New arrivals" nav link**
- Clicking "New arrivals" in the top navigation activates the New filter tab, filters the grid, and smooth-scrolls to the catalogue.

**Product detail dialog**
- Click any product card (or press Enter / Space when focused) to open a full-width dialog with image, description, facts list, and an "Add to bag" button.

**Shopping bag (cart drawer)**
- Slide-in drawer from the right; persisted in `localStorage`.
- Quantity controls (+ / −) and item removal.
- Subtotal updates in real time; checkout button disabled when bag is empty.
- Cart count badge on the bag icon in the header.

**Checkout**
- Three-step form: contact information → shipping address → payment notice.
- Shipping is complimentary on orders over ₹5,000; otherwise ₹250 flat.
- On submit, a demo order object (order number, items, total, timestamp) is saved to `localStorage` and a confirmation screen is shown. No payment is processed.

**Newsletter**
- Email is saved to `localStorage`. No mail is sent.

**Responsive layout**
- Full desktop layout at ≥ 1020 px.
- Two-column product grid at 720 – 1020 px.
- Single-column mobile layout below 720 px; hamburger navigation replaces the desktop nav.

### Product catalogue data

All product data lives in the `products` array at the top of `store.js`:

```js
{
  id: 'arc-headphones',       // used as the localStorage cart key
  name: 'Arc Headphones',
  category: 'Audio',          // Audio | Wear | Carry | Home
  price: 4890,                // in ₹, integer
  tag: 'Bestseller',          // shown as a badge; use 'New' for the New arrivals filter
  caption: 'A better way to tune in.',
  image: 'https://images.unsplash.com/photo-...?w=900&q=85',
  description: '...',
  facts: ['...', '...', '...']
}
```

Add, remove, or reorder objects in the array to change the catalogue. Set `tag: 'New'` to include a product in the New arrivals filter.

---

## EduFlow ERP — Education platform

A B2B SaaS marketing site and functional workspace preview for a school / college ERP.

### Pages

| File | Description |
| --- | --- |
| `edu-erp/index.html` | Marketing page — hero, modules, workflow, plans, demo request form |
| `edu-erp/app.html` | Workspace shell — renders all six views via hash routing |

### Marketing page (`index.html`)

Sections in order:

1. **Hero** — headline, two CTAs (book demo / explore workspace), animated workspace preview card, floating stat chips.
2. **Value strip** — one-line positioning statement with institution type tags.
3. **Modules** — four feature cards (Student lifecycle, Admissions, Finance, Attendance), each linking to the corresponding workspace view.
4. **Workflow** — three-step narrative with a live admissions queue preview.
5. **Plans** — Core and Enterprise plan cards; no prices shown (contact-led sales).
6. **Demo request form** — name, email, institution, student count, free-text message. On submit, the data is saved to `localStorage`. No email is sent.
7. **Footer** — platform links, contact.

Mobile: hamburger navigation at ≤ 768 px.

### Workspace (`app.html`)

A single-page app-style workspace with hash-based routing (`#overview`, `#students`, etc.). All data is seeded from constants in `workspace.js` and persisted in `localStorage`.

#### Views

| Hash | Title | Key interactions |
| --- | --- | --- |
| `#overview` | Overview | KPI tiles, attendance chart, attention queue, recent applications, campus activity feed |
| `#students` | Students | Directory table, grade filter, global search, CSV export, "+ Add student" dialog |
| `#admissions` | Admissions | Application queue, status filter, search, one-click approve, CSV export |
| `#fees` | Fees | Collection summary tiles, invoice table, send reminder / view receipt, CSV export |
| `#attendance` | Attendance | Present / Late / Absent summary tiles, attendance table, toggle present ↔ absent, CSV export |
| `#reports` | Reports | Trend chart, one-click download for attendance, finance, and student CSV reports |

#### Interactions

- **Add student** — "+ Add student" button (Overview and Students views) opens a dialog. On save, the new record is prepended to the students list, persisted to `localStorage`, and the Students view re-renders.
- **Approve application** — clicking "Approve ↗" in the Admissions queue changes the application status to Approved and persists the change.
- **Toggle attendance** — the "Mark present / absent" button in the Attendance view toggles the student's status and re-renders the view.
- **Export CSV** — available in every view; triggers a browser file download of the relevant data.
- **Global search** — the search box in the header filters the visible rows in the current view without changing the route.
- **Notifications** — the bell icon shows a toast ("No new notifications in this preview").

#### Mobile workspace

- Sidebar is hidden off-screen at ≤ 720 px.
- The ☰ button in the top bar slides the sidebar in; navigating to any view closes it automatically.
- KPI grid collapses to 2 × 2; dashboard panels stack to a single column; data tables are horizontally scrollable.

---

## Shared conventions

| Convention | Detail |
| --- | --- |
| **No framework** | Plain HTML, CSS, and vanilla JS. No npm, no bundler, no transpiler. |
| **No backend** | All state is in `localStorage`. Clearing browser storage resets everything to seed data. |
| **XSS prevention** | All dynamic content is escaped through the `safe()` / `esc()` helpers before being written as innerHTML. |
| **Accessibility** | ARIA labels on icon buttons and drawers; keyboard navigation on product cards (Enter / Space); live regions for toast notifications. |
| **External dependencies** | Google Fonts (DM Sans + Manrope for AUREL; Inter for EduFlow) and Unsplash image CDN. Both require an internet connection. |
| **Reduced motion** | A `prefers-reduced-motion` media query disables all CSS transitions. |

---

## Customising the content

### Change AUREL products
Edit the `products` array in [`commerce/store.js`](commerce/store.js). Each object is self-contained; add or remove objects freely.

### Change the hero carousel
Edit the `heroSlides` array near the bottom of [`commerce/store.js`](commerce/store.js):

```js
const heroSlides = [
  { num: '001', img: 'https://...', alt: '...', title: 'Line one,<br>line two.' },
  ...
];
```

### Change EduFlow seed data
Edit the `seed*` constants at the top of [`edu-erp/workspace.js`](edu-erp/workspace.js) — `seedStudents`, `seedAdmissions`, `seedFees`, `seedAttendance`. Clearing `localStorage` in the browser will reload from these seeds.

### Change colours and fonts
- AUREL: CSS custom properties at the top of [`commerce/styles.css`](commerce/styles.css) (`--black`, `--gold`, `--cream`, etc.).
- EduFlow: colours are inline in [`edu-erp/styles.css`](edu-erp/styles.css) and [`edu-erp/workspace.css`](edu-erp/workspace.css).

---

## Known boundaries

- **No authentication.** There is no login or session management.
- **No real payments.** The checkout form saves a demo order object locally; no payment gateway is connected.
- **No email delivery.** The EduFlow demo form and AUREL newsletter both save to `localStorage` only.
- **No server-side logic.** All routing, filtering, and state management runs in the browser.
- **localStorage only.** Data does not survive clearing browser storage. On first load, seed data is used.
- **Sample data.** Student records, invoices, applications, and attendance are illustrative; they are not drawn from any real institution.

---

## Connecting a backend

The prototypes are designed to be replaced section by section. Suggested integration points:

| Area | What to replace |
| --- | --- |
| Product catalogue | Replace the `products` array in `store.js` with a `fetch()` call to a products API |
| Cart / orders | Replace `localStorage` with an order management API and a session cookie |
| Payments | Integrate Razorpay, Stripe, or a similar gateway at the checkout `form` submit handler |
| EduFlow data | Replace `load()` calls in `workspace.js` with `fetch()` calls to your REST or GraphQL API |
| Demo form | POST the `#demo-form` submission to a CRM or email service endpoint |
| Authentication | Add an auth check before rendering `app.html`; redirect to a login page if the session is absent |

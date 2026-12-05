# Site reconstruction reference: Bizniz Global and Inteliplus

Observed with the Playwright MCP on **4 December 2026**. This is a browser-visible specification for recreating the two public websites. It covers every route found through internal links, plus Bizniz's checkout route and both sites' `robots.txt`/`sitemap.xml` responses. Prices, copy, and policies are snapshots and may change. Server implementation, credentials, form delivery, payment processing, and deployment configuration cannot be established from the browser alone.

## Evidence files

- Desktop screenshots: [Bizniz home](research/bizniz-home-desktop.png), [Bizniz contact](research/bizniz-contact.png), [Bizniz checkout](research/bizniz-checkout.png), [Inteliplus home](research/inteliplus-home-desktop.png), [Inteliplus products](research/inteliplus-products.png), [Inteliplus admission detail](research/inteliplus-feature-admission.png), [Inteliplus pricing](research/inteliplus-pricing.png), [Inteliplus contact](research/inteliplus-contact.png).
- Mobile screenshots at **390 × 844 CSS pixels**: [Bizniz menu open](research/bizniz-mobile-menu.png), [Inteliplus home](research/inteliplus-home-mobile.png), [Inteliplus menu open](research/inteliplus-mobile-menu.png).
- The `research/` directory also holds structured Playwright page extracts for individual routes and measured style samples (`bizniz-styles.json`, `inteliplus-styles.json`). Some initial full-page screenshots show blank stretches because scroll-triggered entrance animations had not fired; use the route text extracts and section screenshots as the source of truth for those sections.

## 1. Bizniz Global — https://www.biznizglobal.com/

### Overall appearance and shared shell

| Element | Observed specification |
| --- | --- |
| Purpose | Sell social media follower packages for Instagram, Facebook, and LinkedIn, plus custom digital marketing campaigns. |
| Framework signals | Next.js (`/_next/` scripts and optimized images), Tailwind utility classes, Lucide SVG icons, animated transitions, and Lenis smooth scrolling (`html` receives `lenis lenis-smooth`). Exact package versions were not exposed. |
| Font | Self-hosted/custom **Sansation** family exposed as `sansationRegFont`. Default body 16px; desktop hero H1 72px/800, section H2 typically 48px/800, final CTA H2 60px/800. At 390px the hero H1 measured 24px with 27.6px line height. |
| Colors | Background `#0A0A0A`; footer `#141414`; card/surface around `#1A1A1A`; white text; muted blue-gray secondary text; dominant gold `#D2A024` with a darker gold near `#865D00`; bright pink follower quantities in pricing. Hero and CTA use soft amber radial glow/particles. |
| Layout | Centered content within roughly 1114px at a 1200px viewport; fixed 80px desktop nav; large vertical section padding (~96px); rounded dark cards with subtle borders/shadows; pill-shaped gold-gradient buttons and outlined secondary buttons. |
| Header | Gold mark image + “Bizniz” at left. Desktop links: Services (`/#services`), Pricing (`/#pricing`), Contact (`/contact`), Get Started (`/contact`). Header stays fixed and changes appearance on scroll. |
| Footer | Three columns: brand/social icons; service links; contact prompt. Bottom row has 2026 copyright and three legal links. Instagram/Facebook/LinkedIn icon links currently point to `#` rather than profile URLs. |
| Responsive | At 390px, no horizontal overflow. Desktop navigation becomes a hamburger; opening it exposes a dark full-width panel with Services, Pricing, Contact, and a gold Get Started button. Hero CTAs stack vertically. Pricing cards and service cards should collapse for mobile. |
| Motion | Counters count up to the displayed metrics; horizontally looping marquees; scroll-reveal sections; small floating dots; hover transitions. Initial/full-page screenshots can catch hidden sections before animation completes. |

### Route map and page content

| Route | Visible structure and content |
| --- | --- |
| `/` | Full landing page described below. |
| `/contact` | Two-column top section: left intro + Name, Email, Phone, Message form with gold outline fields and gold Send button; right business meeting photo. Next row has Address, Email, Call Us contact blocks; then shared final CTA and footer. |
| `/checkout?platform=…&followers=…&price=…` | Checkout page with breadcrumb `Pricing / Checkout`, numbered steps (Your Details, Coupon Code, Confirm & Place Order) on left and order summary on right. Query values populate platform, follower quantity, price, platform-specific username label, and button total. |
| `/privacy-policy` | Dark text-led legal page. Sections: Introduction, Information We Collect, How We Use Your Information, Data Protection & Security, Sharing of Information, Cookies & Tracking, Your Rights, Changes, Contact. |
| `/terms-and-conditions` | Dark legal page with 13 numbered sections, including services, eligibility, orders/pricing, delivery, account security, coupons, refunds, responsibilities, IP, liability, and contact. |
| `/refund-policy` | Dark legal page with Overview, Refund Eligibility, Non-Refundable Cases, How to Request a Refund, Partial Refunds, Order Cancellation, Disputes, Contact. |

**Home section order and content**

1. **Hero:** centered headline “Grow Your Social Media with Real Organic Followers”; support line for Instagram/Facebook/LinkedIn and packages from ₹100; three social platform icon chips; View Pricing and Free Consultation CTAs; three animated metrics (`10,000+` followers delivered, `500+` happy clients, `100%` organic & safe). Dark full-screen background, gold emphasis within headline.
2. **Marquee strips:** oversized looping “Instagram Growth ✦ Facebook Growth ✦ LinkedIn Growth” and “Real Followers • Organic Growth • Safe & Trusted” copy, clipped horizontally.
3. **Services (`#services`):** centered eyebrow and title “Grow on Every Platform,” then three cards. Instagram has “Most Popular” badge and lists real organic followers, genuine likes, Reels/Stories views, comments/engagement, profile rating boost. Facebook lists page likes/followers, post likes, shares/reach, comments, group members. LinkedIn has “For Professionals” badge and lists profile followers, connection growth, post engagement, company page followers, professional reach. Each View Pricing link jumps to `#pricing`.
4. **Pricing (`#pricing`):** title “Simple, Transparent Pricing,” platform pill selector, six cards in desktop row, a “Best Value” highlight on the fourth card, then a custom-package panel for 1K–25K followers and Enquire Now. Full price matrix below.
5. **Digital marketing:** headline “Grow Your Business with Digital Marketing”; three benefit blocks (Targeted Campaigns, Lead Generation, Sales Conversion); campaign price range ₹2,000–₹30,000; Start a Campaign goes to `/contact`.
6. **Final CTA:** “Take Your Social Media to the Next Level”; Get Started Now (`/contact`), View All Packages (`/#pricing`), and check-mark assurances: 100% Organic Growth, Safe & Secure, 24–48h Delivery, Money-Back Guarantee.

**Observed pricing matrix** (each card links to `/checkout` with `platform`, `followers`, and a URL-encoded display `price` query value):

| Card | Instagram followers / price | Facebook followers / price | LinkedIn followers / price |
| --- | --- | --- | --- |
| 1 | 70 / ₹100 | 140 / ₹100 | 10 / ₹100 |
| 2 | 130 / ₹380 | 280 / ₹380 | 29 / ₹380 |
| 3 | 500 / ₹1,180 | 767 / ₹1,180 | 50 / ₹1,180 |
| 4, Best Value | 1,000 / ₹2,000 | 1,600 / ₹2,000 | 120 / ₹2,000 |
| 5 | 1.1K–5.5K / ₹2,350–₹9,500 | 2K–5.5K / ₹2,350–₹5,000 | 200–480 / ₹2,350–₹9,500 |
| 6 | 6K–15K / ₹10,000–₹18,000 | 7K–15K / ₹10,000–₹18,000 | 480–620 / ₹18,000 |

**Forms and behavior**

- Contact has four visible fields with placeholders `Name`, `Email`, `Phone`, `Message`, then `Send`. No submission was made, so success/error handling and destination are unverified.
- Checkout has Full Name (`John Doe`), Email Address (`john@example.com`), Phone Number (`+91 98765 43210`), a platform target field (Instagram Username, Facebook Page URL, or LinkedIn Profile URL), optional coupon input (`Enter coupon code`) with `Apply`, an agreement checkbox linking to Terms and Privacy, and `Place Order — ₹…`. Summary shows platform, followers, delivery `24–48 hours`, package price, total, plus “100% Organic Followers,” “No Password Required,” “24-48 Hour Delivery,” and “Money-Back Guarantee.” Opening `/checkout` without query values displays Instagram, 0 followers, and ₹0. The field labels show asterisks, but the observed input elements did **not** expose native `required` attributes; client-side validation may be separate. Payment flow was not exercised.
- Pricing tab clicks update quantity and checkout URLs in place without changing route. The custom package and campaign CTAs route to `/contact`.

**Assets, SEO, and public configuration**

- Brand logo: `/images/logo.png` through Next image optimization. Contact photo: `/images/business-contact.jpg`. There are few raster images on the home page; the rest is CSS/SVG iconography and animation.
- Home title: `Bizniz — Grow Your Social Media Organically`. Description advertises real organic followers, packages from ₹100, and 10,000+ delivered. `theme-color` is `#0A0A0A`; `color-scheme` is `dark`; language `en`; viewport `width=device-width, initial-scale=1, maximum-scale=5`.
- Open Graph and Twitter metadata are present, but the observed `og:url`, `og:image`, Twitter image, legal copy, `robots.txt`, and `sitemap.xml` still point to **`biznizfollowers.com`**. This differs from the visited `www.biznizglobal.com` host and should be handled deliberately during a rebuild.
- The sitemap lists home, contact, and the three legal pages; checkout is reachable from pricing but not listed. `robots.txt` allows all paths and advertises the old-domain sitemap.
- Contact details shown: `contact@biznizglobal.com`, `+91 9003012834`, No 612, 6th floor, EA Chambers tower II, Whites Road, Royapettah, Chennai, Tamil Nadu 600002.

## 2. Inteliplus — https://www.inteliplus.in/

### Overall appearance and shared shell

| Element | Observed specification |
| --- | --- |
| Purpose | Market an ERP platform for schools, colleges, universities, and training institutes; collect demo/contact requests. |
| Framework signals | Next.js (`/_next/` bundles and optimized images), Tailwind utility classes, Inter font, Lucide SVG icons. CSS custom tokens include `--primary: 199 89% 48%`, `--radius: 0.75rem`; exact package versions not exposed. |
| Font | Inter (`__Inter_d8ebd1`). Body text dark charcoal/gray. Desktop home hero H1 measured 60px/700; section H2 36px/700. Mobile hero H1 measured 36px with 40px line height. |
| Colors | White `#FFFFFF` base, gray-50 alternate sections, dark heading around `#111827`, cyan/sky-blue primary near `#0DA2E7`, deeper blue for links/headline highlights, light-blue gradient hero/callout backgrounds, green check icons. |
| Layout | Centered max-width content near 1150–1200px, generous white space, rounded white cards with soft shadows, 3- or 4-column desktop grids. Primary buttons are blue rounded rectangles (sample 10px radius), not pills. |
| Header | Fixed transparent-to-white header, about 80px desktop, logo + “Inteliplus” left. Desktop: Home, About, Products dropdown, Features dropdown, Pricing, Contact, Book a Demo. Dropdowns expose product anchors and eight feature routes. |
| Footer | Light-gray four-column footer: brand pitch, Quick Links, Products, Contact Us. Bottom: `© 2026 Bizniz Advisory and Consultants Pvt Ltd.` with Privacy Policy and Terms of Service. |
| Responsive | At 390px, no horizontal overflow. Hero becomes one column: text, two full-width stacked buttons, then dashboard image with floating stat cards. Header becomes a hamburger. Open menu is a full-height white panel with Home, About, expandable Products/Features, Pricing, Contact, and blue Book a Demo. |
| Motion | Several card and illustration groups enter on scroll. A full-page capture before scrolling can show large blank stretches. Duplicate application card images/text appear in DOM, consistent with a carousel or looping showcase. |

### Route inventory

These 16 routes were found across the site's navigation and internal links. `sitemap.xml` and `robots.txt` both returned the site's 404 page during inspection.

| Route | Main content / template |
| --- | --- |
| `/` | Long landing page, section order below. |
| `/about` | Editorial page: “We're redefining educational technology” hero, Mission, Vision, four values/benefits (Accessibility for All, Seamless Integration, Data-Driven Insights, Global Impact), then Request a Demo/Contact Sales CTA. Uses `/suite.png` team image. |
| `/products` | “ERP Solutions for Educational Excellence” hero; three tall product cards for School, College, University management, each with ideal audience, eight key features, Request Demo and View Features; repeated pricing block and consultation CTA. Anchors `#school`, `#college`, `#university`; home also links to `#campus-pro`, `#school-manager`, `#learning-hub`, `#admin-console` on this route. |
| `/features` | Feature catalog hero and eight feature cards with short descriptions, key-feature bullets, and Learn more links. |
| `/features/admission` | Expanded feature template: admission hero, six key capabilities, benefits/dashboard section, institution-type selector (Schools, Colleges, Universities), closing CTA. Uses `/dashabord2.png` (spelling as served). |
| `/features/fees` | Expanded feature template: fee-management hero, capabilities, benefits/dashboard, specialized financial tools, CTA. Dashboard is an external `placehold.co` placeholder image. |
| `/features/student` | Expanded feature template: student lifecycle hero, capabilities, benefits/dashboard, specialized student tools, CTA. Uses `/student-manage.png`. |
| `/features/staff` | Compact feature template: hero, five HR capability tiles, additional benefits, dashboard image `/staff-management.png`, CTA. |
| `/features/exams` | Compact feature template: hero, exam capability tiles, additional benefits, `/exam-result.png`, CTA. |
| `/features/transport` | Compact feature template: hero, transport/GPS capability tiles, additional benefits, `/tsp.png`, CTA. |
| `/features/attendance` | Compact feature template: hero, attendance capability tiles, additional benefits, `/attendance.png`, CTA. |
| `/features/admin` | Compact feature template: hero, central admin capability tiles, additional benefits, `/admin.png`, CTA. |
| `/pricing` | One main section headed “Pricing Plans” with the same Standard/Enterprise two-card pricing block seen on Products and Contact. |
| `/contact` | Blue-gradient hero “Get in Touch”; split Contact Information and Send Us a Message form; bottom repeated pricing block. |
| `/privacy` | Long Privacy Policy with 9 numbered sections, last updated 24 November 2026. |
| `/terms` | Long Terms & Conditions with 11 numbered top-level sections (plus subheads such as 3.1 License and 3.2 Restrictions), last updated 24 November 2026. |

### Landing page section order

1. **Hero:** “All-in-One ERP Solution” eyebrow, “Complete ERP for Educational Institutions” with “Educational” blue, one-paragraph promise, Book a Free Demo and Explore Features buttons. Right-side `/hero.png` dashboard composite with floating Fees `+12%` and Attendance `94.5%` cards. Very pale blue/white wash.
2. **Comprehensive Features:** gray-50 background and eight white cards in a 4 × 2 desktop grid: Admission & Enrollment, Fees & Payment, Student Management, Staff & HR, Exams & Results, Transport & GPS, Attendance, Institution Admin. Each has blue icon, short description, Learn more route.
3. **Cloud-Based ERP Software:** six smaller cards (Cloud Storage, Real-time Analytics, 24/7 Availability, Secure Infrastructure, Global Access, Multi-device Support); a light-blue feature band explaining cost, scalability, updates, disaster recovery beside an Unsplash cloud/team image.
4. **Applications:** K-12 Schools, Higher Education, Training Institutes image cards/carousel, each routing to `/contact` through “Learn how we can help.”
5. **Product Suite:** four cards: Campus Pro, School Manager, Learning Hub, Admin Console. Each displays four feature bullets and a CTA to an anchor on `/products`.
6. **Why Educational Institutions Choose Inteliplus:** four benefits: Centralized Data Management, AI-Powered Analytics, Seamless Communication, Role-Based Access Control.
7. **Enterprise-Grade Security:** light-gray section; encryption, multi-factor authentication, audit logging, 99.9% uptime claim.
8. **Access Your ERP From Any Device:** mobile, tablet, and desktop panels with corresponding images, links to Features and Demo.
9. **Experience Inteliplus ERP in Action:** blue-gradient two-column CTA with an embedded “Book Your Free Demo” form.

### Feature-detail content to reproduce

| Feature | Main capability headings visible |
| --- | --- |
| Admission | Online Application Portal; Document Verification System; Admission Workflow Automation; Digital Enrollment; Batch Management; Fee Scheduling; Document Repository; Status Tracking Dashboard. Additional section compares Schools, Colleges, Universities. |
| Fees | Flexible Payment Options; Automated Fee Collection; Digital Receipts; Fee Structure Management; Scholarship Management; Payment Reminders; Financial Reporting; Payment History. Extra tools include concessions, billing, multiple payment methods, analytics. |
| Student | Comprehensive Student Profiles; Academic Performance Tracking; Behavior Management; Parent Portal Access; Digital ID Generation; Medical Records; Alumni Management; Communication Tools. Extra sections cover student information, academic progress, analytics, parent-teacher communication. |
| Staff | Staff Profiles & Records; Leave & Attendance Management; Role-Based Access Control; Payroll Integration; Performance Evaluations. |
| Exams | Exam Scheduling; Question Bank; Online Examinations; Auto Grade Calculation; Result Publishing. |
| Transport | Real-Time GPS Tracking; Route Optimization; Driver Management; Vehicle Maintenance; Pickup/Drop Notifications. |
| Attendance | Biometric Integration; RFID Card Support; Mobile Attendance; Automated Reports; Parent Notifications. |
| Admin | Role-Based Access; Customizable Dashboard; Data Analytics; System Configuration; Multi-Campus Support. |

The longer Admission, Fees, and Student pages use a more elaborate hero + card grid + benefit/dashboard + secondary tool section + CTA pattern. The other five detail pages share a shorter hero + capability list + image + additional-benefits + CTA pattern. Their main CTA is a personalized demo request to `/contact`; no actual ERP product UI was accessible from these marketing routes.

### Pricing, forms, and interactions

| Plan | Visible price and terms |
| --- | --- |
| Standard | **₹200 / user / month**; per-user pricing, monthly billing, scale up/down any time; Book a Demo CTA. |
| Enterprise | **₹10,000 / bundle**; flat bundle pricing, multi-campus institutions, tailored onboarding; Contact Us CTA. The card has a stronger blue border. |

- **Home demo form:** `name`, `email`, `phone`, `institution`, `studentCount`; all observed as required. Student-count options: 0–300, 301–1000, 1001–5000, 5001+. Button “Schedule My Demo.” It includes privacy/marketing text and link to `/privacy`. Input elements were observed as type `text` even for email/phone. The DOM form defaults to GET on `/`, but JavaScript may intercept submission; no request was sent.
- **Contact form:** Full Name, Email Address, Phone Number, Institution Name, Inquiry Type, Message, all observed as required. Inquiry choices: Request a Demo, Pricing Information, Technical Support, Partnership Inquiry, Other. Placeholders include `John Doe`, `john@example.com`, `+91 9876543210`, and `Harvard University`. Button “Send message.” The DOM form defaults to GET on `/contact`; submission behavior was not tested.
- Contact page also shows sales email `sales@inteliplus.in` and office: 6th floor, EA chambers tower, Whites Rd, Royapettah, Chennai, Tamil Nadu 600002. Buttons across feature pages and product cards route to `/contact`.
- Products and Features menu items are dropdown buttons on desktop and expandable sections in the mobile menu. Product links point to school/college/university anchors; feature links cover all eight detail routes.

### Assets, SEO, and public configuration

- Local served image paths observed: `/logo.png`, `/hero.png`, `/suite.png`, `/inteliplus-home.png`, `/dashabord2.png`, `/student-manage.png`, `/staff-management.png`, `/exam-result.png`, `/tsp.png`, `/attendance.png`, `/admin.png`. Next image optimization wraps these as `/_next/image?url=…`. The Fees dashboard uses `https://placehold.co/600x400/e6f2ff/1a75ff?text=Fee+Management+Dashboard`.
- Home also uses Unsplash images for cloud computing, K-12, higher education, training institutes, tablet, and desktop. Several image URLs are visible in [the home extract](research/inteliplus-home.json). Some images had natural dimensions `0 × 0` during inspection because they were lazy-loaded and outside the viewport; that alone does not prove a broken asset.
- Every inspected HTML page used title `Inteliplus` and description `Inteliplus ERP for schools, colleges, universities and training institutes.`; viewport `width=device-width, initial-scale=1`. No richer Open Graph metadata was observed on home. HTML is in English.
- The site advertises availability, encryption, AI, and native mobile apps in copy. These are marketing claims observed on the page, not independently verified product capabilities.

## Rebuild priorities and limits

1. Build the **shared shells** first: each site's header, mobile navigation, footer, font, color tokens, buttons, cards, and section spacing.
2. Recreate route templates: Bizniz landing/contact/checkout/legal; Inteliplus landing/about/products/feature catalog/long feature detail/short feature detail/pricing/contact/legal.
3. Store pricing and feature details in data objects so tab changes, checkout query strings, product cards, and repeated pricing blocks stay consistent.
4. Match both widths at **1200px desktop** and **390px mobile**, including dropdowns, tabs, form states, scroll reveals, and fixed headers. Use the screenshots as visual references; verify animations after sections enter the viewport.
5. Implement real form handling, coupon logic, payment/order processing, data storage, security, and deployment only from authorized backend requirements. The public pages do not expose enough information to reproduce those systems or validate their claims.

## Raw route extracts

Each JSON file records observed headings, section text, links, assets, and form controls where present. These are useful when implementing copy and checking route coverage.

| Site | Route extracts |
| --- | --- |
| Bizniz | [Home](research/bizniz-home.json), [Contact](research/bizniz-contact.json), [Checkout](research/bizniz-checkout.json), [Privacy](research/bizniz-privacy-policy.json), [Terms](research/bizniz-terms-and-conditions.json), [Refund](research/bizniz-refund-policy.json), [style measurements](research/bizniz-styles.json) |
| Inteliplus core | [Home](research/inteliplus-home.json), [About](research/inteliplus-about.json), [Products](research/inteliplus-products.json), [Features index](research/inteliplus-features.json), [Pricing](research/inteliplus-pricing.json), [Contact](research/inteliplus-contact.json), [Privacy](research/inteliplus-privacy.json), [Terms](research/inteliplus-terms.json), [style measurements](research/inteliplus-styles.json) |
| Inteliplus feature details | [Admission](research/inteliplus-features-admission.json), [Fees](research/inteliplus-features-fees.json), [Student](research/inteliplus-features-student.json), [Staff](research/inteliplus-features-staff.json), [Exams](research/inteliplus-features-exams.json), [Transport](research/inteliplus-features-transport.json), [Attendance](research/inteliplus-features-attendance.json), [Admin](research/inteliplus-features-admin.json) |

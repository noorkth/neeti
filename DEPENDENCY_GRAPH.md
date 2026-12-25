# Neeti Nutrition — Project Dependency Graph

> Updated: 2026-12-25  
> Stack: Next.js 15 (App Router) · React 19 · Tailwind CSS v4 · MDX · Vercel

---

## 1. Full Module Dependency Graph

```mermaid
graph TD
    %% ── Config & Build ────────────────────────────────────────
    NEXTCONF["⚙️ next.config.mjs\n(Headers · CSP · 301 www->apex)"]
    POSTCSS["⚙️ postcss.config.mjs\n(@tailwindcss/postcss)"]
    LAYOUT["📄 app/layout.jsx\n(Root HTML · next/font · Metadata)"]
    CSS["🎨 app/globals.css"]

    %% ── App Router Pages (Server Components) ──────────────────
    HOME["📄 app/page.jsx\n(/)"]
    ASSESS_PG["📄 app/assessment/page.jsx\n(/assessment)"]
    SVC_IDX["📄 app/services/page.jsx\n(/services)"]
    SVC_SLUG["📄 app/services/[slug]/page.jsx\n(9 Static Service Pages)"]
    ABOUT_PG["📄 app/about/page.jsx\n(/about)"]
    BLOG_IDX["📄 app/blog/page.jsx\n(/blog)"]
    BLOG_SLUG["📄 app/blog/[slug]/page.jsx\n(/blog/[slug])"]
    PRIVACY_PG["📄 app/privacy/page.jsx\n(/privacy)"]
    SITEMAP["🗺️ app/sitemap.js\n(/sitemap.xml)"]
    ROBOTS["🗺️ app/robots.js\n(/robots.txt)"]
    API["⚡ app/api/send-email/route.js\n(POST /api/send-email)"]

    %% ── Client Islands ('use client') ─────────────────────────
    NAVBAR["🧩 Navbar.jsx\n('use client')"]
    FLOATING_WA["🧩 FloatingWhatsApp.jsx\n('use client')"]
    ASSESS_UI["🧩 NutritionAssessment.jsx\n('use client')"]
    FORM["🧩 ConsultationForm.jsx\n('use client')"]
    FAQ["🧩 FaqAccordion.jsx\n('use client')"]

    %% ── Server UI Components ──────────────────────────────────
    HOME_SECS["🧩 Home & Layout Server Components\nHero · Trust · LocalSeo · Services\nAbout · Credentials · PracticalInfo\nTestimonials · Footer"]
    BLOG_UI["🧩 Blog Server Components\nAuthorCard · VideosSection"]
    SHARED_UI["🧩 Shared Server Components\nBreadcrumbs · JsonLd"]

    %% ── Data & Content Layer ──────────────────────────────────
    DATA["🗂️ data/\nsiteConfig · services (9)\ncredentials · faqs · reviews · videos"]
    MDX["📝 content/blog/*.mdx"]
    PUBLIC["🖼️ public/\nprofile.jpg · og-image.png\nfavicons · site.webmanifest"]

    %% ── Pure Logic & Libraries ────────────────────────────────
    LIB_ASSESS["🔬 lib/assessment.js\n(+ assessment.test.js)"]
    LIB_CORE["🔧 lib/\nvalidation · whatsapp · emailService\njsonld · blog"]

    %% ── npm Packages ──────────────────────────────────────────
    NEXT["📦 next ^15.3.0"]
    REACT["📦 react & react-dom ^19.2.7"]
    RHF["📦 react-hook-form ^7.83.0"]
    LUCIDE["📦 lucide-react ^1.26.0"]
    MDX_PKG["📦 next-mdx-remote + gray-matter"]
    NODEMAILER["📦 nodemailer ^9.0.3"]
    TW["🔧 tailwindcss + @tailwindcss/postcss"]

    %% ── Infrastructure ────────────────────────────────────────
    VERCEL["☁️ Vercel\n(Edge CDN + Route Handlers)"]
    GMAIL["📧 Gmail SMTP\n(nodemailer relay)"]
    WA["💬 WhatsApp\n(wa.me/9779808531814)"]

    %% ── Wiring ────────────────────────────────────────────────
    NEXTCONF --> NEXT
    POSTCSS --> TW
    CSS --> TW

    LAYOUT --> CSS
    LAYOUT --> NAVBAR
    LAYOUT --> HOME_SECS
    LAYOUT --> FLOATING_WA
    LAYOUT --> DATA
    LAYOUT --> NEXT

    HOME --> HOME_SECS
    HOME --> FAQ
    HOME --> FORM
    HOME --> SHARED_UI
    HOME --> LIB_CORE

    ASSESS_PG --> ASSESS_UI
    ASSESS_PG --> SHARED_UI
    ASSESS_UI --> LIB_ASSESS

    SVC_IDX --> HOME_SECS
    SVC_IDX --> SHARED_UI
    SVC_SLUG --> DATA
    SVC_SLUG --> FAQ
    SVC_SLUG --> SHARED_UI
    SVC_SLUG --> LIB_CORE

    ABOUT_PG --> HOME_SECS
    ABOUT_PG --> SHARED_UI
    PRIVACY_PG --> SHARED_UI

    BLOG_IDX --> LIB_CORE
    BLOG_IDX --> BLOG_UI
    BLOG_IDX --> SHARED_UI
    BLOG_SLUG --> LIB_CORE
    BLOG_SLUG --> BLOG_UI
    BLOG_SLUG --> MDX_PKG
    BLOG_SLUG --> SHARED_UI

    SITEMAP --> DATA
    SITEMAP --> LIB_CORE
    ROBOTS --> DATA

    LIB_CORE --> MDX
    LIB_CORE --> DATA
    LIB_CORE --> MDX_PKG
    HOME_SECS --> DATA
    HOME_SECS --> PUBLIC
    HOME_SECS --> LUCIDE

    NAVBAR --> LUCIDE
    FLOATING_WA --> LIB_CORE
    FLOATING_WA --> WA
    FORM --> RHF
    FORM --> LIB_CORE
    FORM --> LUCIDE
    FORM -->|"Send via WhatsApp"| WA
    LIB_CORE -->|"POST /api/send-email"| API

    API --> NODEMAILER
    API --> LIB_CORE
    API -->|"SMTP TLS"| GMAIL

    NEXT --> REACT
    NEXT -->|"next build -> .next/"| VERCEL
    API --> VERCEL

    %% ── Styling ───────────────────────────────────────────────
    classDef config    fill:#374151,color:#f9fafb,stroke:#6b7280
    classDef page      fill:#1e293b,color:#f8fafc,stroke:#475569
    classDef client    fill:#065f46,color:#ecfdf5,stroke:#10b981
    classDef server_ui fill:#064e3b,color:#ecfdf5,stroke:#059669
    classDef data      fill:#0f766e,color:#f0fdfa,stroke:#14b8a6
    classDef logic     fill:#7c3aed,color:#f5f3ff,stroke:#6d28d9
    classDef npm       fill:#0369a1,color:#e0f2fe,stroke:#0284c7
    classDef infra     fill:#92400e,color:#fffbeb,stroke:#b45309

    class NEXTCONF,POSTCSS,CSS config
    class LAYOUT,HOME,ASSESS_PG,SVC_IDX,SVC_SLUG,ABOUT_PG,BLOG_IDX,BLOG_SLUG,PRIVACY_PG,SITEMAP,ROBOTS,API page
    class NAVBAR,FLOATING_WA,ASSESS_UI,FORM,FAQ client
    class HOME_SECS,BLOG_UI,SHARED_UI server_ui
    class DATA,MDX,PUBLIC data
    class LIB_ASSESS,LIB_CORE logic
    class NEXT,REACT,RHF,LUCIDE,MDX_PKG,NODEMAILER,TW npm
    class VERCEL,GMAIL,WA infra
```

---

## 2. Route Map & Server/Client Boundary Inventory

| Route / File | Type | Key Imports & Dependencies |
|---|---|---|
| `app/layout.jsx` | Server Layout | `next/font/google` (`Inter`, `Playfair_Display`), `globals.css`, `Navbar`, `Footer`, `FloatingWhatsApp`, `data/siteConfig` |
| `app/page.jsx` (`/`) | Static SSG | `HeroSection`, `TrustStrip`, `ServicesSection`, `LocalSeoStrip`, `AboutSection`, `CredentialsSection`, `FaqAccordion`, `PracticalInfoSection`, `TestimonialsSection`, `ConsultationForm`, `lib/jsonld` |
| `app/assessment/page.jsx` (`/assessment`) | Static SSG | `NutritionAssessment` (`'use client'`), `lib/assessment.js`, `Breadcrumbs`, `JsonLd` |
| `app/services/page.jsx` (`/services`) | Static SSG | `ServicesSection`, `data/services`, `Breadcrumbs`, `JsonLd` |
| `app/services/[slug]/page.jsx` (×9) | Static SSG (`generateStaticParams`) | `data/services`, `FaqAccordion`, `lib/jsonld`, `lib/whatsapp`, `Breadcrumbs` |
| `app/about/page.jsx` (`/about`) | Static SSG | `AboutSection`, `CredentialsSection`, `PracticalInfoSection`, `lib/jsonld`, `Breadcrumbs` |
| `app/blog/page.jsx` (`/blog`) | Static SSG | `lib/blog`, `VideosSection`, `Breadcrumbs`, `JsonLd` |
| `app/blog/[slug]/page.jsx` | Static SSG (`generateStaticParams`) | `next-mdx-remote/rsc`, `lib/blog`, `AuthorCard`, `lib/jsonld`, `Breadcrumbs` |
| `app/privacy/page.jsx` (`/privacy`) | Static SSG | `data/siteConfig`, `Breadcrumbs`, `JsonLd` |
| `app/sitemap.js` (`/sitemap.xml`) | Dynamic Route | `data/siteConfig`, `data/services`, `lib/blog` |
| `app/robots.js` (`/robots.txt`) | Dynamic Route | `data/siteConfig` |
| `app/api/send-email/route.js` | Route Handler | `next/server`, `nodemailer`, `lib/validation` |
| `lib/assessment.js` + `lib/assessment.test.js` | Pure Logic + `node:test` | Zero runtime dependencies (6 mandatory clinical test cases + range validation) |

---

## 3. Data Flow — Consultation Booking (Email & WhatsApp)

```mermaid
sequenceDiagram
    actor User
    participant Form as ConsultationForm.jsx
    participant LS as localStorage
    participant Svc as lib/emailService.js
    participant API as /api/send-email/route.js
    participant GM as Gmail SMTP
    participant WA as WhatsApp (wa.me)

    User->>Form: Fill booking details + Privacy Consent
    alt Send via WhatsApp instead
        Form->>WA: Open https://wa.me/9779808531814?text=...
    else Submit via Email
        Form->>Form: Validate phone, optional email, concern, mode, consent
        Form->>Form: Honeypot check (website field empty?)
        Form->>LS: Check & record anonymous rate limit (3/hr)
        Form->>Svc: sendConsultationEmail(data)
        Svc->>API: POST /api/send-email (JSON, max 16KB)
        API->>API: CORS + 16KB guard + IP 3/hr rate limit
        API->>API: Honeypot + whitelist + escHtml()
        alt Rate limit exceeded (HTTP 429)
            API-->>Svc: 429 { error, retryAfter }
            Svc-->>Form: throws RateLimitError(retryAfter)
            Form->>LS: Sync countdown timestamp
            Form-->>User: Blocked banner + live countdown
        else Valid request
            API->>GM: sendMail() via Gmail SMTP
            GM-->>API: 250 OK
            API-->>Svc: 200 { success: true }
            Svc-->>Form: resolved
            Form-->>User: Confirmation banner shown & form reset
        end
    end
```

---

## 4. Security, Privacy & Canonical Layer Map

| Layer | Mechanism | Location |
|---|---|---|
| Canonical Redirect | Permanent 301/308 `www.neetikayastha.com.np` → `https://neetikayastha.com.np` | `next.config.mjs` `redirects()` |
| Transport | `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` | `next.config.mjs` `headers()` |
| Clickjacking | `X-Frame-Options: DENY` + CSP `frame-ancestors 'none'` | `next.config.mjs` `headers()` |
| MIME Sniffing | `X-Content-Type-Options: nosniff` | `next.config.mjs` `headers()` |
| CSP | Self-hosted fonts (`next/font`), restricted `frame-src` (`google.com`, `youtube-nocookie.com`) | `next.config.mjs` `headers()` |
| API Caching | `Cache-Control: no-store` on `/api/:path*` | `next.config.mjs` `headers()` |
| Screening Privacy | Zero storage, cookies, network calls, or URL params for `/assessment` | `components/assessment/NutritionAssessment.jsx`, `lib/assessment.js` |
| Input Validation | Phone (Nepal/E.164), optional email + 200+ disposable domain blocklist, consent | `lib/validation.js` |
| Anti-Bot & DoS | Honeypot `website` field, 16 KB raw body cap, client & IP 3/hr rate limiting | `ConsultationForm.jsx`, `app/api/send-email/route.js` |
| Injection Defense | `escHtml()` + concern/mode whitelists + `<` escaping in `JsonLd.jsx` | `app/api/send-email/route.js`, `components/shared/JsonLd.jsx` |
| Crawler Policy | Disallow `/api/` (all bots + `AdsBot-Google`), allow `Googlebot-Image` | `app/robots.js` |

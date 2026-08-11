# Oxford Constructions — Construction Company Web App

A full-stack web application for **Oxford Constructions**, a (fictional) construction company in Nepal. Built with Next.js 14, TypeScript, Tailwind CSS, and SQLite.

## Features

### Public site
- **Beautiful landing page** — hero, about, services, featured projects, featured specialists, why-choose-us, **CMS-driven testimonials**, **"From the field" news section**, **newsletter signup**, inquiry form, animated stats counters
- **Projects gallery** with filterable list (status + category) and detail pages
- **Project detail pages** — gallery with **lightbox**, **team members who worked on it**, **client feedback**, project details sidebar
- **Specialists directory** organized by department + individual profile pages showing **their projects**
- **News & Insights blog** with 5 categories (News / Awards / Insights / Projects / Careers)
- **Site-wide search** across projects, specialists, and articles
- **Services page** with full descriptions and feature lists
- **About page** with company story, mission, vision, values, and timeline
- **Contact page** with inquiry form, contact details, and embedded map
- **Privacy policy** page
- **Cookie consent banner** with localStorage persistence
- **Back-to-top button** appears on scroll
- **Sticky search bar** in the navbar (desktop) and mobile menu search
- **Newsletter signup** with confirmation
- **JSON-LD structured data** (Organization schema)
- **Auto-generated sitemap.xml** (30 URLs) and **robots.txt**
- Fully responsive, smooth animations, polished UI

### CMS / Admin panel
- **Secure login** (JWT-based session via HttpOnly cookies)
- **Dashboard** with 7 stat cards and recent inquiries
- **Projects CRUD** — create, edit, delete with cover image, gallery, status, dates, budget, featured flag
- **Specialists CRUD** — full team management with expertise tags, avatars, contact info, featured flag
- **Inquiries inbox** — view, mark contacted/closed/reopen, reply via email, delete
- **Posts CRUD** — full blog/insights system with draft/publish, cover image, categories, body editor
- **Testimonials CRUD** — link to projects, star ratings, featured flag, display order
- **Newsletter subscribers** — view all, **export to CSV**, delete
- All CRUD actions fully integrated with the public site

### Inquiry & newsletter system
- Public inquiry form posts to `/api/inquiries` (no auth required)
- Stores in SQLite with status tracking (new / contacted / closed)
- Admin can reply via email, update status, or delete
- Newsletter form posts to `/api/newsletter` with email validation and dedup

## Tech stack

- **Next.js 14** (App Router, Server Components, Route Handlers, dynamic routes, route groups)
- **TypeScript**
- **Tailwind CSS** for styling
- **better-sqlite3** for persistence
- **JWT (jose)** for session auth
- **bcryptjs** for password hashing
- **Framer Motion** for animations
- **Lucide React** for icons
- **Zod-style validation** (manual, with proper error responses)

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Seed the database with sample data
npm run seed

# 3. Run the dev server
npm run dev

# 4. Open http://localhost:3000
```

### Default admin login

- **URL:** `/admin/login`
- **Email:** `admin@oxfordconstructions.com.np`
- **Password:** `Oxford@2024`

> Change these in `.env.local` before going to production.

## Project structure

```
src/
├── app/
│   ├── api/                # Route handlers (REST API)
│   │   ├── auth/           # login, logout, me
│   │   ├── projects/       # CRUD
│   │   ├── specialists/    # CRUD
│   │   ├── posts/          # CRUD (blog)
│   │   ├── testimonials/   # CRUD
│   │   ├── newsletter/     # public POST, admin GET/DELETE
│   │   └── inquiries/      # public POST, admin GET/PATCH/DELETE
│   ├── admin/              # Admin CMS
│   │   ├── (cms)/          # protected route group
│   │   │   ├── page.tsx    # dashboard
│   │   │   ├── posts/      # blog CRUD
│   │   │   ├── testimonials/
│   │   │   └── newsletter/
│   │   └── login/
│   ├── news/               # Public news list & detail
│   ├── projects/           # Public projects list & detail
│   ├── specialists/        # Public specialists list & detail
│   ├── services/
│   ├── about/
│   ├── contact/
│   ├── search/             # Site-wide search
│   ├── privacy/
│   ├── sitemap.ts          # Auto-generated sitemap
│   ├── robots.ts           # Auto-generated robots.txt
│   ├── page.tsx            # Landing page
│   ├── layout.tsx          # Root layout with JSON-LD
│   └── globals.css
├── components/
│   ├── Navbar.tsx          # With search overlay
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── ProjectCard.tsx
│   ├── SpecialistCard.tsx
│   ├── InquiryForm.tsx
│   ├── ProjectForm.tsx     # Admin form
│   ├── SpecialistForm.tsx
│   ├── PostForm.tsx        # Blog editor
│   ├── TestimonialForm.tsx
│   ├── NewsletterSignup.tsx
│   ├── ImageLightbox.tsx   # Fullscreen image gallery
│   ├── AnimatedCounter.tsx # Stats with IntersectionObserver
│   ├── CookieConsent.tsx
│   ├── BackToTop.tsx
│   ├── AdminSidebar.tsx
│   └── Skeletons.tsx
├── lib/
│   ├── db.ts               # SQLite init, schema, types
│   ├── auth.ts             # JWT, login, session
│   ├── queries.ts          # Read-side helpers + search
│   └── utils.ts
└── types/

scripts/
└── seed.mjs                # Populate DB with 36+ records

data/
└── oxford.db               # SQLite database (auto-created)
```

## Database schema

- `users` — admin accounts (bcrypt-hashed)
- `projects` — title, slug, summary, description, location, client, category, status, dates, budget, cover, gallery, featured
- `specialists` — name, role, department, bio, expertise, experience, contact, avatar, featured
- `posts` — title, slug, excerpt, body, category, cover, author, read_minutes, published
- `testimonials` — client info, quote, project_slug, rating, featured, display_order
- `inquiries` — name, email, phone, subject, message, project_type, budget_range, status
- `newsletter_subscribers` — email, name, status
- `project_team` — many-to-many between projects and specialists with role_on_project
- `services` — title, description, icon, display_order

## API reference

### Public (no auth)
- `POST /api/inquiries` — submit inquiry
- `POST /api/newsletter` — subscribe to newsletter
- `GET /sitemap.xml` — auto-generated
- `GET /robots.txt` — auto-generated

### Admin (auth required)
- `POST /api/auth/login` / `POST /api/auth/logout` / `GET /api/auth/me`
- `GET/POST /api/projects`, `PUT/DELETE /api/projects/[id]`
- `GET/POST /api/specialists`, `PUT/DELETE /api/specialists/[id]`
- `GET/POST /api/posts`, `PUT/DELETE /api/posts/[id]`
- `GET/POST /api/testimonials`, `PUT/DELETE /api/testimonials/[id]`
- `GET/DELETE /api/inquiries/[id]`
- `GET /api/inquiries` (admin only)
- `GET /api/newsletter` (admin only) / `DELETE /api/newsletter?id=N`

## Deployment

The app uses SQLite for storage. For production:

1. **VPS (DigitalOcean, Linode, AWS Lightsail)** — recommended for full control
2. **Docker container** — packaged for any cloud
3. **Vercel/Netlify with persistent volume** — works but requires persistent disk for SQLite

> SQLite requires persistent disk storage. For serverless platforms with ephemeral filesystems, swap `better-sqlite3` for a hosted Postgres (only requires changes to `src/lib/db.ts`).

## Customization

- **Colors:** Edit `tailwind.config.ts` (`brand` and `accent` palettes)
- **Company info:** Update `Footer.tsx`, `Hero.tsx`, and `lib/db.ts` admin credentials
- **Logo:** Replace the "O" mark in `Navbar.tsx` and `Footer.tsx`
- **Content:** Use the admin panel at `/admin`

## License

Built for Oxford Constructions as a demonstration project.

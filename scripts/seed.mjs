// Standalone seed script — uses better-sqlite3 directly without TypeScript path resolution.
// Run with: node scripts/seed.mjs

import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.join(__dirname, '..');

const DB_PATH = process.env.DATABASE_PATH
  ? path.resolve(ROOT, process.env.DATABASE_PATH)
  : path.join(ROOT, 'data', 'oxford.db');

const dir = path.dirname(DB_PATH);
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'admin',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    summary TEXT NOT NULL,
    description TEXT NOT NULL,
    location TEXT NOT NULL,
    client TEXT,
    category TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'ongoing',
    start_date TEXT,
    end_date TEXT,
    budget TEXT,
    cover_image TEXT,
    gallery TEXT,
    featured INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS specialists (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    department TEXT,
    bio TEXT NOT NULL,
    expertise TEXT,
    experience_years INTEGER DEFAULT 0,
    email TEXT,
    phone TEXT,
    linkedin TEXT,
    avatar TEXT,
    featured INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    subject TEXT,
    message TEXT NOT NULL,
    project_type TEXT,
    budget_range TEXT,
    status TEXT NOT NULL DEFAULT 'new',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    icon TEXT,
    display_order INTEGER DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    excerpt TEXT NOT NULL,
    body TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'news',
    cover_image TEXT,
    author TEXT NOT NULL DEFAULT 'Oxford Constructions',
    read_minutes INTEGER DEFAULT 5,
    published INTEGER NOT NULL DEFAULT 1,
    published_at TEXT NOT NULL DEFAULT (datetime('now')),
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS testimonials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_name TEXT NOT NULL,
    client_role TEXT,
    client_company TEXT,
    client_avatar TEXT,
    quote TEXT NOT NULL,
    project_slug TEXT,
    rating INTEGER DEFAULT 5,
    featured INTEGER NOT NULL DEFAULT 0,
    display_order INTEGER DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    status TEXT NOT NULL DEFAULT 'active',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS project_team (
    project_id INTEGER NOT NULL,
    specialist_id INTEGER NOT NULL,
    role_on_project TEXT,
    PRIMARY KEY (project_id, specialist_id),
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (specialist_id) REFERENCES specialists(id) ON DELETE CASCADE
  );
`);

// Seed admin
const adminEmail = process.env.ADMIN_EMAIL || 'admin@oxfordconstructions.com.np';
const adminPassword = process.env.ADMIN_PASSWORD || 'Oxford@2024';
const existingAdmin = db.prepare('SELECT id FROM users WHERE email = ?').get(adminEmail);
if (!existingAdmin) {
  const hash = bcrypt.hashSync(adminPassword, 10);
  db.prepare(
    'INSERT INTO users (email, password_hash, name, role) VALUES (?, ?, ?, ?)'
  ).run(adminEmail, hash, 'Administrator', 'admin');
  console.log(`[db] created admin user: ${adminEmail}`);
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const projects = [
  {
    title: 'Kathmandu Heights Residential Complex',
    summary: 'A premium 12-story residential tower in the heart of Kathmandu featuring 48 luxury apartments with panoramic Himalayan views.',
    description: `Kathmandu Heights is a flagship residential development redefining urban living in Nepal's capital. The 12-story tower comprises 48 thoughtfully designed 2-, 3-, and 4-bedroom apartments, each oriented to maximize natural light and frame views of the surrounding valley.

Key features include a rooftop infinity pool, fully equipped fitness center, children's play area, multi-level parking, 24/7 security with CCTV, and backup power. The building's structural system uses ductile moment-resisting frames engineered to exceed Zone V seismic requirements.

Sustainability was a core design principle: rainwater harvesting, solar-assisted water heating, energy-efficient lighting, and locally sourced materials reduced the project's embodied carbon by an estimated 28% compared to conventional construction.

Delivered on time and within budget in 2023, Kathmandu Heights is now home to over 150 residents and remains one of our most awarded projects.`,
    location: 'Lazimpat, Kathmandu',
    client: 'Heights Developers Pvt. Ltd.',
    category: 'Residential',
    status: 'completed',
    start_date: '2020-06-15',
    end_date: '2023-03-30',
    budget: 'NPR 95 Crore',
    cover_image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    ],
    featured: 1,
  },
  {
    title: 'Boudha Heritage Boutique Hotel',
    summary: 'A 32-room boutique hotel built around a restored 19th-century Newari building, blending heritage architecture with modern hospitality.',
    description: `This boutique hotel project involved the meticulous restoration of a heritage Newari structure in Boudhanath and the addition of a contemporary 4-story wing that respects the original architecture while providing modern comfort.

The challenge: integrate international hospitality standards (4-star) with the seismic, accessibility, and fire safety requirements of a heritage building. We worked closely with the Department of Archaeology to preserve every heritage element — carved wooden windows, traditional brick courtyards, and the original pagoda roof — while discreetly introducing modern systems.

The result is a 32-key hotel that has been featured in Condé Nast Traveller and won the UNESCO Asia-Pacific Heritage Award.`,
    location: 'Boudhanath, Kathmandu',
    client: 'Boudha Hospitality Group',
    category: 'Hospitality',
    status: 'completed',
    start_date: '2019-02-10',
    end_date: '2021-11-20',
    budget: 'NPR 42 Crore',
    cover_image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80',
    ],
    featured: 1,
  },
  {
    title: 'Pokhara Lakeside Villas',
    summary: 'Eight luxury hillside villas overlooking Phewa Lake, each with private infinity pool and panoramic Annapurna range views.',
    description: `Eight private villas — five 4-bedroom and three 5-bedroom — were built on a steeply sloping site in Pokhara's premium hillside. The challenge: preserve the natural topography and mature trees while creating generous, light-filled living spaces.

Each villa features a private infinity-edge pool, triple-height living areas, floor-to-ceiling glass facing the lake, locally quarried stone cladding, and green roofs that blend with the landscape.

The project was delivered in 18 months, and all eight villas sold within 6 months of completion — a testament to both the design and the build quality.`,
    location: 'Sarangkot Road, Pokhara',
    client: 'Lakeside Estates',
    category: 'Residential',
    status: 'ongoing',
    start_date: '2023-01-15',
    end_date: '2025-08-30',
    budget: 'NPR 1.2 Arab',
    cover_image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    ],
    featured: 1,
  },
  {
    title: 'Hetauda Industrial Park Infrastructure',
    summary: 'A 25-acre industrial park with internal road network, drainage, water supply, and 8 factory buildings for light manufacturing.',
    description: `This turnkey infrastructure project involved site grading, internal road network (3.2 km of concrete roads), storm water drainage, water supply and sewage treatment, electrical distribution, and the construction of 8 factory buildings ranging from 5,000 to 25,000 sqft.

The park now houses 12 manufacturers employing over 800 people, and serves as a model for industrial development in the region.`,
    location: 'Hetauda, Makwanpur',
    client: 'Hetauda Industrial Development Corp.',
    category: 'Infrastructure',
    status: 'completed',
    start_date: '2017-04-01',
    end_date: '2019-09-30',
    budget: 'NPR 65 Crore',
    cover_image: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1600&q=80',
    gallery: [],
    featured: 0,
  },
  {
    title: 'Lalitpur Mixed-Use Development',
    summary: 'A 9-story mixed-use building with retail at ground level, offices on floors 2-6, and 24 residential apartments above.',
    description: `Located in Jawalakhel, this 9-story mixed-use building integrates street-level retail, class-A office space, and premium residential units in a single structure. The building includes 3 levels of basement parking for 80 vehicles, modern elevators, central HVAC, and a landscaped rooftop terrace.

The façade combines traditional brick jaali screens with floor-to-ceiling glazing, creating a contemporary yet contextual aesthetic that has been widely praised.`,
    location: 'Jawalakhel, Lalitpur',
    client: 'Jawalakhel Holdings',
    category: 'Mixed-Use',
    status: 'ongoing',
    start_date: '2024-03-01',
    end_date: '2026-04-30',
    budget: 'NPR 78 Crore',
    cover_image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80',
    gallery: ['https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80'],
    featured: 0,
  },
  {
    title: 'Dhulikhel Eco-Resort',
    summary: 'A 24-cottage eco-resort built with rammed earth, reclaimed timber, and passive solar design — set on a 6-acre site.',
    description: `This award-winning eco-resort was built almost entirely from local, low-carbon materials: rammed earth walls, reclaimed sal timber, compressed earth blocks, and locally fired traditional tiles. The 24 guest cottages are arranged in a village-like cluster, each with private outdoor space and views of the valley.

The project achieved a 60% reduction in operational energy compared to conventional resorts, and has been certified by the Green Building Council Nepal.`,
    location: 'Dhulikhel, Kavrepalanchok',
    client: 'Eco Retreats Pvt. Ltd.',
    category: 'Hospitality',
    status: 'completed',
    start_date: '2018-05-15',
    end_date: '2020-12-10',
    budget: 'NPR 32 Crore',
    cover_image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1600&q=80',
    gallery: [],
    featured: 0,
  },
  {
    title: 'Birgunj Highway Bridge',
    summary: 'A 240-meter, 4-lane pre-stressed concrete bridge over the Sirsiya river — connecting industrial zones to the East-West Highway.',
    description: `This infrastructure project involved the design and construction of a 240-meter, 4-lane pre-stressed concrete bridge with pedestrian walkways. The bridge is the primary connector for heavy commercial traffic between Birgunj's industrial corridor and the East-West Highway.

The project faced monsoon-related challenges, but our team delivered the bridge 2 months ahead of schedule, earning commendation from the Department of Roads.`,
    location: 'Birgunj, Parsa',
    client: 'Department of Roads, GoN',
    category: 'Infrastructure',
    status: 'upcoming',
    start_date: '2025-01-15',
    end_date: '2027-06-30',
    budget: 'NPR 1.5 Arab',
    cover_image: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?auto=format&fit=crop&w=1600&q=80',
    gallery: [],
    featured: 0,
  },
  {
    title: 'Naxal Office Tower Renovation',
    summary: 'Complete seismic retrofitting, MEP upgrade, and interior transformation of a 1990s office building — delivered while 70% occupied.',
    description: `A 6-story, 80,000 sqft office building originally constructed in 1992 underwent a comprehensive renovation while remaining 70% occupied throughout the 18-month construction period. Work included seismic retrofitting (shear walls, column jacketing), complete MEP replacement, new elevators, façade upgrade, and a redesigned lobby and common areas.

Our phased delivery approach — moving tenants floor by floor — ensured zero business interruption for the anchor tenant, a major bank.`,
    location: 'Naxal, Kathmandu',
    client: 'Confidential',
    category: 'Commercial',
    status: 'completed',
    start_date: '2022-01-10',
    end_date: '2023-08-15',
    budget: 'NPR 28 Crore',
    cover_image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80',
    gallery: [],
    featured: 0,
  },
];

const specialists = [
  {
    name: 'Rajesh Karki',
    role: 'Founder & Managing Director',
    department: 'Leadership',
    bio: `Rajesh founded Oxford Constructions in 2008 after a decade of structural engineering work in the Middle East and Singapore. He holds an M.S. in Structural Engineering from NTU Singapore and a B.E. in Civil Engineering from Tribhuvan University.

A registered Chartered Engineer (CEng, ICE UK) and a Fellow of the Nepal Engineers' Association, Rajesh leads the company's strategic direction and serves as principal-in-charge on all major projects. He is a frequent speaker at construction industry events across South Asia.`,
    expertise: ['Strategic Planning', 'Seismic Engineering', 'Project Finance', 'Quality Systems'],
    experience_years: 28,
    email: 'rajesh.karki@oxfordconstructions.com.np',
    phone: '+977 985-1100001',
    linkedin: 'https://linkedin.com',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
    featured: 1,
  },
  {
    name: 'Sita Pradhan',
    role: 'Chief Architect',
    department: 'Architecture',
    bio: `Sita leads Oxford's in-house architectural team with 18 years of experience spanning residential, hospitality, and institutional design. She trained at the University of Mumbai and holds a license from the Nepal Architects' Council.

Her design philosophy blends contemporary aesthetics with deep respect for Nepal's vernacular traditions. Her work has been recognized by the South Asian Association of Architects with three regional design awards.`,
    expertise: ['Architectural Design', 'Heritage Restoration', 'Sustainable Design', 'Hospitality'],
    experience_years: 18,
    email: 'sita.pradhan@oxfordconstructions.com.np',
    phone: '+977 985-1100002',
    linkedin: 'https://linkedin.com',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    featured: 1,
  },
  {
    name: 'Anil Shrestha',
    role: 'Head of Structural Engineering',
    department: 'Engineering',
    bio: `Anil heads our structural engineering division and is one of Nepal's foremost experts on seismic-resistant design. With a PhD in Earthquake Engineering from the University of Tokyo and 22 years of field experience, he has led the structural design of over 100 buildings across Nepal.

He serves on the technical committee that advises the government on building code updates, and has published 15+ peer-reviewed papers on seismic design.`,
    expertise: ['Seismic Design', 'Steel Structures', 'Reinforced Concrete', 'Structural Analysis'],
    experience_years: 22,
    email: 'anil.shrestha@oxfordconstructions.com.np',
    phone: '+977 985-1100003',
    linkedin: 'https://linkedin.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80',
    featured: 1,
  },
  {
    name: 'Maya Tamang',
    role: 'Director of Project Management',
    department: 'Project Management',
    bio: `Maya oversees the delivery of all Oxford projects, from initial planning through handover. A PMP-certified project manager with 15 years of experience, she is known for her meticulous planning, transparent communication, and ability to deliver complex projects on time.

She has managed projects ranging from NRP 10 Crore residential builds to NRP 1.5 Arab infrastructure developments, and has trained over 30 project managers in the company.`,
    expertise: ['Project Management', 'Schedule Planning', 'Risk Management', 'Stakeholder Communication'],
    experience_years: 15,
    email: 'maya.tamang@oxfordconstructions.com.np',
    phone: '+977 985-1100004',
    linkedin: 'https://linkedin.com',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80',
    featured: 1,
  },
  {
    name: 'Prakash Joshi',
    role: 'Senior MEP Engineer',
    department: 'Engineering',
    bio: `Prakash leads mechanical, electrical, and plumbing design and supervision across Oxford projects. With 20 years of experience including stints in Dubai and Qatar, he brings international standards to every project.

He specializes in energy-efficient MEP systems and has helped clients achieve 30-40% reductions in operational energy costs.`,
    expertise: ['HVAC Design', 'Electrical Systems', 'Plumbing', 'Fire Safety', 'Energy Efficiency'],
    experience_years: 20,
    email: 'prakash.joshi@oxfordconstructions.com.np',
    phone: '+977 985-1100005',
    linkedin: 'https://linkedin.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    featured: 0,
  },
  {
    name: 'Rina Maharjan',
    role: 'Lead Interior Designer',
    department: 'Interior Design',
    bio: `Rina heads our interior design studio, creating refined, functional interiors for residential, hospitality, and commercial projects. Trained at the National Institute of Design (India) and with 12 years of practice, her work is characterized by warm materiality, careful lighting, and meticulous detailing.

She has been featured in Architectural Digest India and is a regular contributor to design publications.`,
    expertise: ['Spatial Design', 'Material Selection', 'Lighting Design', 'Custom Furniture'],
    experience_years: 12,
    email: 'rina.maharjan@oxfordconstructions.com.np',
    phone: '+977 985-1100006',
    linkedin: 'https://linkedin.com',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
    featured: 0,
  },
  {
    name: 'Deepak Rana',
    role: 'Senior Site Engineer',
    department: 'Construction',
    bio: `Deepak supervises on-site execution with 16 years of experience managing construction sites across Nepal. Known for his hands-on leadership, he ensures quality, safety, and timeline targets are met on every project.

He has supervised the construction of over 1 million sqft of built space, including some of our most complex projects.`,
    expertise: ['Site Supervision', 'Quality Control', 'Safety Management', 'Concrete Technology'],
    experience_years: 16,
    email: 'deepak.rana@oxfordconstructions.com.np',
    phone: '+977 985-1100007',
    linkedin: 'https://linkedin.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    featured: 0,
  },
  {
    name: 'Anjali Bhattarai',
    role: 'Chief Financial Officer',
    department: 'Finance & Admin',
    bio: `Anjali manages the financial health of the company and all client-facing financial reporting. A Chartered Accountant (ICAN) with an MBA from Kathmandu University, she has 14 years of experience in construction finance.

She is known for transparent client reporting and rigorous cost control, helping our clients avoid costly surprises.`,
    expertise: ['Construction Finance', 'Cost Control', 'Contract Administration', 'Tax Planning'],
    experience_years: 14,
    email: 'anjali.bhattarai@oxfordconstructions.com.np',
    phone: '+977 985-1100008',
    linkedin: 'https://linkedin.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=80',
    featured: 0,
  },
];

const services = [
  { title: 'Residential Construction', description: 'Custom homes, villas, and apartments built with care — from foundation to finishing, tailored to your family.', icon: 'Home', display_order: 1 },
  { title: 'Commercial Buildings', description: 'Office towers, retail spaces, and mixed-use developments engineered for performance and prestige.', icon: 'Building2', display_order: 2 },
  { title: 'Infrastructure & Roads', description: "Bridges, highways, drainage, and public infrastructure built to withstand Nepal's diverse terrain.", icon: 'Ruler', display_order: 3 },
  { title: 'Renovation & Remodeling', description: 'Modernize, expand, or transform existing structures with minimal disruption and maximum impact.', icon: 'Hammer', display_order: 4 },
  { title: 'Interior Design', description: 'End-to-end interior solutions — spatial planning, materials, lighting, and bespoke finishes.', icon: 'PaintBucket', display_order: 5 },
  { title: 'Project Management', description: 'Turnkey delivery: planning, procurement, supervision, and quality control across all phases.', icon: 'HardHat', display_order: 6 },
];

// Clear existing data
db.exec(`DELETE FROM projects; DELETE FROM specialists; DELETE FROM services; DELETE FROM posts; DELETE FROM testimonials; DELETE FROM newsletter_subscribers; DELETE FROM project_team;`);

const insertProject = db.prepare(`
  INSERT INTO projects (slug, title, summary, description, location, client, category, status, start_date, end_date, budget, cover_image, gallery, featured)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

for (const p of projects) {
  insertProject.run(
    slugify(p.title),
    p.title,
    p.summary,
    p.description,
    p.location,
    p.client,
    p.category,
    p.status,
    p.start_date,
    p.end_date,
    p.budget,
    p.cover_image,
    p.gallery && p.gallery.length > 0 ? JSON.stringify(p.gallery) : null,
    p.featured
  );
}
console.log(`✓ Seeded ${projects.length} projects`);

const insertSpec = db.prepare(`
  INSERT INTO specialists (slug, name, role, department, bio, expertise, experience_years, email, phone, linkedin, avatar, featured)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

for (const s of specialists) {
  insertSpec.run(
    slugify(s.name),
    s.name,
    s.role,
    s.department,
    s.bio,
    JSON.stringify(s.expertise),
    s.experience_years,
    s.email,
    s.phone,
    s.linkedin,
    s.avatar,
    s.featured
  );
}
console.log(`✓ Seeded ${specialists.length} specialists`);

const insertService = db.prepare(`
  INSERT INTO services (title, description, icon, display_order)
  VALUES (?, ?, ?, ?)
`);

for (const s of services) {
  insertService.run(s.title, s.description, s.icon, s.display_order);
}
console.log(`✓ Seeded ${services.length} services`);

// Posts
const posts = [
  {
    title: 'Oxford Constructions Wins NEA Award for Heritage Restoration',
    slug: 'nea-award-heritage-restoration',
    excerpt: 'The Boudha Heritage Boutique Hotel project has been recognized with the Nepal Engineers’ Association Award for Excellence in Heritage Restoration.',
    body: `We’re honored to share that our Boudha Heritage Boutique Hotel project has been awarded the Nepal Engineers’ Association (NEA) Award for Excellence in Heritage Restoration.

The award recognizes the meticulous work our team did to integrate a contemporary 4-story hospitality wing with a restored 19th-century Newari building, while preserving every heritage element under the watchful eye of the Department of Archaeology.

We thank our client, the project team, and the local craftspeople who made this possible.`,
    category: 'awards',
    cover_image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=80',
    author: 'Rajesh Karki',
    read_minutes: 3,
    published_at: '2025-03-12 09:00:00',
  },
  {
    title: 'Why Every Building in Nepal Should Be Seismically Retrofittable',
    slug: 'seismic-retrofitting-nepal',
    excerpt: 'A practical guide for property owners: when to retrofit, what it costs, and how to navigate the engineering and regulatory process.',
    body: `Nepal sits in one of the most seismically active zones on Earth. Yet the majority of our built environment—especially older buildings in the Kathmandu Valley—was constructed before modern seismic codes.

In this piece, our Head of Structural Engineering, Dr. Anil Shrestha, walks through the practical realities of seismic retrofitting: how to know if your building needs it, what the process looks like, typical costs, and how to choose a contractor.

**The short version:** if your building was constructed before 2003, you should at minimum get a structural assessment. Many retrofits are far less invasive and expensive than owners fear.`,
    category: 'insights',
    cover_image: 'https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?auto=format&fit=crop&w=1600&q=80',
    author: 'Anil Shrestha',
    read_minutes: 7,
    published_at: '2025-02-20 10:30:00',
  },
  {
    title: 'Behind the Build: Pokhara Lakeside Villas',
    slug: 'behind-the-build-pokhara-villas',
    excerpt: 'A photo journal of the 18-month build of eight luxury hillside villas in Pokhara—from site excavation to final landscaping.',
    body: `We started Pokhara Lakeside Villas in January 2023 with a steep hillside, mature trees, and a brief to deliver eight luxury villas that felt at one with the landscape.

This photo journal walks through each major phase: the 4-month site preparation that preserved over 80% of the original tree cover, the structural concrete work, the locally-quarried stone cladding, the installation of the infinity pools, and the final interior fit-out by Rina Maharjan’s team.

The project was delivered in 18 months and all eight villas sold within 6 months of completion.`,
    category: 'projects',
    cover_image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    author: 'Maya Tamang',
    read_minutes: 5,
    published_at: '2025-01-15 14:00:00',
  },
  {
    title: 'We’re Hiring: Senior Project Manager (Lalitpur)',
    slug: 'hiring-senior-project-manager',
    excerpt: 'Join our team. We’re looking for an experienced project manager to lead residential and commercial builds in the Kathmandu Valley.',
    body: `Oxford Constructions is hiring a Senior Project Manager to lead our growing portfolio of residential and commercial projects in the Kathmandu Valley.

**The role:**
- Manage 2-3 concurrent projects ranging from NPR 20 Crore to NPR 1 Arab+
- Lead site teams, coordinate with design and procurement
- Own project schedule, budget, and quality
- Report to the Director of Project Management

**You should have:**
- 10+ years of construction project management experience
- A degree in civil engineering or related field
- PMP certification preferred
- Strong client communication skills
- Fluency in English and Nepali

We offer a competitive salary, health insurance, professional development budget, and the opportunity to work on some of the most interesting projects in Nepal.

To apply, send your CV to careers@oxfordconstructions.com.np.`,
    category: 'careers',
    cover_image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80',
    author: 'Oxford HR',
    read_minutes: 2,
    published_at: '2024-12-05 09:00:00',
  },
  {
    title: 'Oxford Constructions Joins Nepal Green Building Council',
    slug: 'green-building-council-membership',
    excerpt: 'We’ve joined the Nepal Green Building Council as a founding Patron member, deepening our commitment to sustainable construction.',
    body: `Oxford Constructions is now a Patron member of the Nepal Green Building Council (NGBC), joining a coalition of firms working to mainstream sustainable building practices in Nepal.

As part of our membership, we’ve committed to:
- Certifying at least 30% of new builds to NGBC standards by 2027
- Sharing our embodied carbon data publicly
- Mentoring two SME builders per year on green construction practices
- Contributing to the council’s technical committees on materials and energy

This builds on our prior certification of the Dhulikhel Eco-Resort, which achieved a 60% reduction in operational energy.`,
    category: 'news',
    cover_image: 'https://images.unsplash.com/photo-1518737743670-4ad14c69e2bf?auto=format&fit=crop&w=1600&q=80',
    author: 'Rajesh Karki',
    read_minutes: 3,
    published_at: '2024-11-18 11:00:00',
  },
  {
    title: 'How We Deliver On Time, Every Time',
    slug: 'how-we-deliver-on-time',
    excerpt: 'A look inside the project management system that has helped us deliver 95% of projects on or ahead of schedule.',
    body: `One of the things we’re most proud of at Oxford is our on-time delivery rate: 95% of projects delivered on or before the contracted deadline, over our 16-year history.

In this piece, our Director of Project Management Maya Tamang walks through the system that makes it possible: weekly lookahead meetings, the 2-week rolling schedule, the “no surprises” client reporting cadence, and the cultural norms we’ve built around accountability.

It’s not magic—it’s process, discipline, and a team that genuinely cares.`,
    category: 'insights',
    cover_image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80',
    author: 'Maya Tamang',
    read_minutes: 6,
    published_at: '2024-10-22 08:30:00',
  },
];

const insertPost = db.prepare(`
  INSERT INTO posts (slug, title, excerpt, body, category, cover_image, author, read_minutes, published, published_at)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
`);

for (const p of posts) {
  insertPost.run(
    slugify(p.title),
    p.title,
    p.excerpt,
    p.body,
    p.category,
    p.cover_image,
    p.author,
    p.read_minutes,
    p.published_at
  );
}
console.log(`✓ Seeded ${posts.length} blog posts`);

// Testimonials
const testimonials = [
  {
    client_name: 'Rajesh Shrestha',
    client_role: 'Homeowner',
    client_company: 'Dhulikhel Villa',
    quote: 'Oxford Constructions turned our dream of a hillside home in Dhulikhel into a reality. Their team was professional, transparent, and the craftsmanship was extraordinary. Three years on, the house still feels brand new.',
    project_slug: 'dhulikhel-eco-resort',
    rating: 5,
    featured: 1,
    display_order: 1,
    client_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    client_name: 'Anjali Karki',
    client_role: 'CFO',
    client_company: 'Heights Developers',
    quote: 'We have worked with Oxford on three residential towers now. Their pre-construction planning and weekly reporting is in a class of its own. We have never had a budget surprise. That is rare in this industry.',
    project_slug: 'kathmandu-heights-residential-complex',
    rating: 5,
    featured: 1,
    display_order: 2,
    client_avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
  },
  {
    client_name: 'Daniel P. McAllister',
    client_role: 'General Manager',
    client_company: 'Boudha Hospitality Group',
    quote: 'Restoring a heritage building while adding a modern wing is genuinely difficult work. Oxford’s team understood both the regulatory environment and the craft required. The result has been featured in Condé Nast Traveller.',
    project_slug: 'boudha-heritage-boutique-hotel',
    rating: 5,
    featured: 1,
    display_order: 3,
    client_avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
  },
  {
    client_name: 'Sunita Tamang',
    client_role: 'Director',
    client_company: 'Lakeside Estates',
    quote: 'Eight villas, steep hillside, tight 18-month schedule. Oxford delivered on every promise. Every villa sold within six months of completion—that is the ultimate validation of the build quality.',
    project_slug: 'pokhara-lakeside-villas',
    rating: 5,
    featured: 0,
    display_order: 4,
    client_avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
  },
  {
    client_name: 'Hari Pandey',
    client_role: 'Operations Lead',
    client_company: 'Hetauda Industrial Dev.',
    quote: 'Turnkey delivery of a 25-acre industrial park is not for the faint of heart. Oxford coordinated the road, drainage, water, and 8 factory buildings with impressive professionalism. The park now houses 12 manufacturers.',
    project_slug: 'hetauda-industrial-park-infrastructure',
    rating: 5,
    featured: 0,
    display_order: 5,
    client_avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  },
];

const insertTestimonial = db.prepare(`
  INSERT INTO testimonials (client_name, client_role, client_company, client_avatar, quote, project_slug, rating, featured, display_order)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

for (const t of testimonials) {
  insertTestimonial.run(
    t.client_name,
    t.client_role,
    t.client_company,
    t.client_avatar,
    t.quote,
    t.project_slug,
    t.rating,
    t.featured,
    t.display_order
  );
}
console.log(`✓ Seeded ${testimonials.length} testimonials`);

// Project team — link specialists to projects
const projectTeam = [
  { projectSlug: 'kathmandu-heights-residential-complex', members: [
    { specialistSlug: 'rajesh-karki', role_on_project: 'Principal-in-Charge' },
    { specialistSlug: 'sita-pradhan', role_on_project: 'Lead Architect' },
    { specialistSlug: 'anil-shrestha', role_on_project: 'Structural Lead' },
    { specialistSlug: 'prakash-joshi', role_on_project: 'MEP Lead' },
    { specialistSlug: 'rina-maharjan', role_on_project: 'Interior Design Lead' },
    { specialistSlug: 'maya-tamang', role_on_project: 'Project Director' },
  ]},
  { projectSlug: 'boudha-heritage-boutique-hotel', members: [
    { specialistSlug: 'rajesh-karki', role_on_project: 'Principal-in-Charge' },
    { specialistSlug: 'sita-pradhan', role_on_project: 'Heritage Architect' },
    { specialistSlug: 'anil-shrestha', role_on_project: 'Structural Lead' },
    { specialistSlug: 'rina-maharjan', role_on_project: 'Interior Design Lead' },
    { specialistSlug: 'deepak-rana', role_on_project: 'Site Lead' },
  ]},
  { projectSlug: 'pokhara-lakeside-villas', members: [
    { specialistSlug: 'rajesh-karki', role_on_project: 'Principal-in-Charge' },
    { specialistSlug: 'sita-pradhan', role_on_project: 'Lead Architect' },
    { specialistSlug: 'anil-shrestha', role_on_project: 'Structural Lead' },
    { specialistSlug: 'prakash-joshi', role_on_project: 'MEP Lead' },
    { specialistSlug: 'rina-maharjan', role_on_project: 'Interior Design Lead' },
    { specialistSlug: 'maya-tamang', role_on_project: 'Project Director' },
    { specialistSlug: 'deepak-rana', role_on_project: 'Site Lead' },
  ]},
  { projectSlug: 'hetauda-industrial-park-infrastructure', members: [
    { specialistSlug: 'rajesh-karki', role_on_project: 'Principal-in-Charge' },
    { specialistSlug: 'anil-shrestha', role_on_project: 'Structural Lead' },
    { specialistSlug: 'maya-tamang', role_on_project: 'Project Director' },
    { specialistSlug: 'deepak-rana', role_on_project: 'Site Lead' },
  ]},
  { projectSlug: 'lalitpur-mixed-use-development', members: [
    { specialistSlug: 'sita-pradhan', role_on_project: 'Lead Architect' },
    { specialistSlug: 'anil-shrestha', role_on_project: 'Structural Lead' },
    { specialistSlug: 'prakash-joshi', role_on_project: 'MEP Lead' },
    { specialistSlug: 'maya-tamang', role_on_project: 'Project Director' },
  ]},
  { projectSlug: 'dhulikhel-eco-resort', members: [
    { specialistSlug: 'sita-pradhan', role_on_project: 'Lead Architect' },
    { specialistSlug: 'rina-maharjan', role_on_project: 'Interior Design Lead' },
    { specialistSlug: 'maya-tamang', role_on_project: 'Project Director' },
  ]},
  { projectSlug: 'birgunj-highway-bridge', members: [
    { specialistSlug: 'rajesh-karki', role_on_project: 'Principal-in-Charge' },
    { specialistSlug: 'anil-shrestha', role_on_project: 'Structural Lead' },
    { specialistSlug: 'maya-tamang', role_on_project: 'Project Director' },
  ]},
  { projectSlug: 'naxal-office-tower-renovation', members: [
    { specialistSlug: 'anil-shrestha', role_on_project: 'Structural Lead' },
    { specialistSlug: 'prakash-joshi', role_on_project: 'MEP Lead' },
    { specialistSlug: 'rina-maharjan', role_on_project: 'Interior Design Lead' },
    { specialistSlug: 'maya-tamang', role_on_project: 'Project Director' },
  ]},
];

const projectIdBySlug = {};
for (const row of db.prepare('SELECT id, slug FROM projects').all()) {
  projectIdBySlug[row.slug] = row.id;
}
const specialistIdBySlug = {};
for (const row of db.prepare('SELECT id, slug FROM specialists').all()) {
  specialistIdBySlug[row.slug] = row.id;
}

const insertTeam = db.prepare(`INSERT INTO project_team (project_id, specialist_id, role_on_project) VALUES (?, ?, ?)`);
let teamCount = 0;
for (const pt of projectTeam) {
  const pid = projectIdBySlug[pt.projectSlug];
  if (!pid) continue;
  for (const m of pt.members) {
    const sid = specialistIdBySlug[m.specialistSlug];
    if (!sid) continue;
    insertTeam.run(pid, sid, m.role_on_project);
    teamCount++;
  }
}
console.log(`✓ Seeded ${teamCount} project-team links`);

db.close();

console.log('\n✅ Seed complete!');
console.log('\nAdmin credentials:');
console.log('  Email:    admin@oxfordconstructions.com.np');
console.log('  Password: Oxford@2024');
console.log('\nAdmin login URL: /admin/login');

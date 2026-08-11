import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import bcrypt from 'bcryptjs';

const DB_PATH = process.env.DATABASE_PATH || './data/oxford.db';

// Ensure data directory exists
const dir = path.dirname(DB_PATH);
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

let _db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (_db) return _db;
  _db = new Database(DB_PATH);
  _db.pragma('journal_mode = WAL');
  _db.pragma('foreign_keys = ON');
  initSchema(_db);
  return _db;
}

function initSchema(db: Database.Database) {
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

  // Seed admin user if not exists (INSERT OR IGNORE keeps this race-safe across
  // parallel build workers that each open their own DB connection)
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@oxfordconstructions.com.np';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Oxford@2024';
  const hash = bcrypt.hashSync(adminPassword, 10);
  const result = db
    .prepare('INSERT OR IGNORE INTO users (email, password_hash, name, role) VALUES (?, ?, ?, ?)')
    .run(adminEmail, hash, 'Administrator', 'admin');
  if (result.changes > 0) {
    console.log(`[db] seeded admin user: ${adminEmail}`);
  }
}

// Row types
export interface ProjectRow {
  id: number;
  slug: string;
  title: string;
  summary: string;
  description: string;
  location: string;
  client: string | null;
  category: string;
  status: string;
  start_date: string | null;
  end_date: string | null;
  budget: string | null;
  cover_image: string | null;
  gallery: string | null; // JSON string
  featured: number;
  created_at: string;
  updated_at: string;
}

export interface SpecialistRow {
  id: number;
  slug: string;
  name: string;
  role: string;
  department: string | null;
  bio: string;
  expertise: string | null; // JSON string
  experience_years: number;
  email: string | null;
  phone: string | null;
  linkedin: string | null;
  avatar: string | null;
  featured: number;
  created_at: string;
  updated_at: string;
}

export interface InquiryRow {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  project_type: string | null;
  budget_range: string | null;
  status: string;
  created_at: string;
}

export interface ServiceRow {
  id: number;
  title: string;
  description: string;
  icon: string | null;
  display_order: number;
}

export interface PostRow {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  cover_image: string | null;
  author: string;
  read_minutes: number;
  published: number;
  published_at: string;
  created_at: string;
  updated_at: string;
}

export interface TestimonialRow {
  id: number;
  client_name: string;
  client_role: string | null;
  client_company: string | null;
  client_avatar: string | null;
  quote: string;
  project_slug: string | null;
  rating: number;
  featured: number;
  display_order: number;
  created_at: string;
}

export interface NewsletterSubscriberRow {
  id: number;
  email: string;
  name: string | null;
  status: string;
  created_at: string;
}

// Helper to parse JSON fields
export function parseProject(row: ProjectRow) {
  if (!row) return row;
  return {
    ...row,
    featured: !!row.featured,
    gallery: row.gallery ? JSON.parse(row.gallery) : [],
  };
}

export function parseSpecialist(row: SpecialistRow) {
  if (!row) return row;
  return {
    ...row,
    featured: !!row.featured,
    expertise: row.expertise ? JSON.parse(row.expertise) : [],
  };
}

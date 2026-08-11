import { getDb, parseProject, parseSpecialist, ProjectRow, SpecialistRow, PostRow, TestimonialRow } from './db';

export function getFeaturedProjects(limit = 3) {
  const db = getDb();
  const rows = db
    .prepare(
      'SELECT * FROM projects WHERE featured = 1 ORDER BY created_at DESC LIMIT ?'
    )
    .all(limit) as ProjectRow[];
  return rows.map(parseProject);
}

export function getAllProjects(filters?: { status?: string; category?: string }) {
  const db = getDb();
  let sql = 'SELECT * FROM projects WHERE 1=1';
  const params: any[] = [];
  if (filters?.status) {
    sql += ' AND status = ?';
    params.push(filters.status);
  }
  if (filters?.category) {
    sql += ' AND category = ?';
    params.push(filters.category);
  }
  sql += ' ORDER BY created_at DESC';
  const rows = db.prepare(sql).all(...params) as ProjectRow[];
  return rows.map(parseProject);
}

export function getProjectBySlug(slug: string) {
  const db = getDb();
  const row = db.prepare('SELECT * FROM projects WHERE slug = ?').get(slug) as
    | ProjectRow
    | undefined;
  return row ? parseProject(row) : null;
}

export function getProjectById(id: number) {
  const db = getDb();
  const row = db.prepare('SELECT * FROM projects WHERE id = ?').get(id) as
    | ProjectRow
    | undefined;
  return row ? parseProject(row) : null;
}

export function getFeaturedSpecialists(limit = 4) {
  const db = getDb();
  const rows = db
    .prepare(
      'SELECT * FROM specialists WHERE featured = 1 ORDER BY experience_years DESC LIMIT ?'
    )
    .all(limit) as SpecialistRow[];
  return rows.map(parseSpecialist);
}

export function getAllSpecialists() {
  const db = getDb();
  const rows = db
    .prepare('SELECT * FROM specialists ORDER BY experience_years DESC, name ASC')
    .all() as SpecialistRow[];
  return rows.map(parseSpecialist);
}

export function getSpecialistBySlug(slug: string) {
  const db = getDb();
  const row = db.prepare('SELECT * FROM specialists WHERE slug = ?').get(slug) as
    | SpecialistRow
    | undefined;
  return row ? parseSpecialist(row) : null;
}

export function getSpecialistById(id: number) {
  const db = getDb();
  const row = db.prepare('SELECT * FROM specialists WHERE id = ?').get(id) as
    | SpecialistRow
    | undefined;
  return row ? parseSpecialist(row) : null;
}

export function getServices() {
  const db = getDb();
  return db.prepare('SELECT * FROM services ORDER BY display_order ASC, id ASC').all() as {
    id: number;
    title: string;
    description: string;
    icon: string | null;
    display_order: number;
  }[];
}

export function getStats() {
  const db = getDb();
  const projects = db.prepare('SELECT COUNT(*) as c FROM projects').get() as { c: number };
  const ongoing = db
    .prepare("SELECT COUNT(*) as c FROM projects WHERE status = 'ongoing'")
    .get() as { c: number };
  const completed = db
    .prepare("SELECT COUNT(*) as c FROM projects WHERE status = 'completed'")
    .get() as { c: number };
  const specialists = db.prepare('SELECT COUNT(*) as c FROM specialists').get() as { c: number };
  return {
    projects: projects.c,
    ongoing: ongoing.c,
    completed: completed.c,
    specialists: specialists.c,
  };
}

// Posts
export function getAllPosts(onlyPublished = true) {
  const db = getDb();
  const sql = onlyPublished
    ? 'SELECT * FROM posts WHERE published = 1 ORDER BY published_at DESC'
    : 'SELECT * FROM posts ORDER BY published_at DESC';
  return db.prepare(sql).all() as PostRow[];
}

export function getPostBySlug(slug: string) {
  const db = getDb();
  return db.prepare('SELECT * FROM posts WHERE slug = ? AND published = 1').get(slug) as
    | PostRow
    | undefined;
}

export function getPostById(id: number) {
  const db = getDb();
  return db.prepare('SELECT * FROM posts WHERE id = ?').get(id) as PostRow | undefined;
}

export function getFeaturedPosts(limit = 3) {
  const db = getDb();
  return db
    .prepare(
      'SELECT * FROM posts WHERE published = 1 ORDER BY published_at DESC LIMIT ?'
    )
    .all(limit) as PostRow[];
}

export function getRelatedPosts(currentSlug: string, category: string, limit = 3) {
  const db = getDb();
  return db
    .prepare(
      `SELECT * FROM posts WHERE published = 1 AND slug != ? AND category = ?
       ORDER BY published_at DESC LIMIT ?`
    )
    .all(currentSlug, category, limit) as PostRow[];
}

// Testimonials
export function getAllTestimonials() {
  const db = getDb();
  return db
    .prepare('SELECT * FROM testimonials ORDER BY display_order ASC, id ASC')
    .all() as TestimonialRow[];
}

export function getFeaturedTestimonials(limit = 3) {
  const db = getDb();
  return db
    .prepare('SELECT * FROM testimonials WHERE featured = 1 ORDER BY display_order ASC LIMIT ?')
    .all(limit) as TestimonialRow[];
}

export function getTestimonialsForProject(slug: string) {
  const db = getDb();
  return db
    .prepare('SELECT * FROM testimonials WHERE project_slug = ?')
    .all(slug) as TestimonialRow[];
}

// Project team
export function getProjectTeam(projectId: number) {
  const db = getDb();
  return db
    .prepare(
      `SELECT s.*, pt.role_on_project
       FROM project_team pt
       JOIN specialists s ON s.id = pt.specialist_id
       WHERE pt.project_id = ?
       ORDER BY pt.role_on_project`
    )
    .all(projectId) as (SpecialistRow & { role_on_project: string | null })[];
}

export function getSpecialistProjects(specialistId: number) {
  const db = getDb();
  return db
    .prepare(
      `SELECT p.*, pt.role_on_project
       FROM project_team pt
       JOIN projects p ON p.id = pt.project_id
       WHERE pt.specialist_id = ?
       ORDER BY p.created_at DESC`
    )
    .all(specialistId) as (ProjectRow & { role_on_project: string | null })[];
}

// Search
export interface SearchResult {
  type: 'project' | 'specialist' | 'post';
  title: string;
  excerpt: string;
  href: string;
  image: string | null;
  meta: string;
}

export function search(q: string): SearchResult[] {
  const db = getDb();
  const term = `%${q.toLowerCase()}%`;
  const results: SearchResult[] = [];

  const projects = db
    .prepare(
      `SELECT slug, title, summary, cover_image, category, status FROM projects
       WHERE LOWER(title) LIKE ? OR LOWER(summary) LIKE ? OR LOWER(location) LIKE ? OR LOWER(category) LIKE ?
       LIMIT 10`
    )
    .all(term, term, term, term) as any[];
  for (const p of projects) {
    results.push({
      type: 'project',
      title: p.title,
      excerpt: p.summary,
      href: `/projects/${p.slug}`,
      image: p.cover_image,
      meta: `${p.category} · ${p.status}`,
    });
  }

  const specialists = db
    .prepare(
      `SELECT slug, name, role, avatar, department FROM specialists
       WHERE LOWER(name) LIKE ? OR LOWER(role) LIKE ? OR LOWER(department) LIKE ?
       LIMIT 10`
    )
    .all(term, term, term) as any[];
  for (const s of specialists) {
    results.push({
      type: 'specialist',
      title: s.name,
      excerpt: s.role,
      href: `/specialists/${s.slug}`,
      image: s.avatar,
      meta: s.department || 'Specialist',
    });
  }

  const posts = db
    .prepare(
      `SELECT slug, title, excerpt, cover_image, category FROM posts
       WHERE published = 1 AND (LOWER(title) LIKE ? OR LOWER(excerpt) LIKE ? OR LOWER(category) LIKE ?)
       LIMIT 10`
    )
    .all(term, term, term) as any[];
  for (const p of posts) {
    results.push({
      type: 'post',
      title: p.title,
      excerpt: p.excerpt,
      href: `/news/${p.slug}`,
      image: p.cover_image,
      meta: p.category,
    });
  }

  return results;
}

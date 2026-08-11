import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { slugify } from '@/lib/utils';

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const {
      name,
      role,
      department,
      bio,
      expertise,
      experience_years,
      email,
      phone,
      linkedin,
      avatar,
      featured,
    } = body;

    if (!name || !role || !bio) {
      return NextResponse.json(
        { error: 'Name, role, and bio are required' },
        { status: 400 }
      );
    }

    let slug = slugify(name);
    const db = getDb();
    const existing = db.prepare('SELECT id FROM specialists WHERE slug = ?').get(slug);
    if (existing) {
      slug = `${slug}-${Date.now().toString(36)}`;
    }

    const result = db
      .prepare(
        `INSERT INTO specialists
         (slug, name, role, department, bio, expertise, experience_years, email, phone, linkedin, avatar, featured)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        slug,
        name,
        role,
        department || null,
        bio,
        expertise ? JSON.stringify(expertise) : null,
        experience_years || 0,
        email || null,
        phone || null,
        linkedin || null,
        avatar || null,
        featured ? 1 : 0
      );

    return NextResponse.json({ success: true, id: result.lastInsertRowid, slug });
  } catch (err: any) {
    console.error('specialist create error', err);
    return NextResponse.json({ error: 'Failed to create specialist' }, { status: 500 });
  }
}

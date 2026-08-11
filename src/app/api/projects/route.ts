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
      title,
      summary,
      description,
      location,
      client,
      category,
      status,
      start_date,
      end_date,
      budget,
      cover_image,
      gallery,
      featured,
    } = body;

    if (!title || !summary || !description || !location || !category) {
      return NextResponse.json(
        { error: 'Title, summary, description, location, and category are required' },
        { status: 400 }
      );
    }

    let slug = slugify(title);
    const db = getDb();
    const existing = db.prepare('SELECT id FROM projects WHERE slug = ?').get(slug);
    if (existing) {
      slug = `${slug}-${Date.now().toString(36)}`;
    }

    const result = db
      .prepare(
        `INSERT INTO projects
         (slug, title, summary, description, location, client, category, status, start_date, end_date, budget, cover_image, gallery, featured)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        slug,
        title,
        summary,
        description,
        location,
        client || null,
        category,
        status || 'ongoing',
        start_date || null,
        end_date || null,
        budget || null,
        cover_image || null,
        gallery ? JSON.stringify(gallery) : null,
        featured ? 1 : 0
      );

    return NextResponse.json({ success: true, id: result.lastInsertRowid, slug });
  } catch (err: any) {
    console.error('project create error', err);
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 });
  }
}

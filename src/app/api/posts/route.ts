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
    const { title, excerpt, body: postBody, category, cover_image, author, read_minutes, published, published_at } = body;

    if (!title || !excerpt || !postBody) {
      return NextResponse.json(
        { error: 'Title, excerpt, and body are required' },
        { status: 400 }
      );
    }

    let slug = slugify(title);
    const db = getDb();
    const existing = db.prepare('SELECT id FROM posts WHERE slug = ?').get(slug);
    if (existing) slug = `${slug}-${Date.now().toString(36)}`;

    const result = db
      .prepare(
        `INSERT INTO posts (slug, title, excerpt, body, category, cover_image, author, read_minutes, published, published_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        slug,
        title,
        excerpt,
        postBody,
        category || 'news',
        cover_image || null,
        author || 'Oxford Constructions',
        read_minutes || 5,
        published ? 1 : 0,
        published_at || new Date().toISOString().slice(0, 19).replace('T', ' ')
      );

    return NextResponse.json({ success: true, id: result.lastInsertRowid, slug });
  } catch (err: any) {
    console.error('post create error', err);
    return NextResponse.json({ error: 'Failed to create post' }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const body = await req.json();
    const { client_name, client_role, client_company, client_avatar, quote, project_slug, rating, featured, display_order } = body;

    if (!client_name || !quote) {
      return NextResponse.json({ error: 'Client name and quote are required' }, { status: 400 });
    }

    const db = getDb();
    const result = db
      .prepare(
        `INSERT INTO testimonials (client_name, client_role, client_company, client_avatar, quote, project_slug, rating, featured, display_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        client_name,
        client_role || null,
        client_company || null,
        client_avatar || null,
        quote,
        project_slug || null,
        rating || 5,
        featured ? 1 : 0,
        display_order || 0
      );
    return NextResponse.json({ success: true, id: result.lastInsertRowid });
  } catch (err) {
    console.error('testimonial create error', err);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

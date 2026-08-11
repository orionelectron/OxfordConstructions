import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

async function checkAuth() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return null;
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = await checkAuth();
  if (authError) return authError;
  const { id } = await params;
  const body = await req.json();
  const db = getDb();

  const fields = ['client_name', 'client_role', 'client_company', 'client_avatar', 'quote', 'project_slug', 'rating', 'display_order'];
  const updates: string[] = [];
  const values: any[] = [];
  for (const f of fields) {
    if (body[f] !== undefined) {
      updates.push(`${f} = ?`);
      values.push(body[f] || null);
    }
  }
  if (body.featured !== undefined) {
    updates.push('featured = ?');
    values.push(body.featured ? 1 : 0);
  }
  values.push(id);
  db.prepare(`UPDATE testimonials SET ${updates.join(', ')} WHERE id = ?`).run(...values);
  return NextResponse.json({ success: true });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = await checkAuth();
  if (authError) return authError;
  const { id } = await params;
  const db = getDb();
  db.prepare('DELETE FROM testimonials WHERE id = ?').run(id);
  return NextResponse.json({ success: true });
}

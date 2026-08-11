import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

async function checkAuth() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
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

  const existing = db.prepare('SELECT id FROM specialists WHERE id = ?').get(id);
  if (!existing) {
    return NextResponse.json({ error: 'Specialist not found' }, { status: 404 });
  }

  const fields = [
    'name',
    'role',
    'department',
    'bio',
    'experience_years',
    'email',
    'phone',
    'linkedin',
    'avatar',
  ];
  const updates: string[] = [];
  const values: any[] = [];

  for (const f of fields) {
    if (body[f] !== undefined) {
      updates.push(`${f} = ?`);
      values.push(body[f] || null);
    }
  }
  if (body.expertise !== undefined) {
    updates.push('expertise = ?');
    values.push(body.expertise ? JSON.stringify(body.expertise) : null);
  }
  if (body.featured !== undefined) {
    updates.push('featured = ?');
    values.push(body.featured ? 1 : 0);
  }
  updates.push("updated_at = datetime('now')");
  values.push(id);

  db.prepare(`UPDATE specialists SET ${updates.join(', ')} WHERE id = ?`).run(...values);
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
  db.prepare('DELETE FROM specialists WHERE id = ?').run(id);
  return NextResponse.json({ success: true });
}

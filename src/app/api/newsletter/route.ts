import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, name } = body;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
    }
    const db = getDb();
    const existing = db.prepare('SELECT id FROM newsletter_subscribers WHERE email = ?').get(email);
    if (existing) {
      return NextResponse.json({ success: true, message: 'Already subscribed' });
    }
    db.prepare('INSERT INTO newsletter_subscribers (email, name) VALUES (?, ?)').run(
      email.toLowerCase().trim(),
      name || null
    );
    return NextResponse.json({ success: true, message: 'Subscribed successfully' });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 });
  }
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const db = getDb();
  const subs = db
    .prepare('SELECT * FROM newsletter_subscribers ORDER BY created_at DESC')
    .all();
  return NextResponse.json({ subscribers: subs });
}

export async function DELETE(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const url = new URL(req.url);
  const id = url.searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 });
  const db = getDb();
  db.prepare('DELETE FROM newsletter_subscribers WHERE id = ?').run(id);
  return NextResponse.json({ success: true });
}

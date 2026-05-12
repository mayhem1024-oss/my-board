import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await pool.query('SELECT * FROM posts WHERE id = $1', [id]);
  if (!result.rows[0]) return NextResponse.json({ error: '없는 글입니다.' }, { status: 404 });
  return NextResponse.json(result.rows[0]);
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { title, content, author } = await request.json();
  const result = await pool.query(
    'UPDATE posts SET title=$1, content=$2, author=$3, updated_at=NOW() WHERE id=$4 RETURNING *',
    [title, content, author, id]
  );
  return NextResponse.json(result.rows[0]);
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await pool.query('DELETE FROM posts WHERE id = $1', [id]);
  return NextResponse.json({ message: '삭제되었습니다.' });
}

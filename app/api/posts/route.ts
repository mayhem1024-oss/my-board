import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    const result = await pool.query(
      'SELECT * FROM posts ORDER BY created_at DESC'
    );
    return NextResponse.json(result.rows);
  } catch (error) {
    return NextResponse.json(
      { error: '데이터를 불러오지 못했습니다.' },
      { status: 500 }
    );
  }
}
export async function POST(request: Request) {
  try {
    const { title, content, author } = await request.json();
    const result = await pool.query(
      'INSERT INTO posts (title, content, author) VALUES ($1, $2, $3) RETURNING *',
      [title, content, author]
    );
    return NextResponse.json(result.rows[0], { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: '글 등록에 실패했습니다.' },
      { status: 500 }
    );
  }
}

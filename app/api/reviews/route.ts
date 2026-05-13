import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET() {
  try {
    const result = await pool.query(
      'SELECT * FROM reviews ORDER BY created_at DESC'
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
    const { restaurant_name, region, main_menu, price_range, total_score, comment, image_url } = await request.json();
    const result = await pool.query(
      `INSERT INTO reviews (restaurant_name, region, main_menu, price_range, total_score, comment, image_url)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [restaurant_name, region, main_menu, price_range, total_score, comment, image_url]
    );
    return NextResponse.json(result.rows[0], { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: '리뷰 등록 실패' },
      { status: 500 }
    );
  }
}
import Link from 'next/link';
import { notFound } from 'next/navigation';
import pool from '@/lib/db';

export default async function ReviewDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await pool.query('SELECT * FROM reviews WHERE id = $1', [id]);
  const review = result.rows[0];

  if (!review) notFound();

  return (
    <main className="max-w-2xl mx-auto p-8">
      {review.image_url && (
        <img
          src={review.image_url}
          alt={review.restaurant_name}
          className="w-full max-h-80 object-cover rounded-lg mb-6"
        />
      )}
      <div className="flex justify-between items-start mb-4">
        <h1 className="text-3xl font-bold">{review.restaurant_name}</h1>
        <span className="text-3xl font-bold text-yellow-500">{review.total_score}점</span>
      </div>
      <div className="space-y-2 text-gray-600 mb-6">
        <p>📍 {review.region}</p>
        <p>🍜 {review.main_menu}</p>
        <p>💰 {Number(review.price_range).toLocaleString()}원</p>
      </div>
      {review.comment && (
        <p className="text-gray-800 border-t pt-4">{review.comment}</p>
      )}
      <p className="text-sm text-gray-400 mt-4">
        {new Date(review.created_at).toLocaleDateString('ko-KR')}
      </p>
      <Link href="/reviews" className="mt-8 inline-block text-blue-500 hover:underline">
        ← 목록으로
      </Link>
    </main>
  );
}
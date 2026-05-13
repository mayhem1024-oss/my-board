import Link from 'next/link';
import pool from '@/lib/db';

export default async function ReviewList() {
  const result = await pool.query(
    'SELECT * FROM reviews ORDER BY created_at DESC'
  );
  const reviews = result.rows;

  return (
    <main className="max-w-3xl mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">🍽️ 식당 리뷰</h1>
        <Link
          href="/reviews/new"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          리뷰 작성
        </Link>
      </div>

      {reviews.length === 0 && (
        <p className="text-gray-500 text-center mt-20">아직 리뷰가 없어요. 첫 리뷰를 작성해보세요!</p>
      )}

      <ul className="space-y-4">
        {reviews.map((review) => (
          <li key={review.id} className="border rounded-lg p-4 hover:bg-gray-50">
            <Link href={`/reviews/${review.id}`}>
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-semibold">{review.restaurant_name}</h2>
                  <p className="text-sm text-gray-500 mt-1">
                    {review.region} · {review.main_menu} · {Number(review.price_range).toLocaleString()}원
                  </p>
                  <p className="text-gray-600 mt-2">{review.comment}</p>
                </div>
                <div className="text-2xl font-bold text-yellow-500 ml-4">
                  {review.total_score}점
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
import Link from 'next/link';
import pool from '@/lib/db';

export default async function Home() {
  const result = await pool.query(
    'SELECT * FROM posts ORDER BY created_at DESC'
  );
  const posts = result.rows;

  return (
    <main className="max-w-2xl mx-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">게시판</h1>
        <Link
          href="/posts/new"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          글 쓰기
        </Link>
      </div>

      <ul className="space-y-4">
        {posts.map((post) => (
          <li key={post.id} className="border rounded p-4 hover:bg-gray-50">
            <Link href={`/posts/${post.id}`}>
              <h2 className="text-xl font-semibold">{post.title}</h2>
              <p className="text-sm text-gray-500 mt-1">
                {post.author} · {new Date(post.created_at).toLocaleDateString('ko-KR')}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
import Link from 'next/link';
import { notFound } from 'next/navigation';
import pool from '@/lib/db';
import DeleteButton from './DeleteButton';

export default async function PostDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await pool.query('SELECT * FROM posts WHERE id = $1', [id]);
  const post = result.rows[0];

  if (!post) notFound();

  return (
    <main className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <p className="text-sm text-gray-500 mb-8">
        {post.author} · {new Date(post.created_at).toLocaleDateString('ko-KR')}
      </p>
      <p className="text-gray-800 whitespace-pre-wrap mb-8">{post.content}</p>
      <div className="flex gap-4">
        <Link href="/" className="text-blue-500 hover:underline">
          ← 목록으로
        </Link>
        <Link
          href={`/posts/${id}/edit`}
          className="bg-yellow-400 text-white px-4 py-1 rounded hover:bg-yellow-500"
        >
          수정
        </Link>
        <DeleteButton id={id} />
      </div>
    </main>
  );
}
'use client';

import { useRouter } from 'next/navigation';

export default function DeleteButton({ id }: { id: string }) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm('정말 삭제하시겠습니까?')) return;
    await fetch(`/api/posts/${id}`, { method: 'DELETE' });
    router.push('/');
  }

  return (
    <button
      onClick={handleDelete}
      className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
    >
      삭제
    </button>
  );
}


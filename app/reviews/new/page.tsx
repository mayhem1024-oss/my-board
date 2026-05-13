'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NewReview() {
  const router = useRouter();
  const [form, setForm] = useState({
    restaurant_name: '',
    region: '',
    main_menu: '',
    price_range: '',
    total_score: '',
    comment: '',
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setPreview(URL.createObjectURL(file));
    }
  }

  async function handleSubmit() {
    setUploading(true);
    let image_url = null;

    if (imageFile) {
      const formData = new FormData();
      formData.append('file', imageFile);
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      image_url = data.secure_url;
    }

    await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, image_url }),
    });

    router.push('/reviews');
  }

  return (
    <main className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">🍽️ 리뷰 작성</h1>
      <div className="space-y-4">
        <input
          className="w-full border rounded p-2"
          placeholder="식당명"
          value={form.restaurant_name}
          onChange={(e) => setForm({ ...form, restaurant_name: e.target.value })}
        />
        <input
          className="w-full border rounded p-2"
          placeholder="지역 (예: 서울 강남)"
          value={form.region}
          onChange={(e) => setForm({ ...form, region: e.target.value })}
        />
        <input
          className="w-full border rounded p-2"
          placeholder="주메뉴"
          value={form.main_menu}
          onChange={(e) => setForm({ ...form, main_menu: e.target.value })}
        />
        <input
          className="w-full border rounded p-2"
          placeholder="단가 (예: 15000)"
          type="number"
          value={form.price_range}
          onChange={(e) => setForm({ ...form, price_range: e.target.value })}
        />
        <div>
          <label className="block text-sm text-gray-600 mb-1">총점 (1~10)</label>
          <input
            className="w-full border rounded p-2"
            placeholder="총점"
            type="number"
            min="1"
            max="10"
            value={form.total_score}
            onChange={(e) => setForm({ ...form, total_score: e.target.value })}
          />
        </div>
        <textarea
          className="w-full border rounded p-2 h-32"
          placeholder="한줄평"
          value={form.comment}
          onChange={(e) => setForm({ ...form, comment: e.target.value })}
        />
        <div>
          <label className="block text-sm text-gray-600 mb-1">사진 업로드</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {preview && (
            <img src={preview} alt="미리보기" className="mt-2 rounded w-full max-h-60 object-cover" />
          )}
        </div>
        <button
          onClick={handleSubmit}
          disabled={uploading}
          className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
        >
          {uploading ? '등록 중...' : '등록'}
        </button>
      </div>
    </main>
  );
}
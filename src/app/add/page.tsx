'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/AuthProvider';

export default function AddListPage() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [wordCount, setWordCount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { user } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      setError('Vui lòng nhập tên list');
      return;
    }
    
    const count = parseInt(wordCount);
    if (!count || count <= 0) {
      setError('Vui lòng nhập số từ hợp lệ');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('/api/lists', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          description: description.trim() || null,
          wordCount: count,
        }),
        credentials: 'include'
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create list');
      }

      // Redirect to lists page after successful creation
      router.push('/lists');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return null; // AuthProvider sẽ redirect đến /auth
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent mb-2">
          ✨ Thêm list mới
        </h2>
        <p className="text-gray-600">
          Tạo một list từ vựng mới để bắt đầu học
        </p>
      </div>

      <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-pink-100 p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Tên list từ vựng *
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all text-pink-700 font-medium placeholder-pink-400"
              placeholder="Ví dụ: Unit 1 - Family"
              maxLength={100}
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Mô tả
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all resize-none text-pink-700 font-medium placeholder-pink-400"
              placeholder="Mô tả ngắn về nội dung list này..."
              rows={3}
              maxLength={200}
            />
            <p className="text-xs text-gray-500 mt-1">
              {description.length}/200 ký tự
            </p>
          </div>

          <div>
            <label htmlFor="wordCount" className="block text-sm font-medium text-gray-700 mb-2">
              Số lượng từ *
            </label>
            <input
              type="number"
              id="wordCount"
              value={wordCount}
              onChange={(e) => setWordCount(e.target.value)}
              className="w-full px-4 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all text-pink-700 font-medium placeholder-pink-400"
              placeholder="Ví dụ: 20"
              min="1"
              max="1000"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <div className="flex space-x-3 pt-2">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 px-4 py-3 border border-pink-200 text-gray-700 rounded-xl hover:bg-pink-50 transition-all"
              disabled={loading}
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 disabled:from-pink-300 disabled:to-rose-300 text-white px-4 py-3 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl"
            >
              {loading ? 'Đang tạo...' : '✨ Tạo list'}
            </button>
          </div>
        </form>
      </div>

      <div className="mt-8 p-6 bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl border border-pink-100">
        <h3 className="font-medium text-pink-900 mb-3 flex items-center">
          💡 Mẹo hay:
        </h3>
        <ul className="text-sm text-pink-800 space-y-2">
          <li className="flex items-start">
            <span className="text-pink-500 mr-2">•</span>
            Đặt tên list rõ ràng để dễ nhận biết
          </li>
          <li className="flex items-start">
            <span className="text-pink-500 mr-2">•</span>
            Nên chia nhỏ thành các list 15-25 từ
          </li>
          <li className="flex items-start">
            <span className="text-pink-500 mr-2">•</span>
            Thêm mô tả để ghi nhớ nội dung
          </li>
          <li className="flex items-start">
            <span className="text-pink-500 mr-2">•</span>
            List mới sẽ xuất hiện trong "Hôm nay"
          </li>
        </ul>
      </div>
    </div>
  );
}

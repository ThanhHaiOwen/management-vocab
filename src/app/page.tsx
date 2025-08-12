'use client';

import { useEffect, useState } from 'react';
import { VocabularyList } from '@/lib/localStorage';
import { useAuth } from '@/components/AuthProvider';
import ClientDate from '@/components/ClientDate';

export default function Home() {
  const [todayLists, setTodayLists] = useState<VocabularyList[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  useEffect(() => {
    fetchTodayLists();
  }, [user]); // Will run when user changes or component mounts

  const fetchTodayLists = async () => {
    console.log('🏠 fetchTodayLists called, user:', user);
    if (!user) {
      console.log('❌ No user, skipping fetch');
      return; // Don't fetch if no user
    }

    try {
      setLoading(true);
      console.log('📡 Fetching /api/lists/today...');
      const response = await fetch('/api/lists/today', {
        credentials: 'include'
      });
      if (!response.ok) {
        throw new Error('Failed to fetch today lists');
      }
      const data = await response.json();
      setTodayLists(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const markAsStudied = async (id: string) => {
    try {
      const response = await fetch(`/api/lists/${id}/study`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({}),
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to mark as studied');
      }

      // Refresh the list
      fetchTodayLists();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    }
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Chưa học';
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN');
  };

  if (!user) {
    return null; // AuthProvider sẽ redirect đến /auth
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-600">Lỗi: {error}</p>
        <button
          onClick={fetchTodayLists}
          className="mt-2 text-red-600 hover:text-red-800 underline"
        >
          Thử lại
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent mb-2">
          🌸 Hôm nay
        </h2>
        <ClientDate className="text-gray-600 bg-white/50 backdrop-blur-sm rounded-full px-4 py-2 inline-block" />
      </div>

      {todayLists.length === 0 ? (
        <div className="text-center py-12 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-pink-100">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-xl font-semibold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent mb-2">
            Tuyệt vời!
          </h3>
          <p className="text-gray-600">
            Bạn không có list nào cần học hôm nay.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          <h3 className="text-xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent text-center">
            💖 Cần học hôm nay ({todayLists.length} list)
          </h3>

          {todayLists.map((list) => (
            <div
              key={list.id}
              className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-pink-100 p-6 hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900 text-lg mb-2">
                    {list.name}
                  </h4>
                  {list.description && (
                    <p className="text-sm text-gray-600 mb-2 italic">
                      "{list.description}"
                    </p>
                  )}
                  <p className="text-sm text-gray-600">
                    📝 {list.word_count} từ • 🎯 Đã học {list.study_count} lần
                  </p>
                </div>
                <button
                  onClick={() => markAsStudied(list.id)}
                  className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl"
                >
                  ✨ Đã học
                </button>
              </div>

              <div className="flex justify-between text-sm text-gray-500 bg-pink-50 rounded-lg p-3">
                <span>💕 Học gần nhất: {formatDate(list.last_studied_date)}</span>
                <span>🌸 Ôn tiếp theo: {formatDate(list.next_review_date)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

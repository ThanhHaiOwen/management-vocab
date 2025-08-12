'use client';

import { useEffect, useState } from 'react';
import { VocabularyList } from '@/lib/localStorage';
import { useAuth } from '@/components/AuthProvider';
import EditListModal from '@/components/EditListModal';
import Link from 'next/link';

export default function ListsPage() {
  const [lists, setLists] = useState<VocabularyList[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingDate, setEditingDate] = useState<string | null>(null);
  const [newDate, setNewDate] = useState('');
  const [editingList, setEditingList] = useState<VocabularyList | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const { user } = useAuth();

  // Fetch lists when user is available or when component mounts
  useEffect(() => {
    fetchLists();
  }, [user]); // Will run when user changes or component mounts

  const fetchLists = async () => {
    if (!user) return; // Don't fetch if no user

    try {
      setLoading(true);
      const response = await fetch('/api/lists', {
        credentials: 'include'
      });
      if (!response.ok) {
        throw new Error('Failed to fetch lists');
      }
      const data = await response.json();
      console.log('📚 Fetched lists:', data); // Debug log
      setLists(data);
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

      fetchLists();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    }
  };

  const updateStudiedDate = async (id: string, date: string) => {
    try {
      const response = await fetch(`/api/lists/${id}/update-date`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ studiedDate: date }),
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to update date');
      }

      setEditingDate(null);
      setNewDate('');
      fetchLists();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    }
  };

  const handleEditList = (list: VocabularyList) => {
    setEditingList(list);
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = (updatedList: VocabularyList) => {
    setLists(lists.map(list => list.id === updatedList.id ? updatedList : list));
  };

  const deleteList = async (id: string, name: string) => {
    if (!confirm(`Bạn có chắc muốn xóa list "${name}"?`)) {
      return;
    }

    try {
      const response = await fetch(`/api/lists/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to delete list');
      }

      fetchLists();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    }
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Chưa học';
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN');
  };

  const getDateInputValue = (dateString: string | null) => {
    if (!dateString) return new Date().toISOString().split('T')[0];
    return dateString;
  };

  const isOverdue = (nextReviewDate: string | null) => {
    if (!nextReviewDate) return false;
    const today = new Date().toISOString().split('T')[0];
    return nextReviewDate <= today;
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
          onClick={fetchLists}
          className="mt-2 text-red-600 hover:text-red-800 underline"
        >
          Thử lại
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
            📚 Tất cả list
          </h2>
          <p className="text-gray-600 mt-1">
            Quản lý {lists.length} list từ vựng của bạn
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={fetchLists}
            className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white px-4 py-3 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl"
          >
            🔄 Refresh
          </button>
          <Link
            href="/add"
            className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl"
          >
            ✨ Thêm list
          </Link>
        </div>
      </div>

      {lists.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Chưa có list nào
          </h3>
          <p className="text-gray-600 mb-4">
            Hãy tạo list từ vựng đầu tiên của bạn
          </p>
          <Link
            href="/add"
            className="inline-block bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl"
          >
            ✨ Tạo list đầu tiên
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {lists.map((list) => (
            <div
              key={list.id}
              className={`bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-pink-100 p-6 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] ${
                isOverdue(list.next_review_date) ? 'border-l-4 border-l-orange-400 bg-orange-50/50' : ''
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-bold text-gray-900 text-lg">
                      {list.name}
                    </h4>
                    {isOverdue(list.next_review_date) && (
                      <span className="bg-gradient-to-r from-orange-400 to-red-400 text-white text-xs px-3 py-1 rounded-full font-medium">
                        🔥 Cần ôn
                      </span>
                    )}
                  </div>
                  {list.description && (
                    <p className="text-sm text-gray-600 mb-2 italic">
                      "{list.description}"
                    </p>
                  )}
                  <p className="text-sm text-gray-600">
                    📝 {list.word_count} từ • 🎯 Đã học {list.study_count} lần
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => markAsStudied(list.id)}
                    className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-md hover:shadow-lg"
                  >
                    ✓ Đã học
                  </button>
                  <button
                    onClick={() => handleEditList(list)}
                    className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-md hover:shadow-lg"
                  >
                    ✏️ Sửa
                  </button>
                  <button
                    onClick={() => deleteList(list.id, list.name)}
                    className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-md hover:shadow-lg"
                  >
                    🗑️ Xóa
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Học gần nhất: </span>
                  {editingDate === list.id ? (
                    <div className="inline-flex items-center space-x-2">
                      <input
                        type="date"
                        value={newDate}
                        onChange={(e) => setNewDate(e.target.value)}
                        className="border rounded px-2 py-1 text-xs"
                      />
                      <button
                        onClick={() => updateStudiedDate(list.id, newDate)}
                        className="text-green-600 hover:text-green-800"
                      >
                        ✓
                      </button>
                      <button
                        onClick={() => {
                          setEditingDate(null);
                          setNewDate('');
                        }}
                        className="text-red-600 hover:text-red-800"
                      >
                        ✕
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setEditingDate(list.id);
                        setNewDate(getDateInputValue(list.last_studied_date));
                      }}
                      className="text-blue-600 hover:text-blue-800 underline"
                    >
                      {formatDate(list.last_studied_date)}
                    </button>
                  )}
                </div>
                <div>
                  <span className="text-gray-500">Ôn tiếp theo: </span>
                  <span className={isOverdue(list.next_review_date) ? 'text-orange-600 font-medium' : ''}>
                    {formatDate(list.next_review_date)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {editingList && (
        <EditListModal
          list={editingList}
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setEditingList(null);
          }}
          onSave={handleSaveEdit}
        />
      )}
    </div>
  );
}

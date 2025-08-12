'use client';

import { useState, useEffect } from 'react';
import { VocabularyList } from '@/lib/localStorage';

interface EditListModalProps {
  list: VocabularyList;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedList: VocabularyList) => void;
}

export default function EditListModal({ list, isOpen, onClose, onSave }: EditListModalProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [wordCount, setWordCount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && list) {
      setName(list.name);
      setDescription(list.description || '');
      setWordCount(list.word_count.toString());
      setError(null);
    }
  }, [isOpen, list]);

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
      
      const response = await fetch(`/api/lists/${list.id}`, {
        method: 'PUT',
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
        throw new Error(errorData.error || 'Failed to update list');
      }

      const updatedList = await response.json();
      onSave(updatedList);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              ✏️ Chỉnh sửa list
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl"
              disabled={loading}
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="edit-name" className="block text-sm font-medium text-gray-700 mb-2">
                Tên list từ vựng *
              </label>
              <input
                type="text"
                id="edit-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none text-pink-700 font-medium placeholder-pink-400"
                placeholder="Ví dụ: Unit 1 - Family"
                maxLength={100}
                disabled={loading}
              />
            </div>

            <div>
              <label htmlFor="edit-description" className="block text-sm font-medium text-gray-700 mb-2">
                Mô tả
              </label>
              <textarea
                id="edit-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none resize-none text-pink-700 font-medium placeholder-pink-400"
                placeholder="Mô tả ngắn về nội dung list này..."
                rows={3}
                maxLength={200}
                disabled={loading}
              />
              <p className="text-xs text-gray-500 mt-1">
                {description.length}/200 ký tự
              </p>
            </div>

            <div>
              <label htmlFor="edit-wordCount" className="block text-sm font-medium text-gray-700 mb-2">
                Số lượng từ *
              </label>
              <input
                type="number"
                id="edit-wordCount"
                value={wordCount}
                onChange={(e) => setWordCount(e.target.value)}
                className="w-full px-3 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none text-pink-700 font-medium placeholder-pink-400"
                placeholder="Ví dụ: 20"
                min="1"
                max="1000"
                disabled={loading}
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                disabled={loading}
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-pink-600 hover:bg-pink-700 disabled:bg-pink-400 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                {loading ? 'Đang lưu...' : 'Lưu thay đổi'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

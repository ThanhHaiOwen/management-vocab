'use client';

import { useState } from 'react';
import { useAuth } from '@/components/AuthProvider';

export default function AdminPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const { user } = useAuth();

  const resetUserData = async () => {
    if (!confirm('Bạn có chắc muốn xóa TẤT CẢ lists của mình?')) return;
    
    try {
      setLoading(true);
      setMessage('');
      
      const response = await fetch('/api/reset', {
        method: 'DELETE',
        credentials: 'include'
      });
      
      if (!response.ok) {
        throw new Error('Failed to reset user data');
      }
      
      const data = await response.json();
      setMessage(`✅ Đã xóa ${data.removedLists} lists của bạn`);
      
      // Refresh page after 2 seconds
      setTimeout(() => {
        window.location.href = '/';
      }, 2000);
    } catch (error) {
      setMessage(`❌ Lỗi: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  const resetAllData = async () => {
    if (!confirm('⚠️ NGUY HIỂM: Xóa TẤT CẢ data của TẤT CẢ users?')) return;
    if (!confirm('Bạn có THỰC SỰ chắc chắn? Không thể hoàn tác!')) return;

    try {
      setLoading(true);
      setMessage('');

      const response = await fetch('/api/reset', {
        method: 'POST',
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to reset all data');
      }

      setMessage('✅ Đã xóa TẤT CẢ database');

      // Refresh page after 2 seconds
      setTimeout(() => {
        window.location.href = '/';
      }, 2000);
    } catch (error) {
      setMessage(`❌ Lỗi: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  const createSampleData = async () => {
    try {
      setLoading(true);
      setMessage('');

      const response = await fetch('/api/sample-data', {
        method: 'POST',
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Failed to create sample data');
      }

      const data = await response.json();
      setMessage(`✅ Đã tạo ${data.created} sample lists`);
    } catch (error) {
      setMessage(`❌ Lỗi: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return null; // AuthProvider sẽ redirect đến /auth
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent mb-4">
          🛠️ Admin Panel
        </h1>
        <p className="text-gray-600">
          Công cụ quản lý và reset data cho testing
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-800">🗑️ Reset Data</h2>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h3 className="font-semibold text-yellow-800 mb-2">⚠️ Lưu ý:</h3>
            <ul className="text-yellow-700 text-sm space-y-1">
              <li>• Reset User Data: Chỉ xóa lists của bạn</li>
              <li>• Reset All Data: Xóa TẤT CẢ data của TẤT CẢ users</li>
              <li>• Không thể hoàn tác sau khi xóa</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={resetUserData}
              disabled={loading}
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 disabled:from-gray-400 disabled:to-gray-500 text-white px-6 py-4 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl disabled:cursor-not-allowed"
            >
              {loading ? '⏳ Đang xóa...' : '🗑️ Reset User Data'}
            </button>

            <button
              onClick={resetAllData}
              disabled={loading}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 disabled:from-gray-400 disabled:to-gray-500 text-white px-6 py-4 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl disabled:cursor-not-allowed"
            >
              {loading ? '⏳ Đang xóa...' : '💥 Reset ALL Data'}
            </button>

            <button
              onClick={createSampleData}
              disabled={loading}
              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 disabled:from-gray-400 disabled:to-gray-500 text-white px-6 py-4 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl disabled:cursor-not-allowed"
            >
              {loading ? '⏳ Đang tạo...' : '✨ Create Sample Data'}
            </button>
          </div>

          {message && (
            <div className={`p-4 rounded-lg ${
              message.includes('✅') 
                ? 'bg-green-50 border border-green-200 text-green-700'
                : 'bg-red-50 border border-red-200 text-red-700'
            }`}>
              {message}
            </div>
          )}
        </div>

        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">📊 Current User</h3>
          <div className="bg-gray-50 rounded-lg p-4">
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>ID:</strong> {user.id}</p>
          </div>
        </div>

        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">🔧 Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <a
              href="/"
              className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white px-4 py-3 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl text-center"
            >
              🏠 Home
            </a>
            <a
              href="/lists"
              className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-4 py-3 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl text-center"
            >
              📚 Lists
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

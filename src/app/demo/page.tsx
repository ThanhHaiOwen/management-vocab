'use client';

import { useState } from 'react';
import DemoAuthProvider, { useDemoAuth } from '@/components/DemoAuthProvider';
import DemoAuthForm from '@/components/DemoAuthForm';
import Layout from '@/components/Layout';

function DemoAuthPage() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const { user } = useDemoAuth();

  if (user) {
    return <DemoApp />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <DemoAuthForm 
          mode={mode} 
          onModeChange={setMode}
        />
      </div>
    </div>
  );
}

function DemoApp() {
  const { user, signOut } = useDemoAuth();
  const [currentPage, setCurrentPage] = useState<'today' | 'lists' | 'add' | 'stats'>('today');

  // Demo data
  const demoLists = [
    {
      id: '1',
      name: 'Unit 1 - Family',
      description: 'Từ vựng về gia đình và người thân',
      word_count: 25,
      study_count: 3,
      last_studied_date: '2024-01-15',
      next_review_date: '2024-01-22'
    },
    {
      id: '2', 
      name: 'Unit 2 - Food',
      description: 'Các loại thức ăn và đồ uống',
      word_count: 30,
      study_count: 1,
      last_studied_date: '2024-01-14',
      next_review_date: '2024-01-15'
    },
    {
      id: '3',
      name: 'Business English',
      description: 'Thuật ngữ kinh doanh cơ bản',
      word_count: 40,
      study_count: 0,
      last_studied_date: null,
      next_review_date: null
    }
  ];

  const todayLists = demoLists.filter(list => 
    !list.next_review_date || list.next_review_date <= '2024-01-15'
  );

  const renderPage = () => {
    switch (currentPage) {
      case 'today':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent mb-2">
                🌸 Hôm nay
              </h2>
              <p className="text-gray-600 bg-white/50 backdrop-blur-sm rounded-full px-4 py-2 inline-block">
                Thứ Hai, 15 tháng 1, 2024
              </p>
            </div>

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
                      onClick={() => alert('Demo: Đã đánh dấu học!')}
                      className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl"
                    >
                      ✨ Đã học
                    </button>
                  </div>
                  
                  <div className="flex justify-between text-sm text-gray-500 bg-pink-50 rounded-lg p-3">
                    <span>💕 Học gần nhất: {list.last_studied_date ? new Date(list.last_studied_date).toLocaleDateString('vi-VN') : 'Chưa học'}</span>
                    <span>🌸 Ôn tiếp theo: {list.next_review_date ? new Date(list.next_review_date).toLocaleDateString('vi-VN') : 'Chưa có'}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'lists':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                  📚 Tất cả list
                </h2>
                <p className="text-gray-600 mt-1">
                  Quản lý {demoLists.length} list từ vựng của bạn
                </p>
              </div>
              <button
                onClick={() => setCurrentPage('add')}
                className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl"
              >
                ✨ Thêm list
              </button>
            </div>

            <div className="space-y-4">
              {demoLists.map((list) => (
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
                    <div className="flex space-x-2">
                      <button
                        onClick={() => alert('Demo: Đã đánh dấu học!')}
                        className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-md hover:shadow-lg"
                      >
                        ✓ Đã học
                      </button>
                      <button
                        onClick={() => alert('Demo: Mở modal sửa!')}
                        className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-md hover:shadow-lg"
                      >
                        ✏️ Sửa
                      </button>
                      <button
                        onClick={() => alert('Demo: Xác nhận xóa!')}
                        className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-md hover:shadow-lg"
                      >
                        🗑️ Xóa
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'add':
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
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Demo: List đã được tạo!'); }}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tên list từ vựng *
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all text-pink-700 font-medium placeholder-pink-400"
                    placeholder="Ví dụ: Unit 1 - Family"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mô tả
                  </label>
                  <textarea
                    className="w-full px-4 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all resize-none text-pink-700 font-medium placeholder-pink-400"
                    placeholder="Mô tả ngắn về nội dung list này..."
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Số lượng từ *
                  </label>
                  <input
                    type="number"
                    className="w-full px-4 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all text-pink-700 font-medium placeholder-pink-400"
                    placeholder="Ví dụ: 20"
                  />
                </div>

                <div className="flex space-x-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setCurrentPage('lists')}
                    className="flex-1 px-4 py-3 border border-pink-200 text-gray-700 rounded-xl hover:bg-pink-50 transition-all"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-4 py-3 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl"
                  >
                    ✨ Tạo list
                  </button>
                </div>
              </form>
            </div>
          </div>
        );

      case 'stats':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent mb-2">
                📊 Thống kê học tập
              </h2>
              <p className="text-gray-600">
                Theo dõi tiến độ và thành tích học từ vựng của bạn
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-gradient-to-br from-pink-500 to-rose-500 text-white rounded-xl p-4 shadow-lg">
                <div className="text-2xl font-bold">3</div>
                <div className="text-sm opacity-90">Tổng list</div>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-xl p-4 shadow-lg">
                <div className="text-2xl font-bold">95</div>
                <div className="text-sm opacity-90">Tổng từ</div>
              </div>
              <div className="bg-gradient-to-br from-rose-500 to-orange-500 text-white rounded-xl p-4 shadow-lg">
                <div className="text-2xl font-bold">4</div>
                <div className="text-sm opacity-90">Lần học</div>
              </div>
              <div className="bg-gradient-to-br from-pink-400 to-rose-400 text-white rounded-xl p-4 shadow-lg">
                <div className="text-2xl font-bold">2</div>
                <div className="text-sm opacity-90">Đã học</div>
              </div>
              <div className="bg-gradient-to-br from-rose-400 to-pink-400 text-white rounded-xl p-4 shadow-lg">
                <div className="text-2xl font-bold">67%</div>
                <div className="text-sm opacity-90">Tiến độ</div>
              </div>
              <div className="bg-gradient-to-br from-orange-400 to-rose-400 text-white rounded-xl p-4 shadow-lg">
                <div className="text-2xl font-bold">2</div>
                <div className="text-sm opacity-90">Hôm nay</div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-pink-100 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                📊 Demo Heatmap
              </h3>
              <div className="text-center py-8">
                <div className="text-4xl mb-4">🌸</div>
                <p className="text-gray-600">
                  Heatmap sẽ hiển thị khi có dữ liệu thật từ Supabase
                </p>
                <p className="text-sm text-pink-600 mt-2">
                  Xem file SETUP.md để cấu hình database
                </p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-pink-100">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
              🌸 Demo - Quản lý từ vựng
            </h1>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600 bg-pink-50 px-3 py-1 rounded-full">
                💕 {user?.email}
              </div>
              <button
                onClick={signOut}
                className="text-sm text-pink-600 hover:text-pink-800 underline transition-colors"
              >
                Đăng xuất
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-pink-100">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex space-x-8">
            {[
              { key: 'today', label: '🌸 Hôm nay', icon: '📅' },
              { key: 'lists', label: '📚 Tất cả list', icon: '📚' },
              { key: 'add', label: '✨ Thêm list', icon: '➕' },
              { key: 'stats', label: '📊 Thống kê', icon: '📊' },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setCurrentPage(item.key as any)}
                className={`py-4 px-2 border-b-2 transition-colors ${
                  currentPage === item.key
                    ? 'border-pink-500 text-pink-600'
                    : 'border-transparent text-gray-600 hover:text-pink-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {renderPage()}
      </main>
    </div>
  );
}

export default function DemoPage() {
  return (
    <DemoAuthProvider>
      <DemoAuthPage />
    </DemoAuthProvider>
  );
}

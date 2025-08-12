'use client';

import { useEffect, useState } from 'react';
import { VocabularyList } from '@/lib/localStorage';
import { useAuth } from '@/components/AuthProvider';
import StudyHeatmap from '@/components/StudyHeatmap';

export default function StatsPage() {
  const [lists, setLists] = useState<VocabularyList[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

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
      setLists(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = () => {
    const totalLists = lists.length;
    const totalWords = lists.reduce((sum, list) => sum + list.word_count, 0);
    const totalStudySessions = lists.reduce((sum, list) => sum + list.study_count, 0);
    const studiedLists = lists.filter(list => list.study_count > 0).length;
    const averageProgress = totalLists > 0 ? Math.round((studiedLists / totalLists) * 100) : 0;
    
    // Tính streak hiện tại
    const today = new Date().toISOString().split('T')[0];
    const recentLists = lists.filter(list => list.last_studied_date === today);
    const todayStudySessions = recentLists.reduce((sum, list) => sum + list.study_count, 0);

    return {
      totalLists,
      totalWords,
      totalStudySessions,
      studiedLists,
      averageProgress,
      todayStudySessions
    };
  };

  const stats = calculateStats();

  if (!user) {
    return null;
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-4">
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
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent mb-2">
          📊 Thống kê học tập
        </h2>
        <p className="text-gray-600">
          Theo dõi tiến độ và thành tích học từ vựng của bạn
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-gradient-to-br from-pink-500 to-rose-500 text-white rounded-xl p-4 shadow-lg">
          <div className="text-2xl font-bold">{stats.totalLists}</div>
          <div className="text-sm opacity-90">Tổng list</div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-xl p-4 shadow-lg">
          <div className="text-2xl font-bold">{stats.totalWords}</div>
          <div className="text-sm opacity-90">Tổng từ</div>
        </div>
        
        <div className="bg-gradient-to-br from-rose-500 to-orange-500 text-white rounded-xl p-4 shadow-lg">
          <div className="text-2xl font-bold">{stats.totalStudySessions}</div>
          <div className="text-sm opacity-90">Lần học</div>
        </div>
        
        <div className="bg-gradient-to-br from-pink-400 to-rose-400 text-white rounded-xl p-4 shadow-lg">
          <div className="text-2xl font-bold">{stats.studiedLists}</div>
          <div className="text-sm opacity-90">Đã học</div>
        </div>
        
        <div className="bg-gradient-to-br from-rose-400 to-pink-400 text-white rounded-xl p-4 shadow-lg">
          <div className="text-2xl font-bold">{stats.averageProgress}%</div>
          <div className="text-sm opacity-90">Tiến độ</div>
        </div>
        
        <div className="bg-gradient-to-br from-orange-400 to-rose-400 text-white rounded-xl p-4 shadow-lg">
          <div className="text-2xl font-bold">{stats.todayStudySessions}</div>
          <div className="text-sm opacity-90">Hôm nay</div>
        </div>
      </div>

      {/* Progress Overview */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-pink-100 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          🎯 Tổng quan tiến độ
        </h3>
        
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Tiến độ học tập</span>
              <span>{stats.averageProgress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-pink-500 to-rose-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${stats.averageProgress}%` }}
              ></div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
            <div className="text-center">
              <div className="text-lg font-semibold text-pink-600">
                {Math.round((stats.studiedLists / Math.max(stats.totalLists, 1)) * 100)}%
              </div>
              <div className="text-xs text-gray-500">List đã học</div>
            </div>
            
            <div className="text-center">
              <div className="text-lg font-semibold text-pink-600">
                {stats.totalStudySessions > 0 ? Math.round(stats.totalStudySessions / stats.studiedLists) : 0}
              </div>
              <div className="text-xs text-gray-500">Lần học/list</div>
            </div>
            
            <div className="text-center">
              <div className="text-lg font-semibold text-pink-600">
                {stats.totalLists > 0 ? Math.round(stats.totalWords / stats.totalLists) : 0}
              </div>
              <div className="text-xs text-gray-500">Từ/list</div>
            </div>
            
            <div className="text-center">
              <div className="text-lg font-semibold text-pink-600">
                {lists.filter(list => list.next_review_date && list.next_review_date <= new Date().toISOString().split('T')[0]).length}
              </div>
              <div className="text-xs text-gray-500">Cần ôn</div>
            </div>
          </div>
        </div>
      </div>

      {/* Heatmap */}
      <StudyHeatmap lists={lists} />

      {/* Recent Activity */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-pink-100 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          🕒 Hoạt động gần đây
        </h3>
        
        {lists.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-2">📚</div>
            <p className="text-gray-500">Chưa có hoạt động nào</p>
          </div>
        ) : (
          <div className="space-y-3">
            {lists
              .filter(list => list.last_studied_date)
              .sort((a, b) => new Date(b.last_studied_date!).getTime() - new Date(a.last_studied_date!).getTime())
              .slice(0, 5)
              .map((list) => (
                <div key={list.id} className="flex items-center justify-between p-3 bg-pink-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{list.name}</div>
                    <div className="text-sm text-gray-500">
                      Học lần {list.study_count} • {new Date(list.last_studied_date!).toLocaleDateString('vi-VN')}
                    </div>
                  </div>
                  <div className="text-pink-600 font-semibold">
                    +{list.study_count}
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

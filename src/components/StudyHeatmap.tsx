'use client';

import { useState, useEffect } from 'react';
import { VocabularyList } from '@/lib/localStorage';

interface StudyHeatmapProps {
  lists: VocabularyList[];
}

interface DayData {
  date: string;
  count: number;
  level: number; // 0-4 for different intensity levels
}

export default function StudyHeatmap({ lists }: StudyHeatmapProps) {
  const [heatmapData, setHeatmapData] = useState<DayData[]>([]);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  useEffect(() => {
    generateHeatmapData();
  }, [lists]);

  const generateHeatmapData = () => {
    console.log('🔥 Generating heatmap data for', lists.length, 'lists');

    // Use current date
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time to avoid timezone issues
    const oneYearAgo = new Date(today);
    oneYearAgo.setFullYear(today.getFullYear() - 1);

    // Tạo map để đếm số lần học theo ngày
    const studyCountByDate: { [key: string]: number } = {};

    // Đếm số lần học từ last_studied_date của các lists
    lists.forEach(list => {
      if (list.last_studied_date) {
        const date = list.last_studied_date.split('T')[0]; // Get only date part (YYYY-MM-DD)
        studyCountByDate[date] = (studyCountByDate[date] || 0) + 1; // Count each list as 1 study session
        console.log('📅 Found study date:', date, 'for list:', list.name);
      }
    });

    console.log('📊 Study count by date:', studyCountByDate);

    // Tạo dữ liệu cho 365 ngày gần nhất
    const data: DayData[] = [];
    const currentDate = new Date(oneYearAgo);

    while (currentDate <= today) {
      const dateString = currentDate.toISOString().split('T')[0];
      const count = studyCountByDate[dateString] || 0;
      
      // Tính level dựa trên số lần học (0-4)
      let level = 0;
      if (count > 0) level = 1;
      if (count >= 3) level = 2;
      if (count >= 6) level = 3;
      if (count >= 10) level = 4;

      data.push({
        date: dateString,
        count,
        level
      });

      currentDate.setDate(currentDate.getDate() + 1);
    }

    setHeatmapData(data);
  };

  const getColorClass = (level: number) => {
    switch (level) {
      case 0: return 'bg-gray-100';
      case 1: return 'bg-pink-200';
      case 2: return 'bg-pink-300';
      case 3: return 'bg-pink-400';
      case 4: return 'bg-pink-500';
      default: return 'bg-gray-100';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getMonthLabels = () => {
    const months = [];
    const today = new Date();
    for (let i = 11; i >= 0; i--) {
      const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
      months.push(date.toLocaleDateString('vi-VN', { month: 'short' }));
    }
    return months;
  };

  const getWeekData = (startIndex: number) => {
    return heatmapData.slice(startIndex, startIndex + 7);
  };

  const totalStudyDays = heatmapData.filter(day => day.count > 0).length;
  const totalStudySessions = heatmapData.reduce((sum, day) => sum + day.count, 0);
  const currentStreak = getCurrentStreak();
  const longestStreak = getLongestStreak();

  function getCurrentStreak(): number {
    let streak = 0;
    for (let i = heatmapData.length - 1; i >= 0; i--) {
      if (heatmapData[i].count > 0) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  }

  function getLongestStreak(): number {
    let maxStreak = 0;
    let currentStreak = 0;
    
    heatmapData.forEach(day => {
      if (day.count > 0) {
        currentStreak++;
        maxStreak = Math.max(maxStreak, currentStreak);
      } else {
        currentStreak = 0;
      }
    });
    
    return maxStreak;
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          📊 Lịch sử học tập
        </h3>
        <p className="text-gray-600">
          Theo dõi tiến độ học tập của bạn trong 12 tháng qua
        </p>
        <div className="text-xs text-gray-500 mt-2">
          Debug: {lists.length} lists, {heatmapData.length} days, {heatmapData.filter(d => d.count > 0).length} active days
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center">
          <div className="text-2xl font-bold text-pink-600">{totalStudyDays}</div>
          <div className="text-sm text-gray-600">Ngày đã học</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-pink-600">{totalStudySessions}</div>
          <div className="text-sm text-gray-600">Lần học</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-pink-600">{currentStreak}</div>
          <div className="text-sm text-gray-600">Streak hiện tại</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-pink-600">{longestStreak}</div>
          <div className="text-sm text-gray-600">Streak dài nhất</div>
        </div>
      </div>

      {/* Heatmap */}
      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          {/* Month labels */}
          <div className="flex mb-2">
            {getMonthLabels().map((month, index) => (
              <div key={index} className="flex-1 text-xs text-gray-500 text-center">
                {month}
              </div>
            ))}
          </div>

          {/* Weekday labels and heatmap grid */}
          <div className="flex">
            {/* Weekday labels */}
            <div className="flex flex-col mr-2">
              {['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].map((day, index) => (
                <div key={index} className="h-3 w-6 text-xs text-gray-500 flex items-center">
                  {index % 2 === 1 ? day : ''}
                </div>
              ))}
            </div>

            {/* Heatmap grid */}
            <div className="flex">
              {Array.from({ length: Math.ceil(heatmapData.length / 7) }, (_, weekIndex) => (
                <div key={weekIndex} className="flex flex-col mr-1">
                  {getWeekData(weekIndex * 7).map((day, dayIndex) => (
                    <div
                      key={day.date}
                      className={`h-3 w-3 mb-1 rounded-sm cursor-pointer transition-all hover:ring-2 hover:ring-pink-300 ${getColorClass(day.level)}`}
                      title={`${formatDate(day.date)}: ${day.count} lần học`}
                      onClick={() => setSelectedDate(selectedDate === day.date ? null : day.date)}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-between mt-4">
            <div className="text-xs text-gray-500">
              Ít hơn
            </div>
            <div className="flex items-center space-x-1">
              {[0, 1, 2, 3, 4].map(level => (
                <div
                  key={level}
                  className={`h-3 w-3 rounded-sm ${getColorClass(level)}`}
                />
              ))}
            </div>
            <div className="text-xs text-gray-500">
              Nhiều hơn
            </div>
          </div>
        </div>
      </div>

      {/* Selected date info */}
      {selectedDate && (
        <div className="mt-4 p-3 bg-pink-50 rounded-lg">
          <div className="text-sm">
            <strong>{formatDate(selectedDate)}</strong>
            <br />
            {heatmapData.find(d => d.date === selectedDate)?.count || 0} lần học trong ngày này
          </div>
        </div>
      )}
    </div>
  );
}

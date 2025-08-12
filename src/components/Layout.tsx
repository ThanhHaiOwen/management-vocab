'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';
import { useAuth } from './AuthProvider';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const pathname = usePathname();
  const { user, signOut, loading } = useAuth();
  
  const navItems = [
    { href: '/', label: 'Hôm nay', icon: '📅' },
    { href: '/lists', label: 'Tất cả list', icon: '📚' },
    { href: '/add', label: 'Thêm list', icon: '➕' },
    { href: '/stats', label: 'Thống kê', icon: '📊' },
  ];

  const handleSignOut = async () => {
    if (confirm('Bạn có chắc muốn đăng xuất?')) {
      await signOut();
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b border-pink-100">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
              🌸 Quản lý từ vựng
            </h1>

            {user && (
              <div className="flex items-center space-x-4">
                <div className="text-sm text-gray-600 bg-pink-50 px-3 py-1 rounded-full">
                  💕 {user.email}
                </div>
                <button
                  onClick={handleSignOut}
                  className="text-sm text-pink-600 hover:text-pink-800 underline transition-colors"
                >
                  Đăng xuất
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-6 md:ml-72">
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          children
        )}
      </main>
      
      {/* Bottom Navigation - Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-t border-pink-100 shadow-lg md:hidden">
        <div className="flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 flex flex-col items-center py-3 px-2 text-sm transition-all ${
                pathname === item.href
                  ? 'text-pink-600 bg-pink-50 scale-105'
                  : 'text-gray-600 hover:text-pink-600 hover:bg-pink-25'
              }`}
            >
              <span className="text-xl mb-1">{item.icon}</span>
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>
      
      {/* Desktop Navigation */}
      <nav className="hidden md:block fixed top-20 left-4 w-64 z-10">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-pink-100 p-4">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    pathname === item.href
                      ? 'bg-gradient-to-r from-pink-100 to-rose-100 text-pink-700 shadow-sm scale-105'
                      : 'text-gray-700 hover:bg-pink-50 hover:text-pink-600 hover:scale-102'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      
      {/* Add padding bottom for mobile navigation */}
      <div className="h-20 md:hidden"></div>
    </div>
  );
}

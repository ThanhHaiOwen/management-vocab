'use client';

import { useState } from 'react';
import { useDemoAuth } from './DemoAuthProvider';

interface DemoAuthFormProps {
  mode: 'signin' | 'signup';
  onModeChange: (mode: 'signin' | 'signup') => void;
}

export default function DemoAuthForm({ mode, onModeChange }: DemoAuthFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { signIn, signUp, loading } = useDemoAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setError('Vui lòng nhập email');
      return;
    }

    if (!password.trim()) {
      setError('Vui lòng nhập mật khẩu');
      return;
    }

    if (password.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự');
      return;
    }

    if (mode === 'signup' && password !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp');
      return;
    }

    try {
      setError(null);
      if (mode === 'signup') {
        await signUp(email.trim(), password);
      } else {
        await signIn(email.trim(), password);
      }
    } catch (err) {
      setError('Demo mode - Đăng nhập thành công!');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white/90 backdrop-blur-sm rounded-xl shadow-xl border border-pink-100 p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
          {mode === 'signin' ? '🌸 Demo Đăng nhập' : '✨ Demo Đăng ký'}
        </h2>
        <p className="text-gray-600 mt-3">
          {mode === 'signin' 
            ? 'Nhập bất kỳ email/password nào để demo'
            : 'Tạo tài khoản demo để xem giao diện'
          }
        </p>
        <div className="mt-2 p-2 bg-yellow-50 rounded-lg">
          <p className="text-xs text-yellow-700">
            🚧 Chế độ demo - Dữ liệu sẽ không được lưu
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all text-pink-700 font-medium placeholder-pink-400"
            placeholder="demo@example.com"
            disabled={loading}
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
            Mật khẩu
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all text-pink-700 font-medium placeholder-pink-400"
            placeholder="123456"
            disabled={loading}
          />
        </div>

        {mode === 'signup' && (
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
              Xác nhận mật khẩu
            </label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all text-pink-700 font-medium placeholder-pink-400"
              placeholder="123456"
              disabled={loading}
            />
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 disabled:from-pink-300 disabled:to-rose-300 text-white py-3 px-4 rounded-xl font-medium transition-all shadow-lg hover:shadow-xl"
        >
          {loading ? (mode === 'signin' ? 'Đang đăng nhập...' : 'Đang đăng ký...') : (mode === 'signin' ? '🌸 Demo Đăng nhập' : '✨ Demo Đăng ký')}
        </button>
      </form>

      <div className="mt-6 text-center">
        <button
          onClick={() => onModeChange(mode === 'signin' ? 'signup' : 'signin')}
          className="text-pink-600 hover:text-pink-800 text-sm underline"
          disabled={loading}
        >
          {mode === 'signin' 
            ? 'Chưa có tài khoản? Demo đăng ký'
            : 'Đã có tài khoản? Demo đăng nhập'
          }
        </button>
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl border border-pink-100">
        <h3 className="font-medium text-pink-900 mb-2">💡 Demo mode:</h3>
        <ul className="text-sm text-pink-800 space-y-1">
          <li>• Nhập bất kỳ email/password nào</li>
          <li>• Dữ liệu chỉ lưu trong session</li>
          <li>• Để sử dụng thật, cần setup Supabase</li>
          <li>• Xem file SETUP.md để hướng dẫn</li>
        </ul>
      </div>
    </div>
  );
}

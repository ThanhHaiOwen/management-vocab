'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';

interface AuthFormProps {
  mode: 'signin' | 'signup';
  onModeChange: (mode: 'signin' | 'signup') => void;
}

export default function AuthForm({ mode, onModeChange }: AuthFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage({ type: 'error', text: 'Vui lòng nhập email' });
      return;
    }

    if (!password.trim()) {
      setMessage({ type: 'error', text: 'Vui lòng nhập mật khẩu' });
      return;
    }

    if (password.length < 6) {
      setMessage({ type: 'error', text: 'Mật khẩu phải có ít nhất 6 ký tự' });
      return;
    }

    if (mode === 'signup' && password !== confirmPassword) {
      setMessage({ type: 'error', text: 'Mật khẩu xác nhận không khớp' });
      return;
    }

    try {
      setLoading(true);
      setMessage(null);

      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({
          email: email.trim(),
          password: password,
        });

        if (error) {
          throw error;
        }

        setMessage({
          type: 'success',
          text: 'Đăng ký thành công! Bạn có thể đăng nhập ngay.'
        });

        // Chuyển sang mode đăng nhập
        setTimeout(() => {
          onModeChange('signin');
          setMessage(null);
        }, 2000);
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password: password,
        });

        if (error) {
          throw error;
        }

        // Đăng nhập thành công, AuthProvider sẽ tự động redirect
      }
    } catch (error: any) {
      setMessage({
        type: 'error',
        text: error.message || 'Có lỗi xảy ra, vui lòng thử lại'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white/90 backdrop-blur-sm rounded-xl shadow-xl border border-pink-100 p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
          {mode === 'signin' ? '🌸 Đăng nhập' : '✨ Đăng ký'}
        </h2>
        <p className="text-gray-600 mt-3">
          {mode === 'signin'
            ? 'Nhập email và mật khẩu để đăng nhập'
            : 'Tạo tài khoản mới để bắt đầu học từ vựng'
          }
        </p>
      </div>

      <form onSubmit={handleAuth} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all"
            placeholder="your@email.com"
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
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            placeholder="Ít nhất 6 ký tự"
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
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="Nhập lại mật khẩu"
              disabled={loading}
            />
          </div>
        )}

        {message && (
          <div className={`p-3 rounded-lg text-sm ${
            message.type === 'success'
              ? 'bg-green-50 text-green-700 border border-green-200'
              : 'bg-red-50 text-red-700 border border-red-200'
          }`}>
            {message.text}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-2 px-4 rounded-lg font-medium transition-colors"
        >
          {loading ? (mode === 'signin' ? 'Đang đăng nhập...' : 'Đang đăng ký...') : (mode === 'signin' ? 'Đăng nhập' : 'Đăng ký')}
        </button>
      </form>

      <div className="mt-6 text-center">
        <button
          onClick={() => onModeChange(mode === 'signin' ? 'signup' : 'signin')}
          className="text-blue-600 hover:text-blue-800 text-sm underline"
          disabled={loading}
        >
          {mode === 'signin'
            ? 'Chưa có tài khoản? Đăng ký ngay'
            : 'Đã có tài khoản? Đăng nhập'
          }
        </button>
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h3 className="font-medium text-blue-900 mb-2">💡 Lưu ý:</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Mật khẩu phải có ít nhất 6 ký tự</li>
          <li>• Sử dụng email hợp lệ để đăng ký</li>
          <li>• Dữ liệu của bạn được bảo mật hoàn toàn</li>
          <li>• Mỗi tài khoản quản lý riêng list từ vựng</li>
        </ul>
      </div>
    </div>
  );
}

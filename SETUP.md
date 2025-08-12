# 🚀 Hướng dẫn Setup nhanh

## Bước 1: Tạo Supabase Project

1. **Vào [Supabase](https://supabase.com) và đăng ký/đăng nhập**

2. **Tạo project mới:**
   - Click "New Project"
   - Chọn Organization
   - Nhập tên project: `vocab-manager`
   - Nhập Database Password (lưu lại)
   - Chọn Region gần nhất
   - Click "Create new project"

3. **Đợi project được tạo (2-3 phút)**

## Bước 2: Lấy API Keys

1. **Vào Settings → API:**
   - Copy `Project URL`
   - Copy `anon public` key
   - Copy `service_role` key (click "Reveal" trước)

2. **Cập nhật file `.env.local`:**
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
   ```

## Bước 3: Tạo Database Schema

1. **Vào SQL Editor trong Supabase Dashboard**

2. **Copy toàn bộ nội dung file `supabase-schema.sql` và paste vào**

3. **Click "Run" để tạo tables và functions**

## Bước 4: Cấu hình Authentication

1. **Vào Authentication → Settings**

2. **Tắt Email Confirmations:**
   - Tìm "Enable email confirmations"
   - **TẮT** option này (để đăng ký trực tiếp)

3. **Cấu hình Site URL (tùy chọn):**
   - Site URL: `http://localhost:3001` (cho development)
   - Redirect URLs: `http://localhost:3001/**`

## Bước 5: Test ứng dụng

1. **Restart development server:**
   ```bash
   # Dừng server hiện tại (Ctrl+C)
   npm run dev
   ```

2. **Mở trình duyệt:** `http://localhost:3001`

3. **Test đăng ký:**
   - Vào `/auth`
   - Chọn "Đăng ký"
   - Nhập email và mật khẩu
   - Click "Đăng ký"

4. **Test đăng nhập:**
   - Nhập cùng email/password
   - Click "Đăng nhập"
   - Sẽ redirect về trang chủ

## Bước 6: Kiểm tra Database

1. **Vào Table Editor trong Supabase**

2. **Kiểm tra bảng `profiles`:**
   - Sẽ có 1 record với email vừa đăng ký

3. **Test tạo vocabulary list:**
   - Vào "Thêm list"
   - Tạo list mới
   - Kiểm tra bảng `vocabulary_lists`

## 🎉 Hoàn thành!

Bây giờ bạn có thể:
- ✅ Đăng ký/đăng nhập với email/password
- ✅ Tạo và quản lý vocabulary lists
- ✅ Sử dụng tính năng học ngắt quãng
- ✅ Mỗi user có dữ liệu riêng biệt

## 🔧 Troubleshooting

**Lỗi "supabaseUrl is required":**
- Kiểm tra file `.env.local` có đúng format không
- Restart development server

**Không đăng ký được:**
- Kiểm tra "Enable email confirmations" đã tắt chưa
- Kiểm tra database schema đã chạy chưa

**Lỗi database:**
- Kiểm tra SQL script đã chạy thành công chưa
- Kiểm tra RLS policies đã được tạo chưa

## 📞 Cần hỗ trợ?

Nếu gặp vấn đề, hãy:
1. Kiểm tra Supabase logs: Dashboard → Logs
2. Kiểm tra browser console (F12)
3. Kiểm tra terminal logs

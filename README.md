# 📖 Quản lý từ vựng với Authentication

Ứng dụng web quản lý việc học và ôn tập từ vựng theo phương pháp học ngắt quãng (Spaced Repetition) với hệ thống xác thực người dùng qua email OTP.

## ✨ Tính năng chính

### 🔐 Xác thực người dùng
- **Đăng ký/Đăng nhập**: Sử dụng email và mật khẩu
- **Bảo mật**: Mỗi tài khoản chỉ quản lý dữ liệu của chính mình
- **Session management**: Tự động duy trì phiên đăng nhập

### 🎯 Quản lý List từ vựng
- **Thêm list mới**: Nhập tên list và số lượng từ
- **Hiển thị thông tin**: Tên list, số từ, số lần đã học, ngày học gần nhất, ngày ôn tiếp theo
- **Đánh dấu đã học**: Tự động tăng số lần học và tính ngày ôn tiếp theo
- **Chỉnh sửa ngày học**: Cho phép nhập ngày học thủ công

### 📅 Lịch học ngắt quãng
- **Lần 1**: +1 ngày
- **Lần 2**: +3 ngày
- **Lần 3**: +7 ngày
- **Lần 4**: +14 ngày
- **Lần 5**: +30 ngày
- **Lần 6**: +60 ngày
- **Lần 7+**: +120 ngày

### 🏠 Trang "Hôm nay"
- Hiển thị tất cả list cần học/ôn trong ngày hiện tại của user
- Bao gồm list mới và list đến lịch ôn tập

### 📱 Giao diện responsive
- Tương thích trên điện thoại và máy tính
- Thanh menu điều hướng: "Hôm nay", "Tất cả list", "Thêm list"
- Header với thông tin user và nút đăng xuất

## 🛠️ Công nghệ sử dụng

- **Frontend**: Next.js 15 + React + TypeScript
- **Authentication**: Supabase Auth với email/password
- **Database**: Supabase PostgreSQL với Row Level Security
- **Styling**: Tailwind CSS
- **Deployment**: Vercel

## 🚀 Cài đặt và chạy

### Yêu cầu hệ thống
- Node.js 18+
- npm hoặc yarn
- Tài khoản Supabase

### Thiết lập Supabase

1. Tạo project mới trên [Supabase](https://supabase.com)
2. Vào SQL Editor và chạy script trong file `supabase-schema.sql`
3. Cấu hình Authentication:
   - Vào Authentication > Settings
   - Tắt "Enable email confirmations" (để đăng ký trực tiếp)
   - Không cần cấu hình email templates

### Cài đặt ứng dụng

```bash
# Cài đặt dependencies
npm install

# Tạo file environment variables
cp .env.local.example .env.local
```

### Cấu hình Environment Variables

Chỉnh sửa file `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### Chạy ứng dụng

```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

Mở [http://localhost:3000](http://localhost:3000) để xem ứng dụng.

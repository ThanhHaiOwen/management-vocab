# 🔧 Troubleshooting Guide

## ❌ Lỗi "Failed to fetch" khi đăng ký

### **Nguyên nhân:**
- Supabase chưa được cấu hình
- File `.env.local` có URL/keys giả
- Database chưa được setup

### **Giải pháp:**

#### **Option 1: Sử dụng Demo Mode (Ngay lập tức)**
```
Vào: http://localhost:3001/demo
Email: demo@example.com  
Password: 123456
→ Xem đầy đủ giao diện mà không cần database
```

#### **Option 2: Setup Supabase thật (5 phút)**
1. **Tạo project:** [supabase.com](https://supabase.com) → New Project
2. **Lấy keys:** Settings → API → Copy URL & Keys
3. **Cập nhật .env.local:**
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-key
   ```
4. **Chạy SQL:** SQL Editor → Paste `supabase-schema.sql` → Run
5. **Restart:** `npm run dev`

---

## ⚠️ Hydration Error (Đã fix)

### **Lỗi:**
```
A tree hydrated but some attributes of the server rendered HTML didn't match the client properties
```

### **Nguyên nhân:**
- Browser extensions thêm attributes vào `<body>`
- Date formatting khác nhau giữa server/client
- Dynamic content không consistent

### **Đã fix:**
- ✅ Thêm `suppressHydrationWarning={true}` vào `<body>`
- ✅ Tạo `ClientDate` component cho client-side rendering
- ✅ Fix date formatting trong heatmap

---

## 🚫 Supabase Connection Error

### **Lỗi:**
```
Error: supabaseUrl is required
Error: Your project's URL and Key are required
```

### **Giải pháp:**
1. **Kiểm tra .env.local:**
   ```bash
   # File phải có format chính xác
   NEXT_PUBLIC_SUPABASE_URL=https://abc123.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...
   ```

2. **Restart server:**
   ```bash
   # Dừng server (Ctrl+C)
   npm run dev
   ```

3. **Kiểm tra environment:**
   ```bash
   # Trong browser console
   console.log(process.env.NEXT_PUBLIC_SUPABASE_URL)
   ```

---

## 🔄 Middleware Redirect Loop

### **Lỗi:**
- Redirect liên tục giữa `/` và `/auth`
- Page không load được

### **Giải pháp:**
1. **Kiểm tra Supabase session:**
   - Đảm bảo auth state được handle đúng
   - Clear browser cookies/localStorage

2. **Tạm thời disable middleware:**
   ```typescript
   // src/middleware.ts - comment out để test
   // export async function middleware(req: NextRequest) {
   //   return NextResponse.next();
   // }
   ```

---

## 📱 Mobile/Responsive Issues

### **Vấn đề:**
- Navigation không hiển thị đúng
- Cards bị overflow
- Buttons quá nhỏ

### **Đã tối ưu:**
- ✅ Bottom navigation cho mobile
- ✅ Responsive grid layouts
- ✅ Touch-friendly button sizes
- ✅ Proper viewport meta tag

---

## 🎨 Styling Issues

### **CSS không load:**
1. **Kiểm tra Tailwind:**
   ```bash
   # Đảm bảo Tailwind được cấu hình đúng
   npm run build
   ```

2. **Clear cache:**
   ```bash
   # Clear Next.js cache
   rm -rf .next
   npm run dev
   ```

### **Colors không hiển thị:**
- Đảm bảo gradient classes được include
- Kiểm tra browser support cho backdrop-blur

---

## 🔍 Debug Tips

### **Kiểm tra logs:**
```bash
# Server logs
npm run dev

# Browser console
F12 → Console tab

# Network requests
F12 → Network tab
```

### **Test API endpoints:**
```bash
# Test trực tiếp
curl http://localhost:3001/api/lists
```

### **Kiểm tra database:**
```sql
-- Trong Supabase SQL Editor
SELECT * FROM vocabulary_lists;
SELECT * FROM profiles;
```

---

## 🚀 Quick Fixes

### **Lỗi thường gặp:**

1. **"Failed to fetch"** → Dùng demo mode: `/demo`
2. **Hydration error** → Đã fix tự động
3. **Supabase error** → Setup .env.local
4. **Page không load** → Check middleware
5. **Styling lỗi** → Clear cache

### **Emergency reset:**
```bash
# Reset hoàn toàn
rm -rf .next
rm -rf node_modules
npm install
npm run dev
```

---

## 📞 Cần hỗ trợ?

### **Demo Mode:**
- URL: `http://localhost:3001/demo`
- Email: `demo@example.com`
- Password: `123456`
- Features: Đầy đủ UI, fake data

### **Production Mode:**
- Cần setup Supabase
- Xem file `SETUP.md`
- Follow step-by-step guide

### **Files quan trọng:**
- `SETUP.md` - Hướng dẫn setup Supabase
- `FEATURES.md` - Tính năng mới
- `README.md` - Overview tổng quan

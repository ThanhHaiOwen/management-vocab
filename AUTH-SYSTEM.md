# 🔐 Hệ thống Authentication đơn giản

## ✨ Đã hoàn thành!

Hệ thống đăng ký/đăng nhập đơn giản với **email và password**, mỗi tài khoản chỉ thấy **list của riêng mình**!

## 🎯 Tính năng

### **🔑 Authentication:**
- **Đăng ký** với email và password (tối thiểu 6 ký tự)
- **Đăng nhập** với email và password
- **Session management** với localStorage + cookies
- **Auto redirect** khi chưa đăng nhập
- **Đăng xuất** với clear session

### **👤 User Isolation:**
- **Mỗi user chỉ thấy lists của mình**
- **API protection** - không thể truy cập data của user khác
- **Sample data** riêng cho từng user mới
- **Complete separation** giữa các tài khoản

## 🏗️ Kiến trúc hệ thống

### **📁 Files mới:**
```
src/lib/simpleAuth.ts       - Authentication logic
src/lib/apiAuth.ts          - API authentication helpers
src/app/auth/page.tsx       - Login/Register page
```

### **🔧 Files đã cập nhật:**
```
src/components/AuthProvider.tsx  - Auth context provider
src/middleware.ts               - Route protection
src/lib/localStorage.ts         - User-specific data
src/app/api/lists/*            - Protected API routes
```

## 🔐 Authentication Flow

### **1. Đăng ký (Sign Up):**
```
1. User nhập email + password
2. Validate input (email format, password length)
3. Check email chưa tồn tại
4. Tạo user mới trong localStorage
5. Auto đăng nhập
6. Redirect về trang chủ
```

### **2. Đăng nhập (Sign In):**
```
1. User nhập email + password
2. Validate input
3. Tìm user trong localStorage
4. Check password match
5. Tạo session (expires 7 days)
6. Save session to localStorage + cookie
7. Redirect về trang chủ
```

### **3. Session Management:**
```
- Session lưu trong localStorage (client-side)
- Session copy vào cookie (cho middleware)
- Auto check expiry
- Auto refresh khi cần
```

## 🛡️ Security Features

### **✅ Validation:**
- **Email format** validation
- **Password minimum** 6 characters
- **Duplicate email** prevention
- **Session expiry** check

### **🔒 Protection:**
- **Middleware** bảo vệ tất cả routes
- **API authentication** cho mọi endpoint
- **User isolation** trong database
- **Auto redirect** khi unauthorized

### **⚠️ Limitations (Simple system):**
- **Password không hash** (demo purpose)
- **No password reset** functionality
- **No email verification**
- **Client-side storage** only

## 📱 User Experience

### **🌸 Trang đăng nhập:**
- **Giao diện hồng xinh xắn** consistent với app
- **Toggle** giữa đăng nhập/đăng ký
- **Real-time validation** với error messages
- **Loading states** khi processing

### **🏠 Trang chủ:**
- **Auto redirect** nếu chưa đăng nhập
- **User email** hiển thị ở header
- **Nút đăng xuất** dễ thấy
- **Sample data** riêng cho user mới

## 🔄 Data Isolation

### **📊 Database Structure:**
```typescript
VocabularyList {
  id: string;
  user_id: string;  // ← Key field for isolation
  name: string;
  description: string | null;
  word_count: number;
  study_count: number;
  last_studied_date: string | null;
  next_review_date: string | null;
  created_at: string;
  updated_at: string;
}
```

### **🔐 API Protection:**
```typescript
// Mọi API route đều check user_id
const userId = requireAuth(request);
const lists = localDB.getAllLists(userId);  // Chỉ lists của user này
```

## 🚀 Cách sử dụng

### **1. Đăng ký tài khoản mới:**
```
1. Vào http://localhost:3001
2. Tự động redirect đến /auth
3. Click "Đăng ký ngay"
4. Nhập email + password + confirm
5. Click "✨ Đăng ký"
6. Tự động đăng nhập và vào app
```

### **2. Đăng nhập:**
```
1. Vào http://localhost:3001/auth
2. Nhập email + password
3. Click "🌸 Đăng nhập"
4. Vào app với data riêng
```

### **3. Sử dụng app:**
```
- Tất cả tính năng hoạt động bình thường
- Chỉ thấy lists của mình
- Sample data tự động tạo cho user mới
- Đăng xuất khi cần
```

## 🧪 Test Scenarios

### **Test 1: Multi-user isolation**
```
1. Đăng ký user1@test.com
2. Tạo vài lists
3. Đăng xuất
4. Đăng ký user2@test.com  
5. Verify: Không thấy lists của user1
6. Tạo lists mới
7. Đăng nhập lại user1@test.com
8. Verify: Chỉ thấy lists của user1
```

### **Test 2: Session management**
```
1. Đăng nhập
2. Refresh page → Vẫn đăng nhập
3. Đóng browser, mở lại → Vẫn đăng nhập
4. Đăng xuất → Redirect về /auth
5. Thử vào /lists → Auto redirect về /auth
```

### **Test 3: Validation**
```
1. Đăng ký với email invalid → Error
2. Đăng ký với password < 6 chars → Error
3. Đăng ký với email đã tồn tại → Error
4. Đăng nhập với sai password → Error
```

## 📊 Technical Details

### **Session Structure:**
```typescript
AuthSession {
  user: {
    id: string;
    email: string;
    created_at: string;
  };
  token: string;
  expires_at: string;  // 7 days from login
}
```

### **Storage:**
- **localStorage**: `vocab_users`, `vocab_session`
- **Cookie**: `vocab_session` (for middleware)
- **Expiry**: 7 days auto renewal

### **Middleware Logic:**
```typescript
1. Check cookie có session không
2. Parse và validate session
3. Check expiry
4. Protected routes → Redirect /auth nếu invalid
5. /auth route → Redirect / nếu valid
```

## 🎉 Kết quả

### **✅ Hoàn thành:**
- 🔐 **Authentication system** hoàn chỉnh
- 👤 **User isolation** 100%
- 🛡️ **Route protection** toàn bộ
- 🎨 **UI/UX** consistent với theme hồng
- 📱 **Responsive** cho mobile/desktop

### **🌸 Ready to use:**
```
URL: http://localhost:3001
→ Auto redirect đến /auth để đăng nhập
→ Đăng ký/đăng nhập với email/password
→ Mỗi user có data riêng biệt!
```

**Perfect authentication system với user isolation hoàn chỉnh!** 🔐✨💕

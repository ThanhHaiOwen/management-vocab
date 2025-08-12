# 🔍 Debug Steps - List Display Issue

## ✅ Đã fix credentials! Bây giờ hãy test:

### 🧪 **Test Steps:**

#### **1. Clear Browser Data:**
```
1. Mở Developer Tools (F12)
2. Application tab → Storage → Clear storage
3. Hoặc Ctrl+Shift+Delete → Clear all
4. Refresh page
```

#### **2. Test Authentication:**
```
1. Vào http://localhost:3001
2. Đăng ký: test@example.com / 123456
3. Check console cho errors
4. Verify redirect về home page
```

#### **3. Check API Response:**
```
1. F12 → Network tab
2. Refresh page
3. Look for /api/lists/today request
4. Check response data
5. Should see sample lists
```

#### **4. Test List Creation:**
```
1. Vào "✨ Thêm list"
2. Tên: "Test List"
3. Mô tả: "Test description"
4. Số từ: 20
5. Submit và check Network tab
6. Should see POST /api/lists 201
```

### 🔧 **What I Fixed:**

#### **✅ Cookie Encoding:**
- Added `encodeURIComponent()` when setting cookie
- Added `decodeURIComponent()` when reading cookie
- Fixed JSON parsing issues

#### **✅ Fetch Credentials:**
- Added `credentials: 'include'` to ALL fetch calls:
  - `/api/lists` (GET, POST)
  - `/api/lists/today` (GET)
  - `/api/lists/[id]` (PUT, DELETE)
  - `/api/lists/[id]/study` (POST)
  - `/api/lists/[id]/update-date` (PUT)

#### **✅ Files Updated:**
- `src/lib/simpleAuth.ts` - Cookie encoding
- `src/lib/apiAuth.ts` - Cookie decoding
- `src/middleware.ts` - Cookie decoding
- `src/app/page.tsx` - Fetch credentials
- `src/app/lists/page.tsx` - Fetch credentials
- `src/app/add/page.tsx` - Fetch credentials
- `src/app/stats/page.tsx` - Fetch credentials
- `src/components/EditListModal.tsx` - Fetch credentials

### 📊 **Expected Results:**

#### **✅ After Login:**
- Home page shows sample lists (3 lists)
- "Quản lý 3 list" in header
- Lists visible in "📚 Tất cả list"
- Can create new lists

#### **✅ API Logs:**
```
GET /api/lists/today 200
GET /api/lists 200
POST /api/lists 201 (when creating)
```

#### **✅ Browser Console:**
- No 401 Unauthorized errors
- No fetch errors
- Session data in localStorage

### 🚨 **If Still Not Working:**

#### **Check Browser Console:**
```javascript
// Check localStorage
localStorage.getItem('vocab_session')
localStorage.getItem('vocabulary_lists')

// Check cookies
document.cookie

// Test API directly
fetch('/api/lists', {credentials: 'include'})
  .then(r => r.json())
  .then(console.log)
```

#### **Check Network Tab:**
- Look for 401 errors
- Check request headers have cookies
- Check response data

#### **Manual Test:**
```
1. Open http://localhost:3001/api/lists in new tab
2. Should see JSON array (not 401)
3. If 401 → Cookie not sent
4. If empty array → User isolation working but no data
```

### 🎯 **Current Status:**

#### **✅ Working:**
- Server starts without errors
- Authentication system complete
- API endpoints responding 200
- Cookie system implemented
- Credentials added to all fetches

#### **🔍 Next Steps:**
1. Test with fresh browser session
2. Check if sample data is created
3. Verify user isolation
4. Test list creation flow

### 🌸 **Test Now:**

**URL:** `http://localhost:3001`

**Steps:**
1. Clear browser data
2. Đăng ký tài khoản mới
3. Check if lists appear
4. Try creating new list
5. Verify in "📚 Tất cả list"

**Should work perfectly now!** 🔐✨💕

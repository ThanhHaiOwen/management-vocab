-- Tạo bảng profiles để mở rộng auth.users
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tạo bảng vocabulary_lists
CREATE TABLE IF NOT EXISTS public.vocabulary_lists (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  word_count INTEGER NOT NULL DEFAULT 0,
  study_count INTEGER NOT NULL DEFAULT 0,
  last_studied_date DATE,
  next_review_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Thêm cột description nếu bảng đã tồn tại
ALTER TABLE public.vocabulary_lists ADD COLUMN IF NOT EXISTS description TEXT;

-- Bật Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vocabulary_lists ENABLE ROW LEVEL SECURITY;

-- Tạo policies cho profiles
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Tạo policies cho vocabulary_lists
CREATE POLICY "Users can view own vocabulary lists" ON public.vocabulary_lists
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own vocabulary lists" ON public.vocabulary_lists
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own vocabulary lists" ON public.vocabulary_lists
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own vocabulary lists" ON public.vocabulary_lists
  FOR DELETE USING (auth.uid() = user_id);

-- Tạo function để tự động tạo profile khi user đăng ký
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email)
  VALUES (NEW.id, NEW.email);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Cấu hình để không yêu cầu email confirmation
-- (Chạy trong Supabase Dashboard > Authentication > Settings)
-- Tắt "Enable email confirmations" để đăng ký trực tiếp

-- Tạo trigger để tự động tạo profile
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Tạo function để cập nhật updated_at
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Tạo trigger cho updated_at
CREATE TRIGGER handle_updated_at_profiles
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER handle_updated_at_vocabulary_lists
  BEFORE UPDATE ON public.vocabulary_lists
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Tạo indexes để tối ưu performance
CREATE INDEX IF NOT EXISTS vocabulary_lists_user_id_idx ON public.vocabulary_lists(user_id);
CREATE INDEX IF NOT EXISTS vocabulary_lists_next_review_date_idx ON public.vocabulary_lists(next_review_date);
CREATE INDEX IF NOT EXISTS vocabulary_lists_created_at_idx ON public.vocabulary_lists(created_at DESC);

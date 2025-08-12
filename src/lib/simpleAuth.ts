// Simple authentication system using localStorage
export interface User {
  id: string;
  email: string;
  password: string; // In real app, this should be hashed
  created_at: string;
}

export interface AuthSession {
  user: Omit<User, 'password'>;
  token: string;
  expires_at: string;
}

class SimpleAuth {
  private readonly USERS_KEY = 'vocab_users';
  private readonly SESSION_KEY = 'vocab_session';

  // Get all users from localStorage
  private getUsers(): User[] {
    if (typeof window === 'undefined') return [];
    
    try {
      const data = localStorage.getItem(this.USERS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  // Save users to localStorage
  private saveUsers(users: User[]): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    } catch (error) {
      console.error('Failed to save users:', error);
    }
  }

  // Generate simple ID
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  // Generate simple token
  private generateToken(): string {
    return btoa(Date.now().toString() + Math.random().toString());
  }

  // Get current session
  getCurrentSession(): AuthSession | null {
    if (typeof window === 'undefined') return null;
    
    try {
      const data = localStorage.getItem(this.SESSION_KEY);
      if (!data) return null;
      
      const session: AuthSession = JSON.parse(data);
      
      // Check if session expired
      if (new Date(session.expires_at) < new Date()) {
        this.signOut();
        return null;
      }
      
      return session;
    } catch {
      return null;
    }
  }

  // Save session
  private saveSession(session: AuthSession): void {
    if (typeof window === 'undefined') return;

    try {
      localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));

      // Also save to cookie for middleware
      const expires = new Date(session.expires_at);
      const sessionData = encodeURIComponent(JSON.stringify(session));
      document.cookie = `vocab_session=${sessionData}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
    } catch (error) {
      console.error('Failed to save session:', error);
    }
  }

  // Sign up new user
  async signUp(email: string, password: string): Promise<{ success: boolean; error?: string; user?: Omit<User, 'password'> }> {
    try {
      // Validate input
      if (!email.trim() || !password.trim()) {
        return { success: false, error: 'Email và mật khẩu không được để trống' };
      }

      if (password.length < 6) {
        return { success: false, error: 'Mật khẩu phải có ít nhất 6 ký tự' };
      }

      // Check email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return { success: false, error: 'Email không hợp lệ' };
      }

      const users = this.getUsers();
      
      // Check if user already exists
      if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
        return { success: false, error: 'Email này đã được đăng ký' };
      }

      // Create new user
      const newUser: User = {
        id: this.generateId(),
        email: email.toLowerCase().trim(),
        password: password, // In real app, hash this
        created_at: new Date().toISOString(),
      };

      users.push(newUser);
      this.saveUsers(users);

      // Auto sign in after sign up
      const { user } = await this.signIn(email, password);
      
      return { success: true, user };
    } catch (error) {
      return { success: false, error: 'Đã xảy ra lỗi khi đăng ký' };
    }
  }

  // Sign in user
  async signIn(email: string, password: string): Promise<{ success: boolean; error?: string; user?: Omit<User, 'password'> }> {
    try {
      // Validate input
      if (!email.trim() || !password.trim()) {
        return { success: false, error: 'Email và mật khẩu không được để trống' };
      }

      const users = this.getUsers();
      
      // Find user
      const user = users.find(u => 
        u.email.toLowerCase() === email.toLowerCase().trim() && 
        u.password === password
      );

      if (!user) {
        return { success: false, error: 'Email hoặc mật khẩu không đúng' };
      }

      // Create session (expires in 7 days)
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 7);

      const session: AuthSession = {
        user: {
          id: user.id,
          email: user.email,
          created_at: user.created_at,
        },
        token: this.generateToken(),
        expires_at: expiresAt.toISOString(),
      };

      this.saveSession(session);

      return { success: true, user: session.user };
    } catch (error) {
      return { success: false, error: 'Đã xảy ra lỗi khi đăng nhập' };
    }
  }

  // Sign out user
  signOut(): void {
    if (typeof window === 'undefined') return;

    try {
      localStorage.removeItem(this.SESSION_KEY);

      // Also remove cookie
      document.cookie = 'vocab_session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    } catch (error) {
      console.error('Failed to sign out:', error);
    }
  }

  // Get current user
  getCurrentUser(): Omit<User, 'password'> | null {
    const session = this.getCurrentSession();
    return session ? session.user : null;
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return this.getCurrentSession() !== null;
  }
}

export const simpleAuth = new SimpleAuth();

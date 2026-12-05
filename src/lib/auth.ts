import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { compare } from 'bcryptjs';

// Admin users stored in localStorage (for demo - in production use a database)
export interface AdminUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: 'admin' | 'superadmin';
}

const STORAGE_KEY = 'ts2_admin_users';

// Default admin user (password: admin123 - should be changed on first login)
const DEFAULT_ADMIN: AdminUser = {
  id: '1',
  name: 'Admin',
  email: 'admin@tattvasangam.com',
  passwordHash: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/RK.PZvO.S', // bcrypt hash of 'admin123'
  role: 'superadmin',
};

function getAdminUsers(): AdminUser[] {
  if (typeof window === 'undefined') return [DEFAULT_ADMIN];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    // Initialize with default admin
    localStorage.setItem(STORAGE_KEY, JSON.stringify([DEFAULT_ADMIN]));
    return [DEFAULT_ADMIN];
  } catch {
    return [DEFAULT_ADMIN];
  }
}

function saveAdminUsers(users: AdminUser[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Admin Login',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Please enter email and password');
        }

        const users = getAdminUsers();
        const user = users.find(u => u.email === credentials.email);

        if (!user) {
          throw new Error('Invalid email or password');
        }

        const isValid = await compare(credentials.password, user.passwordHash);
        if (!isValid) {
          throw new Error('Invalid email or password');
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 8 * 60 * 60, // 8 hours
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
        (session.user as any).role = token.role;
      }
      return session;
    },
  },
  pages: {
    signIn: '/admin/login',
    error: '/admin/login',
  },
  secret: process.env.NEXTAUTH_SECRET || 'tattva-sangam-admin-secret-change-in-production',
};

// Helper functions for admin management
export async function createAdminUser(email: string, password: string, name: string, role: 'admin' | 'superadmin' = 'admin') {
  const users = getAdminUsers();

  if (users.find(u => u.email === email)) {
    throw new Error('User with this email already exists');
  }

  const bcrypt = await import('bcryptjs');
  const passwordHash = await bcrypt.hash(password, 12);

  const newUser: AdminUser = {
    id: String(Date.now()),
    name,
    email,
    passwordHash,
    role,
  };

  users.push(newUser);
  saveAdminUsers(users);

  return newUser;
}

export async function changePassword(userId: string, newPassword: string) {
  const users = getAdminUsers();
  const userIndex = users.findIndex(u => u.id === userId);

  if (userIndex === -1) {
    throw new Error('User not found');
  }

  const bcrypt = await import('bcryptjs');
  const passwordHash = await bcrypt.hash(newPassword, 12);

  users[userIndex].passwordHash = passwordHash;
  saveAdminUsers(users);
}

export function getAdminUsersList(): Omit<AdminUser, 'passwordHash'>[] {
  return getAdminUsers().map(({ passwordHash, ...user }) => user);
}

export function deleteAdminUser(userId: string, currentUserId: string) {
  if (userId === currentUserId) {
    throw new Error('Cannot delete your own account');
  }

  const users = getAdminUsers();
  const filtered = users.filter(u => u.id !== userId);

  if (filtered.length === users.length) {
    throw new Error('User not found');
  }

  saveAdminUsers(filtered);
}
import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { compare, hash } from 'bcryptjs';
import fs from 'fs';
import path from 'path';

// Admin users stored in a JSON file (server-side only)
export interface AdminUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: 'admin' | 'superadmin';
}

const ADMIN_USERS_FILE = path.join(process.cwd(), 'data', 'admin-users.json');

// Default admin user (password: admin123 - should be changed on first login)
const DEFAULT_ADMIN: AdminUser = {
  id: '1',
  name: 'Admin',
  email: 'admin@tattvasangam.com',
  passwordHash: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/RK.PZvO.S', // bcrypt hash of 'admin123'
  role: 'superadmin',
};

function ensureAdminFileExists() {
  const dir = path.dirname(ADMIN_USERS_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(ADMIN_USERS_FILE)) {
    fs.writeFileSync(ADMIN_USERS_FILE, JSON.stringify([DEFAULT_ADMIN], null, 2));
  }
}

function getAdminUsers(): AdminUser[] {
  try {
    ensureAdminFileExists();
    const data = fs.readFileSync(ADMIN_USERS_FILE, 'utf-8');
    const users = JSON.parse(data);
    return Array.isArray(users) ? users : [DEFAULT_ADMIN];
  } catch {
    return [DEFAULT_ADMIN];
  }
}

function saveAdminUsers(users: AdminUser[]) {
  try {
    ensureAdminFileExists();
    fs.writeFileSync(ADMIN_USERS_FILE, JSON.stringify(users, null, 2));
  } catch (error) {
    console.error('Failed to save admin users:', error);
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

// Helper functions for admin management (server-side only)
export async function createAdminUser(email: string, password: string, name: string, role: 'admin' | 'superadmin' = 'admin') {
  const users = getAdminUsers();

  if (users.find(u => u.email === email)) {
    throw new Error('User with this email already exists');
  }

  const passwordHash = await hash(password, 12);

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

  const passwordHash = await hash(newPassword, 12);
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
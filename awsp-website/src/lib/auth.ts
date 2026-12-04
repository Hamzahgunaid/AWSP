import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

// Admin login is refused unless all of these are set (fail closed).
const REQUIRED_AUTH_ENV = ['ADMIN_USERNAME', 'ADMIN_PASSWORD', 'NEXTAUTH_SECRET'] as const;

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const validUser = process.env.ADMIN_USERNAME;
        const validPass = process.env.ADMIN_PASSWORD;
        const missing = REQUIRED_AUTH_ENV.filter((name) => !process.env[name]?.trim());
        if (missing.length > 0 || !validUser || !validPass) {
          // Fail closed. Log variable names only, never values.
          console.error(
            `[auth] Admin login refused: missing environment variable(s): ${missing.join(', ')}`
          );
          return null;
        }
        if (
          credentials?.username === validUser &&
          credentials?.password === validPass
        ) {
          return { id: '1', name: 'AWSP Admin', email: 'admin@awsp.gov.ye' };
        }
        return null;
      },
    }),
  ],
  session: { strategy: 'jwt', maxAge: 8 * 60 * 60 },
  pages: { signIn: '/admin/login' },
  secret: process.env.NEXTAUTH_SECRET,
};

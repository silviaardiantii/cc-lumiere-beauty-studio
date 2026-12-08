import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL belum diatur. Tambahkan connection string Neon di .env.local atau Vercel Environment Variables.');
}

export const sql = neon(process.env.DATABASE_URL);

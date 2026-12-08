import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function GET() {
  try {
    const rows = await sql`SELECT id, name, category, description, duration, price, created_at FROM treatments ORDER BY id ASC`;
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Gagal mengambil data treatment. Pastikan schema.sql sudah dijalankan.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, category, description, duration, price } = body;
    if (!name?.trim() || !category?.trim() || !Number(duration) || Number(price) < 0 || !Number.isFinite(Number(price))) {
      return NextResponse.json({ error: 'Nama, kategori, durasi, dan harga wajib diisi dengan benar.' }, { status: 400 });
    }
    const rows = await sql`INSERT INTO treatments (name, category, description, duration, price) VALUES (${name.trim()}, ${category}, ${description || ''}, ${Number(duration)}, ${Number(price)}) RETURNING *`;
    return NextResponse.json(rows[0], { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Treatment gagal disimpan.' }, { status: 500 });
  }
}

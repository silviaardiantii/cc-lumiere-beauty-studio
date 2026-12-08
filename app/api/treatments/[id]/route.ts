import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

type Context = { params: Promise<{ id: string }> };
export async function PUT(request: Request, context: Context) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const { name, category, description, duration, price } = body;
    if (!name?.trim() || !category?.trim() || !Number(duration) || !Number.isFinite(Number(price)) || Number(price) < 0) return NextResponse.json({ error: 'Data treatment belum lengkap.' }, { status: 400 });
    const rows = await sql`UPDATE treatments SET name=${name.trim()}, category=${category}, description=${description || ''}, duration=${Number(duration)}, price=${Number(price)} WHERE id=${Number(id)} RETURNING *`;
    if (!rows.length) return NextResponse.json({ error: 'Treatment tidak ditemukan.' }, { status: 404 });
    return NextResponse.json(rows[0]);
  } catch (error) { console.error(error); return NextResponse.json({ error: 'Gagal memperbarui treatment.' }, { status: 500 }); }
}
export async function DELETE(_: Request, context: Context) {
  try {
    const { id } = await context.params;
    const rows = await sql`DELETE FROM treatments WHERE id=${Number(id)} RETURNING id`;
    if (!rows.length) return NextResponse.json({ error: 'Treatment tidak ditemukan.' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) { console.error(error); return NextResponse.json({ error: 'Treatment tidak bisa dihapus. Periksa apakah sudah digunakan dalam booking.' }, { status: 409 }); }
}

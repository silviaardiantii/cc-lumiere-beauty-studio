import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';
type Context = { params: Promise<{ id: string }> };
export async function PUT(request: Request, context: Context) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const allowed = ['Menunggu', 'Dikonfirmasi', 'Selesai', 'Dibatalkan'];
    if (body.status && !allowed.includes(body.status)) return NextResponse.json({ error: 'Status tidak valid.' }, { status: 400 });
    const rows = await sql`UPDATE bookings SET customer_name=COALESCE(${body.customer_name ?? null}, customer_name), phone=COALESCE(${body.phone ?? null}, phone), booking_date=COALESCE(${body.booking_date ?? null}, booking_date), booking_time=COALESCE(${body.booking_time ?? null}, booking_time), notes=COALESCE(${body.notes ?? null}, notes), status=COALESCE(${body.status ?? null}, status) WHERE id=${Number(id)} RETURNING *`;
    if (!rows.length) return NextResponse.json({ error: 'Booking tidak ditemukan.' }, { status: 404 });
    return NextResponse.json(rows[0]);
  } catch (error) { console.error(error); return NextResponse.json({ error: 'Gagal memperbarui booking.' }, { status: 500 }); }
}
export async function DELETE(_: Request, context: Context) {
  try {
    const { id } = await context.params;
    const rows = await sql`DELETE FROM bookings WHERE id=${Number(id)} RETURNING id`;
    if (!rows.length) return NextResponse.json({ error: 'Booking tidak ditemukan.' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) { console.error(error); return NextResponse.json({ error: 'Gagal menghapus booking.' }, { status: 500 }); }
}

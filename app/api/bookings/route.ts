import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function GET() {
  try {
    const rows = await sql`SELECT b.id, b.customer_name, b.phone, b.booking_date, b.booking_time, b.notes, b.status, b.created_at, t.name AS treatment_name, t.price AS treatment_price, t.duration AS treatment_duration FROM bookings b JOIN treatments t ON t.id=b.treatment_id ORDER BY b.booking_date DESC, b.booking_time DESC, b.id DESC`;
    return NextResponse.json(rows);
  } catch (error) { console.error(error); return NextResponse.json({ error: 'Gagal mengambil riwayat booking.' }, { status: 500 }); }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customer_name, phone, treatment_id, booking_date, booking_time, notes } = body;
    if (!customer_name?.trim() || !phone?.trim() || !treatment_id || !booking_date || !booking_time) return NextResponse.json({ error: 'Lengkapi nama, nomor WhatsApp, treatment, tanggal, dan jam.' }, { status: 400 });
    const existing = await sql`SELECT id FROM bookings WHERE booking_date=${booking_date} AND booking_time=${booking_time} AND status <> 'Dibatalkan'`;
    if (existing.length) return NextResponse.json({ error: 'Jam tersebut sudah dipesan. Silakan pilih jam lain.' }, { status: 409 });
    const rows = await sql`INSERT INTO bookings (customer_name, phone, treatment_id, booking_date, booking_time, notes) VALUES (${customer_name.trim()}, ${phone.trim()}, ${Number(treatment_id)}, ${booking_date}, ${booking_time}, ${notes || ''}) RETURNING *`;
    return NextResponse.json(rows[0], { status: 201 });
  } catch (error) { console.error(error); return NextResponse.json({ error: 'Booking gagal dibuat. Pastikan treatment tersedia.' }, { status: 500 }); }
}

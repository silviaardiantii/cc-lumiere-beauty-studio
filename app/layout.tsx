import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Lumière Beauty Studio | Salon & Treatment', description: 'Booking treatment salon dengan mudah di Lumière Beauty Studio.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="id"><body>{children}</body></html>; }

import type { Metadata, Viewport } from 'next';
import { Rye, Lora } from 'next/font/google';
import './globals.css';

const rye = Rye({ subsets: ['latin'], weight: '400', variable: '--font-rye', display: 'swap' });
const lora = Lora({ subsets: ['latin'], variable: '--font-lora', display: 'swap' });
export const metadata: Metadata = { title: 'Jürgens Musik-Saloon', description: 'Platten, CDs & Archiv', manifest: '/manifest.json', appleWebApp: { capable: true, title: 'Musik-Saloon', statusBarStyle: 'black-translucent' } };
export const viewport: Viewport = { themeColor: '#1C120C', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="de"><body className={`${rye.variable} ${lora.variable}`}>{children}</body></html>; }

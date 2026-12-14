import { NextRequest, NextResponse } from 'next/server';

const BASE = 'https://api.discogs.com';
function headers() { const token = process.env.DISCOGS_TOKEN; if (!token) throw new Error('DISCOGS_TOKEN ist nicht gesetzt.'); return { 'User-Agent': 'JuergensMusikSaloon/1.0', Authorization: `Discogs token=${token}` }; }
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q')?.trim(); const barcode = req.nextUrl.searchParams.get('barcode')?.trim();
  if (!q && !barcode) return NextResponse.json({ results: [] });
  try { const params = new URLSearchParams({ type: 'release', per_page: '20' }); if (barcode) params.set('barcode', barcode); else params.set('q', q!);
    const response = await fetch(`${BASE}/database/search?${params}`, { headers: headers(), next: { revalidate: 3600 } });
    if (!response.ok) return NextResponse.json({ error: `Discogs antwortete mit ${response.status}.` }, { status: 502 });
    const data = await response.json(); return NextResponse.json({ results: data.results ?? [] });
  } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : 'Discogs-Suche fehlgeschlagen.' }, { status: 500 }); }
}

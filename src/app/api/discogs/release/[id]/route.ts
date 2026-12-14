import { NextResponse } from 'next/server';
export async function GET(_: Request, { params }: { params: { id: string } }) {
  const token = process.env.DISCOGS_TOKEN; if (!token) return NextResponse.json({ error: 'DISCOGS_TOKEN ist nicht gesetzt.' }, { status: 500 });
  const response = await fetch(`https://api.discogs.com/releases/${encodeURIComponent(params.id)}`, { headers: { 'User-Agent': 'JuergensMusikSaloon/1.0', Authorization: `Discogs token=${token}` }, next: { revalidate: 3600 } });
  if (!response.ok) return NextResponse.json({ error: `Discogs antwortete mit ${response.status}.` }, { status: 502 });
  const d = await response.json();
  return NextResponse.json({ id:d.id,title:d.title,year:d.year ?? null,artists:d.artists ?? [],labels:d.labels ?? [],catno:d.labels?.[0]?.catno ?? null,images:d.images ?? [],tracklist:(d.tracklist ?? []).map((t: {position?:string,title?:string,duration?:string})=>({position:t.position ?? '',title:t.title ?? '',duration:t.duration ?? ''})),identifiers:d.identifiers ?? [],formats:d.formats ?? [] });
}

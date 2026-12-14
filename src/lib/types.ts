export type Track = { position: string; title: string; duration: string };
export type RecordItem = {
  id: string; created_at?: string; barcode: string | null; format: 'Vinyl' | 'CD';
  title: string; artist: string; year: number | null; label: string | null; catno: string | null;
  cover_url: string | null; tracklist: Track[]; storage_location: string; loaned_to: string | null; notes: string | null;
};
export type DiscogsResult = { id: number; title: string; year?: number; country?: string; label?: string[]; catno?: string; cover_image?: string; thumb?: string; format?: string[]; barcode?: string[]; resource_url?: string };

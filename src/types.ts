export interface Show {
  id: number;
  poster: string | null;
  city: string;
  address: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  ticketUrl: string | null;
  note: string;
}

export interface Video {
  id: number;
  title: string;
  poster: string | null;
  embedUrl: string;
  publishedAt: string | null;
}

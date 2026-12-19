import type { Show, Video } from './types';
import { mockShows, mockVideos } from './mocks';

const BASE = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`API ${res.status}`);
  return res.json() as Promise<T>;
}

// Без VITE_API_URL работаем на мок-данных, пока бекенд не подключён.
export const useMocks = !BASE;

export const getShows = (): Promise<Show[]> => (useMocks ? Promise.resolve(mockShows) : get<Show[]>('/api/public/shows'));
export const getVideos = (): Promise<Video[]> => (useMocks ? Promise.resolve(mockVideos) : get<Video[]>('/api/public/videos'));

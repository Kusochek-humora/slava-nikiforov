import type { Show, Video } from './types';

// Мок-афиша (пока нет реальных данных из админки)
const MOCK_POSTER = `${import.meta.env.BASE_URL}mock/poster.jpg`;

const poster = (..._args: string[]): string => MOCK_POSTER;

export const mockShows: Show[] = [
  { id: 1, poster: poster('АЛМАТЫ', 'СОЛЬНИК', '#0091a6', '#ffffff'), city: 'Алматы', address: 'HM Lounge Bar, Жамбыла, 133', date: '2027-01-04', time: '20:00', ticketUrl: 'https://example.com/tickets/1', note: '' },
  { id: 2, poster: poster('АКТОБЕ', 'СОЛЬНИК', '#ffffff', '#0091a6'), city: 'Актобе', address: 'Sova lounge bar, 12 микрорайон, 38б', date: '2027-01-06', time: '20:30', ticketUrl: 'https://example.com/tickets/2', note: '' },
  { id: 3, poster: null, city: 'Атырау', address: 'Smoky lounge bar, ул. Сапара Карымсакова, 4Б', date: '2027-01-07', time: '19:00', ticketUrl: 'https://example.com/tickets/3', note: 'Осталось мало билетов' },
  { id: 4, poster: poster('АКТАУ', 'СОЛЬНИК', '#676868', '#ffffff'), city: 'Актау', address: 'Black Thai, 4 мкр., 73', date: '2027-01-08', time: '20:00', ticketUrl: null, note: 'Sold out' },
  { id: 5, poster: poster('УРАЛЬСК', 'ДВА СЕТА', '#0091a6', '#ffffff'), city: 'Уральск', address: 'Daysi Lounge & Terrace, ул. Тәуелсіздік, 10/1', date: '2027-01-09', time: '19:30', ticketUrl: 'https://example.com/tickets/5', note: 'Второй сет в 22:00' },
  { id: 6, poster: poster('АСТАНА', 'СОЛЬНИК', '#ffffff', '#0091a6'), city: 'Астана', address: 'Взлётный, пр. Кабанбай батыра, 34', date: '2027-01-15', time: '20:00', ticketUrl: 'https://example.com/tickets/6', note: '' },
  { id: 7, poster: poster('КАРАГАНДА', 'СОЛЬНИК', '#0091a6', '#ffffff'), city: 'Караганда', address: 'Ресторан Old Money, ул. Таттимбета, 10/8', date: '2027-01-16', time: '19:30', ticketUrl: 'https://example.com/tickets/7', note: '' },
  { id: 8, poster: null, city: 'Бишкек', address: 'Театр Dance Hall', date: '2027-04-28', time: '18:30', ticketUrl: 'https://example.com/tickets/8', note: '' },
];

// Видео взяты из кода старого сайта (data-youtubeid)
const yt = (id: string) => `https://www.youtube.com/embed/${id}`;

export const mockVideos: Video[] = [
  { id: 1, title: 'Как команда Кимура Шоу снимала музыкальный клип', poster: null, embedUrl: yt('UKVgJM2-zWA'), publishedAt: null },
  { id: 2, title: 'Слава Никифоров — Мы худшее поколение', poster: null, embedUrl: yt('H8wceXXzIEY'), publishedAt: null },
  { id: 3, title: 'Слава Никифоров — стендап монолог 2024', poster: null, embedUrl: yt('N4rRbeCEsGQ'), publishedAt: null },
  { id: 4, title: 'Видео', poster: null, embedUrl: yt('MrpEUAXEocE'), publishedAt: null },
];

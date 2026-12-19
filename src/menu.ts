export interface MenuItem {
  href: string;
  label: string;
  accent?: boolean;
}

export const menu: MenuItem[] = [
  { href: '#contacts', label: 'связаться' },
  { href: '#contacts', label: 'пригласить' },
  { href: '#shows', label: 'Ближайшие туры' },
  { href: '#shows', label: 'билеты' },
  { href: '#videos', label: 'ютуб', accent: true },
];

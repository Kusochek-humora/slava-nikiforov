// date приходит как YYYY-MM-DD без часового пояса — добавляем T00:00:00, чтобы день не «ехал».
export const formatDate = (d: string): string =>
  new Date(`${d}T00:00:00`).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });

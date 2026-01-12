export const today = () => new Date().toISOString().slice(0, 10);

export const isYesterday = (date: string, today: string) => {
  const d1 = new Date(date);
  const d2 = new Date(today);
  const diff = (d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24);
  return diff === 1;
};

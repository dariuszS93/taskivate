export const today = () => new Date().toISOString().slice(0, 10);

export const isYesterday = (date: string, today: string) => {
  const d = new Date(date);
  const t = new Date(today);
  t.setDate(t.getDate() - 1);

  return d.toISOString().split('T')[0] === t.toISOString().split('T')[0];
};

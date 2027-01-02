export function formatDateWithDots(date: string) {
  if (date === '') {
    return false;
  }
  const [year, month, day] = date.split('-');
  return `${year}.${month}.${day}`;
};
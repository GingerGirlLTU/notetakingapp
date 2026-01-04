// Date formatting utilities

/**
 * Format date for timestamp in notes (dd.MM.yyyy — HH:mm)
 * Example: "03.03.2026 — 14:32"
 */
export function formatDateStamp(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  
  return `${day}.${month}.${year} — ${hours}:${minutes}`;
}

/**
 * Format date for display (medium date + short time)
 * Example: "3 мар 2026, 14:32"
 */
export function formatDisplayDate(date: Date): string {
  return new Intl.DateTimeFormat('ru-RU', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(date);
}

/**
 * Check if a string is a date stamp line
 */
export function isDateStampLine(line: string): boolean {
  // Check if line matches pattern: dd.MM.yyyy — HH:mm
  const dateStampPattern = /^\d{2}\.\d{2}\.\d{4} — \d{2}:\d{2}$/;
  return dateStampPattern.test(line.trim());
}


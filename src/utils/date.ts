const timeFormatter = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

export function formatTime(timestamp: number): string {
  return timeFormatter.format(timestamp);
}

import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

function getIstTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })
      .format(new Date())
      .toUpperCase();
  } catch {
    return 'IST';
  }
}

export function LiveClock() {
  const [time, setTime] = useState(getIstTime);

  useEffect(() => {
    const id = window.setInterval(() => setTime(getIstTime()), 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--ink)] bg-white px-3 py-1 text-xs font-extrabold tabular-nums text-[var(--ink)] pop-shadow-sm">
      <Clock className="h-3.5 w-3.5 text-[var(--cobalt)]" aria-hidden="true" />
      <span>Hapur · {time}</span>
    </span>
  );
}

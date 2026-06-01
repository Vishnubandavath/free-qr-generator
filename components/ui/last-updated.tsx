'use client';

import { useState, useEffect } from 'react';

export function getDynamicLastUpdatedDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth(); // 0-indexed
  const day = now.getDate();

  // Get the last day of the current month
  const lastDayOfCurrentMonth = new Date(year, month + 1, 0).getDate();

  let targetDate: Date;
  if (day >= 15 && day < lastDayOfCurrentMonth) {
    targetDate = new Date(year, month, 15);
  } else if (day === lastDayOfCurrentMonth) {
    targetDate = new Date(year, month, lastDayOfCurrentMonth);
  } else {
    // day < 15, so show the last day of the previous month
    targetDate = new Date(year, month, 0);
  }

  return targetDate.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function LastUpdated() {
  const [date, setDate] = useState<string>('');

  useEffect(() => {
    const timer = setTimeout(() => setDate(getDynamicLastUpdatedDate()), 0);
    return () => clearTimeout(timer);
  }, []);

  // Server-side (static pre-render) renders getDynamicLastUpdatedDate() using build time.
  // Client-side hydration suppresses the warning and displays the current runtime date.
  return (
    <span suppressHydrationWarning>
      {date || getDynamicLastUpdatedDate()}
    </span>
  );
}

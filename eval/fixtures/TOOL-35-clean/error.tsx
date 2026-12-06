// app/dashboard/error.tsx —— 正例：第一条语句就是 'use client'
'use client';

export default function Error({ reset }: { reset: () => void }) {
  return <button onClick={reset}>重试</button>;
}

// app/dashboard/error.tsx —— 反例：错误边界文件漏了 'use client'
export default function Error({ reset }: { reset: () => void }) {
  return <button onClick={reset}>重试</button>;
}

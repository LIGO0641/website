'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * 数字滚动组件：元素进入视口时，数值从 0 平滑滚动到目标值。
 * 支持「前缀 + 数字 + 后缀」格式（如 "23,252 m"、"30+"），纯文本（如 "ISO"）原样显示。
 */
export default function StatCounter({ value, duration = 1600 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<string>(value);
  const started = useRef(false);

  useEffect(() => {
    const match = value.match(/^([^\d]*)([\d,]+)(.*)$/);
    // 不含数字（如 "ISO"）：静态显示，无需动画
    if (!match) {
      setDisplay(value);
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const target = parseInt(numStr.replace(/,/g, ''), 10);
    if (Number.isNaN(target)) {
      setDisplay(value);
      return;
    }
    const useComma = numStr.includes(',');

    const el = ref.current;
    if (!el) return;

    const format = (n: number) => {
      const s = useComma ? n.toLocaleString('en-US') : String(n);
      return prefix + s + suffix;
    };

    let raf = 0;
    const step = (startTs: number) => (ts: number) => {
      const p = Math.min((ts - startTs) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      const current = Math.round(target * eased);
      setDisplay(format(current));
      if (p < 1) raf = requestAnimationFrame(step(startTs));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          setDisplay(format(0));
          raf = requestAnimationFrame((ts) => step(ts)(ts));
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <span ref={ref} aria-label={value}>
      {display}
    </span>
  );
}

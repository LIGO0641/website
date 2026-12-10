'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type CarouselProduct = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
};

/** 首页 Hero 产品轮播：产品自动轮播（悬停暂停），左右箭头 + 圆点指示器。 */
export default function HeroCarousel({ products }: { products: CarouselProduct[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = products.length;

  const go = useCallback(
    (next: number) => {
      if (count === 0) return;
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (paused || count <= 1) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), 3000);
    return () => clearInterval(timer);
  }, [paused, count]);

  if (count === 0) return null;

  const hasImages = products.some((p) => p.image);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div
        className={`relative ${
          hasImages ? 'h-[520px] md:h-[480px] lg:h-[520px]' : 'h-[300px] md:h-[320px]'
        }`}
      >
        {products.map((p, i) => (
          <div
            key={p.slug}
            aria-hidden={i !== index}
            className={`absolute inset-0 grid items-center gap-6 transition-opacity duration-700 ${
              p.image ? 'md:grid-cols-2' : ''
            } ${i === index ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          >
            <div className={p.image ? '' : 'mx-auto max-w-2xl text-center'}>
              <h2 className="text-2xl font-extrabold leading-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)] sm:text-3xl lg:text-4xl">
                {p.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] sm:text-base">
                {p.tagline}
              </p>
              <div className={`mt-6 flex flex-wrap gap-3 ${p.image ? '' : 'justify-center'}`}>
                <Button asChild><Link href={`/products/${p.slug}`}>View Details</Link></Button>
                <Button asChild variant="secondary"><Link href="/inquiry">Get a Quote</Link></Button>
              </div>
            </div>
            {p.image && (
              <div className="overflow-hidden rounded-lg bg-white/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-52 w-full object-cover sm:h-64 md:h-80 lg:h-96"
                  width={800}
                  height={600}
                />
              </div>
            )}
          </div>
        ))}

        <button
          type="button"
          aria-label="Previous product"
          onClick={() => go(index - 1)}
          className="absolute left-0 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/25 sm:block"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Next product"
          onClick={() => go(index + 1)}
          className="absolute right-0 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/25 sm:block"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-5 flex justify-center gap-2">
        {products.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            aria-label={`Show ${p.name}`}
            aria-current={i === index}
            onClick={() => go(i)}
            className={`h-2.5 w-2.5 rounded-full transition-colors ${
              i === index ? 'bg-white' : 'bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

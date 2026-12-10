'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import type { NavItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import MobileNav from './MobileNav';

type HeaderClientProps = {
  logoText: string;
  companyName: string;
  nav: NavItem[];
  grouped: { category: { slug: string; name: string }; products: { slug: string; name: string; tagline: string }[] }[];
};

/**
 * 顶部导航（客户端）：首页未滚动时透明悬浮在深色 Hero 上（白色文字）；
 * 滚动后或其他页面恢复白底深字（bg-paper/95 + 模糊），保证任何场景可读。
 * 数据由服务端 Header 组件取好传入。
 */
export default function HeaderClient({ logoText, companyName, nav, grouped }: HeaderClientProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === '/';
  const solid = scrolled || !isHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkCls = solid
    ? 'rounded px-3 py-2 text-sm font-medium text-ink hover:bg-brand-tint hover:text-brand'
    : 'rounded px-3 py-2 text-sm font-medium text-white/90 hover:bg-white/10 hover:text-white';

  return (
    <header
      className={`sticky top-0 z-40 transition-colors ${
        solid ? 'border-b border-line bg-paper/95 backdrop-blur' : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2" aria-label={`${companyName} home`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand text-sm font-black text-white">
            {logoText.slice(0, 1)}
          </span>
          <span
            className={`text-base font-extrabold uppercase tracking-wide ${
              solid ? 'text-ink' : 'text-white'
            }`}
          >
            {logoText}
          </span>
        </Link>

        {/* 桌面端导航 */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {nav.map((item) =>
            item.dropdown ? (
              <div key={item.href} className="group relative">
                <Link href={item.href} className={`flex items-center gap-1 ${linkCls}`}>
                  {item.label}
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </Link>
                {/* 产品下拉：分类 → 产品（与询盘表单、产品页同源，Admin 改产品后自动更新） */}
                <div className="invisible absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                  <div className="card overflow-hidden p-2 shadow-lg">
                    {grouped.map(({ category, products }) => (
                      <div key={category.slug} className="mb-1 last:mb-0">
                        <p className="px-3 pb-1 pt-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          {category.name}
                        </p>
                        {products.map((p) => (
                          <Link
                            key={p.slug}
                            href={`/products/${p.slug}`}
                            className="block rounded px-3 py-2 text-sm text-ink hover:bg-brand-tint hover:text-brand"
                          >
                            {p.name}
                            <span className="block truncate text-xs text-muted-foreground">{p.tagline}</span>
                          </Link>
                        ))}
                      </div>
                    ))}
                    <Link
                      href="/products"
                      className="mt-1 block rounded bg-brand-tint px-3 py-2 text-center text-sm font-semibold text-brand"
                    >
                      View All Products →
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} className={linkCls}>
                {item.label}
              </Link>
            ),
          )}
          <Button asChild size="sm" className="ml-3">
            <Link href="/inquiry">Get a Quote</Link>
          </Button>
        </nav>

        {/* 移动端菜单（客户端组件，Sheet 侧边抽屉） */}
        <MobileNav
          nav={nav.filter((n) => !n.dropdown)}
          grouped={grouped.map(({ category, products }) => ({
            name: category.name,
            products: products.map((p) => ({ name: p.name, href: `/products/${p.slug}` })),
          }))}
          dark={!solid}
        />
      </div>
    </header>
  );
}

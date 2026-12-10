import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import StatCounter from '@/components/StatCounter';
import { Button } from '@/components/ui/button';
import {
  getBanners, getHomeBlocks, getProducts,
  getCases, getNews,
} from '@/lib/content';

/** 首页：Hero 产品轮播 → 信任数据条 → 产品区 → 企业优势 → 案例 → 新闻 → CTA。 */
export default async function HomePage() {
  const [banners, homeBlocks, products, cases, news] = await Promise.all([
    getBanners(), getHomeBlocks(), getProducts(), getCases(), getNews(),
  ]);
  const stats = homeBlocks.trustStats;
  const exportStat = stats.find((s) => /export/i.test(s.label));
  const advantages = homeBlocks.advantages;
  const hero = banners[0];
  const secondary = banners[1];
  if (!hero) return null;

  return (
    <>
      {/* Hero Banner：徽标 + 大写两行标题 + 右侧双按钮 + 底部产品导航条
          版式参考行业站，配色/组件沿用本站品牌蓝体系（-mt-16 让图片延伸到透明导航栏后面） */}
      <section className="relative -mt-16 flex min-h-[calc(100vh-0px)] flex-col bg-brand-dark">
        {hero.image && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={hero.image}
              alt=""
              aria-hidden
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* 黑色蒙版：40% 透明度，提升导航与标题可读性 */}
            <div className="absolute inset-0 bg-black/40" />
          </>
        )}

        <div className="relative flex flex-1 flex-col justify-center pb-8 pt-64 md:pt-72">
          <div className="container-x">
            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto]">
              <div>
                <span className="inline-flex items-center rounded border border-white/35 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
                  Metal Products Manufacturer
                </span>
                <h1 className="mt-7 text-3xl font-extrabold uppercase leading-[1.08] text-white sm:text-4xl lg:text-5xl xl:text-6xl">
                  {hero.title}
                </h1>
                <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
                  {hero.subtitle}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:w-64 lg:flex-col">
                <Button
                  asChild
                  size="lg"
                  className="justify-between px-7 text-xs font-bold uppercase tracking-widest"
                >
                  <Link href="/products">
                    Explore Products <span aria-hidden>›</span>
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="justify-between border-white/45 bg-transparent px-7 text-xs font-bold uppercase tracking-widest text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href="/inquiry">
                    Get a Quote <span aria-hidden>›</span>
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {/* 底部产品导航条 */}
          <div className="container-x mt-14">
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-5">
              <div className="flex flex-wrap items-center gap-x-10 gap-y-2 text-sm text-white/85">
                {products.slice(0, 4).map((p) => (
                  <Link key={p.slug} href={`/products/${p.slug}`} className="hover:text-white">
                    {p.name}
                  </Link>
                ))}
              </div>
              <span className="text-sm font-bold text-white">
                {exportStat?.value ?? '30+'} Countries
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 信任数据条 */}
      {stats.length > 0 && (
        <section className="border-b border-line bg-brand-tint">
          <div className="container-x grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-extrabold text-brand">
                  <StatCounter value={stat.value} />
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 核心产品 */}
      <section className="container-x py-16">
        <div className="mb-8 text-center">
          <p className="section-eyebrow">Our Products</p>
          <h2 className="section-title">Core Products</h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground">
            Direct sourcing from China's wire mesh hub — stable quality, custom specs and OEM support.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button asChild variant="outline"><Link href="/products">View All Products</Link></Button>
        </div>
      </section>

      {/* 企业优势：图片带无缝连排（占位待换真图）+ 悬停文字上浮 */}
      {advantages.length > 0 && (
        <section className="bg-brand-tint py-16">
          <div className="container-x">
            <div className="mb-8 text-center">
              <p className="section-eyebrow">Why Choose Us</p>
              <h2 className="section-title">Our Advantages</h2>
            </div>
            <div className="grid grid-cols-2 overflow-hidden rounded-lg lg:grid-cols-4">
              {advantages.map((adv, i) => (
                <div key={adv.title} className="group bg-white">
                  {/* 图片占位：四张紧贴无缝，后续替换为真实图 */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-neutral-700 via-neutral-800 to-neutral-900">
                    <span className="absolute inset-0 flex items-center justify-center text-5xl font-black tracking-tight text-white/20">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  {/* 文字区：悬停整体上浮 */}
                  <div className="px-5 pb-6 pt-6">
                    <div className="transition-transform duration-300 ease-out group-hover:-translate-y-2">
                      <h3 className="text-base font-bold text-ink">{adv.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{adv.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 第二 Banner（工厂实力） */}
      {secondary && (
        <section className="container-x py-16">
          <div className="card grid items-center gap-8 overflow-hidden md:grid-cols-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={secondary.image}
              alt={secondary.title}
              className="h-full w-full object-cover"
              width={800} height={500}
            />
            <div className="p-8 md:pr-12">
              <h2 className="text-2xl font-bold text-ink">{secondary.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{secondary.subtitle}</p>
              <Button asChild variant="outline" className="mt-6"><Link href={secondary.ctaHref || '/about'}>{secondary.ctaText || 'Learn More'}</Link></Button>
            </div>
          </div>
        </section>
      )}

      {/* 客户案例 */}
      <section className="container-x pb-16">
        <div className="mb-8 text-center">
          <p className="section-eyebrow">Case Studies</p>
          <h2 className="section-title">What We Delivered</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {cases.slice(0, 2).map((c) => (
            <Link key={c.slug} href={`/cases/${c.slug}`} className="card group overflow-hidden hover:shadow-lg">
              <div className="aspect-[16/8] overflow-hidden bg-accent">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.image} alt={c.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <p className="text-xs text-muted-foreground">{c.date}</p>
                <h3 className="mt-1 text-base font-bold text-ink group-hover:text-brand">{c.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{c.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 新闻 */}
      <section className="container-x pb-16">
        <div className="mb-8 text-center">
          <p className="section-eyebrow">News</p>
          <h2 className="section-title">Latest News</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {news.slice(0, 3).map((n) => (
            <Link key={n.slug} href={`/news/${n.slug}`} className="card group p-6 hover:shadow-lg">
              <p className="text-xs text-muted-foreground">{n.date}</p>
              <h3 className="mt-1 text-base font-bold text-ink group-hover:text-brand">{n.title}</h3>
              <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{n.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA 询盘带 */}
      <section className="bg-brand py-14 text-center text-white">
        <div className="container-x">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Ready to Start Your Project?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/85">
            Send us your requirements — specifications, quantity and destination port — and get a
            competitive quotation within 24 hours.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-8">
            <Link href="/inquiry">Get a Free Quotation</Link>
          </Button>
        </div>
      </section>
    </>
  );
}

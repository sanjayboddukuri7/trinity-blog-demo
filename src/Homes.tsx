import { useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight, Clock, MapPin } from 'lucide-react';
import { fmtDate, readMins, type Blog, type Post } from './blogs';
import { Cover } from './Cover';
import { reducedMotion } from './trinity/kit';

/* Each blog gets its own front page: hero + post layout. */

const link = (b: Blog, p: Post) => `#/${b.slug}/post/${p.slug}`;
const rise = (i: number) => ({ initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.8, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] as const } });

function Words({ text, className = '', accent = -1 }: { text: string; className?: string; accent?: number }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.06em]" aria-hidden>
          <motion.span className={'inline-block ' + (accent >= 0 && i >= accent ? 'italic text-accent' : '')} initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] }}>{w}&nbsp;</motion.span>
        </span>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ heroes */

export function Hero({ blog, featured }: { blog: Blog; featured: Post }) {
  if (blog.slug === 'food') return <FoodHero blog={blog} p={featured} />;
  if (blog.slug === 'travel') return <TravelHero blog={blog} p={featured} />;
  if (blog.slug === 'tech') return <TechHero blog={blog} p={featured} />;
  return <NestHero blog={blog} p={featured} />;
}

function FoodHero({ blog, p }: { blog: Blog; p: Post }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reducedMotion() ? '0%' : '18%']);
  const r = useTransform(scrollYProgress, [0, 1], [0, reducedMotion() ? 0 : 25]);
  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="wrap pt-12 sm:pt-16 pb-16 grid lg:grid-cols-[1fr_1.05fr] gap-10 items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-accent font-semibold">{blog.tagline}</p>
          <h1 className="mt-5 font-display text-[50px] sm:text-[80px] leading-[0.95] font-semibold"><Words text="Cook it once, and it works." accent={3} /></h1>
          <p className="mt-6 text-lg text-muted max-w-md">Every recipe here is tested three times in a small Kochi kitchen, with grams, cups and the smell to look for.</p>
          <a href={link(blog, p)} className="mt-10 group block rounded-3xl bg-card border border-line p-5 max-w-md hover:shadow-xl transition-shadow">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-accent">This week · {p.category}</span>
            <span className="mt-2 block font-display text-2xl font-semibold leading-snug">{p.title}</span>
            <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold">Get the recipe <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
          </a>
        </div>
        <motion.div style={{ y }} className="relative">
          <motion.div style={{ rotate: r }} className="aspect-square rounded-full overflow-hidden shadow-[0_40px_80px_-30px_rgba(120,40,10,0.5)] border-[10px] border-card">
            <Cover cover={p.cover} title={p.title} w={1000} eager className="w-full h-full" />
          </motion.div>
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.8, type: 'spring' }} className="absolute -left-2 bottom-10 rounded-full bg-accent text-on-accent w-28 h-28 grid place-items-center text-center font-display text-lg leading-tight">tested<br />3×</motion.span>
        </motion.div>
      </div>
    </section>
  );
}

function TravelHero({ blog, p }: { blog: Blog; p: Post }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, reducedMotion() ? 1.05 : 1.3]);
  const o = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  return (
    <section ref={ref} className="relative h-[86vh] min-h-[520px] overflow-hidden text-white">
      <motion.div style={{ scale }} className="absolute inset-0"><Cover cover={p.cover} title={p.title} w={1800} eager className="w-full h-full" /></motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" />
      <motion.div style={{ opacity: o }} className="relative wrap h-full flex flex-col justify-end pb-16">
        <span className="inline-flex items-center gap-2 text-sm"><MapPin className="w-4 h-4" /> {blog.tagline}</span>
        <h1 className="mt-4 font-display text-[44px] sm:text-[84px] leading-[0.98] max-w-4xl"><Words text={p.title} /></h1>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <a href={link(blog, p)} className="h-12 px-6 rounded-full bg-white text-black font-semibold inline-flex items-center gap-2">Read the guide <ArrowUpRight className="w-4 h-4" /></a>
          <span className="text-sm text-white/80">{fmtDate(p.date)} · {readMins(p)} min read · by {blog.author.name}</span>
        </div>
      </motion.div>
    </section>
  );
}

function TechHero({ blog, p }: { blog: Blog; p: Post }) {
  const cmd = 'npx byte-sized --latest';
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="absolute inset-0 opacity-[0.25] bg-[radial-gradient(var(--line)_1px,transparent_1px)] bg-[size:20px_20px]" aria-hidden />
      <div className="wrap relative pt-14 sm:pt-20 pb-16 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        <div>
          <p className="font-mono text-sm text-accent">// {blog.tagline}</p>
          <h1 className="mt-5 font-display text-[48px] sm:text-[76px] leading-[0.95] font-bold tracking-tight"><Words text="Short tutorials. Real code. Copy and ship." accent={3} /></h1>
          <p className="mt-6 text-lg text-muted max-w-lg">One practical post a week on Git, CSS, JavaScript and performance, written by {blog.author.name}.</p>
        </div>
        <motion.a href={link(blog, p)} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="group block rounded-xl border border-line bg-card overflow-hidden font-mono text-sm shadow-[0_30px_80px_-30px_rgba(167,139,250,0.35)]">
          <div className="h-9 px-4 flex items-center gap-2 border-b border-line text-muted"><span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" /><span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" /><span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" /><span className="ml-2 text-xs">latest.md</span></div>
          <div className="p-5 space-y-2">
            <div><span className="text-accent">$</span> <motion.span initial={{ width: 0 }} animate={{ width: `${cmd.length}ch` }} transition={{ duration: 1.2, delay: 0.6, ease: 'linear' }} className="inline-block overflow-hidden whitespace-nowrap align-bottom">{cmd}</motion.span></div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="space-y-2">
              <div className="text-muted">→ {p.category} · {readMins(p)} min</div>
              <div className="font-display text-2xl font-bold leading-snug group-hover:text-accent transition-colors">{p.title}</div>
              <div className="text-muted">{p.excerpt}</div>
              <div className="text-accent">read --now ↵</div>
            </motion.div>
          </div>
        </motion.a>
      </div>
    </section>
  );
}

function NestHero({ blog, p }: { blog: Blog; p: Post }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const clip = useTransform(scrollYProgress, [0, 0.6], reducedMotion() ? ['inset(0% 0% 0% 0% round 999px 999px 0 0)', 'inset(0% 0% 0% 0% round 999px 999px 0 0)'] : ['inset(0% 8% 0% 8% round 999px 999px 0 0)', 'inset(0% 0% 0% 0% round 40px 40px 0 0)']);
  return (
    <section ref={ref} className="wrap pt-12 sm:pt-16 pb-10">
      <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-12 items-end">
        <div className="pb-6">
          <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">The Journal · {blog.name}</p>
          <h1 className="mt-5 font-display text-[50px] sm:text-[78px] leading-[0.98]"><Words text="Ideas for a home that feels right." accent={5} /></h1>
          <p className="mt-6 text-lg text-muted max-w-md">Design tips, colour and lighting guides and real project stories from our Bengaluru studio.</p>
          <a href={link(blog, p)} className="mt-8 group inline-flex items-center gap-3 border-b border-fg pb-1 font-semibold">Read: {p.title} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></a>
        </div>
        <motion.div style={{ clipPath: clip }} className="h-[420px] sm:h-[540px] overflow-hidden">
          <Cover cover={p.cover} title={p.title} w={1200} eager className="w-full h-full" />
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ post lists */

export function List({ blog, list }: { blog: Blog; list: Post[] }) {
  if (blog.slug === 'food') return <FoodList blog={blog} list={list} />;
  if (blog.slug === 'travel') return <TravelList blog={blog} list={list} />;
  if (blog.slug === 'tech') return <TechList blog={blog} list={list} />;
  return <NestList blog={blog} list={list} />;
}

function FoodList({ blog, list }: { blog: Blog; list: Post[] }) {
  return (
    <div className="mt-8 space-y-6">
      {list.map((p, i) => (
        <motion.a key={p.slug} href={link(blog, p)} {...rise(i)} className={'group grid md:grid-cols-2 gap-6 md:gap-12 items-center rounded-[32px] p-4 md:p-6 hover:bg-card transition-colors ' + (i % 2 ? 'md:[&>*:first-child]:order-2' : '')}>
          <div className="aspect-[4/3] rounded-[24px] overflow-hidden"><Cover cover={p.cover} title={p.title} w={900} className="w-full h-full group-hover:scale-105 transition-transform duration-[1.2s]" /></div>
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{p.category}</span>
            <h3 className="mt-3 font-display text-3xl sm:text-4xl font-semibold leading-tight">{p.title}</h3>
            <p className="mt-3 text-lg text-muted">{p.excerpt}</p>
            <div className="mt-5 flex items-center gap-4 text-sm text-muted"><span className="inline-flex items-center gap-1"><Clock className="w-4 h-4" /> {readMins(p)} min</span><span>{fmtDate(p.date)}</span></div>
          </div>
        </motion.a>
      ))}
    </div>
  );
}

function Postcard({ blog, p, i }: { blog: Blog; p: Post; i: number }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });
  return (
    <motion.a href={link(blog, p)} {...rise(i)} style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      onPointerMove={e => { if (reducedMotion()) return; const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 10); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10); }}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}
      className={'group relative block overflow-hidden rounded-[20px] text-white ' + (i % 3 === 0 ? 'sm:row-span-2 aspect-[3/4] sm:aspect-auto' : 'aspect-[4/3]')}>
      <Cover cover={p.cover} title={p.title} w={900} className="absolute inset-0 w-full h-full group-hover:scale-110 transition-transform duration-[1.4s]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
      <div className="absolute left-5 right-5 bottom-5">
        <span className="text-[11px] uppercase tracking-[0.2em] text-white/80">{p.category} · {readMins(p)} min</span>
        <h3 className="mt-1 font-display text-2xl sm:text-3xl leading-tight">{p.title}</h3>
      </div>
    </motion.a>
  );
}

function TravelList({ blog, list }: { blog: Blog; list: Post[] }) {
  return <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 sm:auto-rows-[260px] gap-4">{list.map((p, i) => <Postcard key={p.slug} blog={blog} p={p} i={i} />)}</div>;
}

function TechList({ blog, list }: { blog: Blog; list: Post[] }) {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <ul className="mt-8 border-t border-line font-mono">
      {list.map((p, i) => (
        <motion.li key={p.slug} {...rise(i)} onMouseEnter={() => setHover(p.slug)} onMouseLeave={() => setHover(null)}>
          <a href={link(blog, p)} className="group grid grid-cols-[6.5rem_1fr_auto] sm:grid-cols-[8rem_7rem_1fr_6rem_1.5rem] gap-4 items-center py-5 border-b border-line">
            <span className="text-xs text-muted">{p.date}</span>
            <span className="hidden sm:inline-flex w-fit rounded-md border border-line px-2 py-0.5 text-xs text-accent">{p.category}</span>
            <span className="font-sans">
              <span className="block text-lg sm:text-xl font-semibold group-hover:text-accent transition-colors">{p.title}</span>
              <motion.span className="block text-sm text-muted overflow-hidden" animate={{ height: hover === p.slug ? 'auto' : 0, opacity: hover === p.slug ? 1 : 0 }} initial={false}>{p.excerpt}</motion.span>
            </span>
            <span className="hidden sm:block text-xs text-muted text-right">{readMins(p)} min</span>
            <ArrowRight className="w-4 h-4 text-muted group-hover:text-accent group-hover:translate-x-1 transition-all" />
          </a>
        </motion.li>
      ))}
    </ul>
  );
}

function NestList({ blog, list }: { blog: Blog; list: Post[] }) {
  return (
    <div className="mt-8 grid md:grid-cols-12 gap-x-6 gap-y-14">
      {list.map((p, i) => (
        <motion.a key={p.slug} href={link(blog, p)} {...rise(i)} className={'group block ' + (i % 3 === 0 ? 'md:col-span-7' : i % 3 === 1 ? 'md:col-span-5 md:mt-24' : 'md:col-span-6 md:col-start-4')}>
          <div className={'overflow-hidden ' + (i % 3 === 1 ? 'aspect-[4/5] rounded-t-full' : 'aspect-[16/11] rounded-[4px]')}><Cover cover={p.cover} title={p.title} w={900} className="w-full h-full group-hover:scale-105 transition-transform duration-[1.2s]" /></div>
          <div className="mt-5 flex items-baseline justify-between gap-4 text-xs uppercase tracking-[0.2em] text-muted"><span className="text-accent">{p.category}</span><span>{fmtDate(p.date)}</span></div>
          <h3 className="mt-2 font-display text-3xl leading-tight">{p.title}</h3>
          <p className="mt-2 text-muted">{p.excerpt}</p>
        </motion.a>
      ))}
    </div>
  );
}

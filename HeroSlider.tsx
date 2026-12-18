import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Art } from '../assets/Art';
import { useDb } from '../hooks/useDb';
import type { Banner } from '../types';

const themes = { green: 'from-brand-dark to-brand', dark: 'from-slate-900 to-emerald-800', orange: 'from-orange-700 to-amber-500' };

function Slide({ b }: { b: Banner }) {
  const body = b.image ? (
    <img src={b.image} alt={b.title} className="h-full w-full object-cover" />
  ) : (
    <div className={`flex h-full items-center gap-2 bg-gradient-to-br ${themes[b.theme]} p-4 text-white`}>
      <div className="min-w-0 flex-1">
        <span className="rounded bg-white/20 px-2 py-0.5 text-xs font-bold">{b.badge}</span>
        <p className="mt-2 text-xl font-bold leading-tight sm:text-3xl">{b.title}</p>
        <p className="mt-1 text-xs opacity-90 sm:text-sm">{b.subtitle}</p>
      </div>
      <Art kind={b.theme === 'orange' ? 'blocks' : b.theme === 'dark' ? 'sale' : 'diamonds'} className="h-24 w-24 shrink-0 rounded-full sm:h-36 sm:w-36" />
    </div>
  );
  return <Link to={b.link || '/'} className="block h-full w-full shrink-0">{body}</Link>;
}

export function HeroSlider() {
  const { banners } = useDb();
  const [index, setIndex] = useState(0);
  const count = banners.length;
  const current = count ? index % count : 0;

  useEffect(() => {
    if (count < 2) return;
    const t = setTimeout(() => setIndex(current + 1), 4000);
    return () => clearTimeout(t);
  }, [current, count]);

  if (!count) return null;
  return (
    <div className="mt-3">
      <div className="aspect-[2.3/1] max-h-72 w-full overflow-hidden rounded-xl">
        <div className="flex h-full transition-transform duration-500" style={{ transform: `translateX(-${current * 100}%)` }}>
          {banners.map((b) => <Slide key={b.id} b={b} />)}
        </div>
      </div>
      <div className="mt-2 flex justify-center gap-2">
        {banners.map((b, i) => (
          <button key={b.id} aria-label={`স্লাইড ${i + 1}`} onClick={() => setIndex(i)} className="cursor-pointer py-2">
            <span className={`block h-1.5 w-6 rounded ${i === current ? 'bg-ink' : 'bg-slate-300'}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

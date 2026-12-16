import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useI18n } from '../lib/i18n.jsx';
import { carPhotos } from '../lib/cars.js';
import { CarDrawing, Tag } from './CarCard.jsx';
import { ChevronLeft, ExpandIcon, CloseIcon } from './Icons.jsx';

const roundBtn = 'grid place-items-center rounded-full bg-white/[.92] text-ink shadow-[0_2px_8px_rgba(0,0,0,.12)] transition-[opacity,background-color] duration-200 hover:bg-white';

/* Photo viewer: the photo big in the centre of the screen (Esc, arrows, swipe, click outside to close) */
function Lightbox({ photos, index, setIndex, alt, onClose }) {
  const { t, rtl } = useI18n();
  const [show, setShow] = useState(false);
  const root = useRef(null), closeBtn = useRef(null), startX = useRef(null), swiped = useRef(false);
  const n = photos.length;
  const step = d => setIndex(i => (i + d + n) % n);

  useEffect(() => {
    const prevFocus = document.activeElement;
    document.documentElement.classList.add('no-scroll');
    requestAnimationFrame(() => setShow(true));
    closeBtn.current?.focus();
    const onKey = e => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') step(rtl ? 1 : -1);
      else if (e.key === 'ArrowRight') step(rtl ? -1 : 1);
      else if (e.key === 'Tab') {                              // keep focus inside
        const f = [...root.current.querySelectorAll('button')];
        const i = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    };
    addEventListener('keydown', onKey);
    return () => {
      removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('no-scroll');
      prevFocus?.focus?.();
    };
  }, []);   // eslint-disable-line react-hooks/exhaustive-deps

  const lbBtn = 'absolute size-11 grid place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2';
  return createPortal(
    <div ref={root} role="dialog" aria-modal="true" aria-label={alt}
      onPointerDown={e => { startX.current = e.clientX; swiped.current = false; }}
      onPointerUp={e => {
        if (startX.current === null || n < 2) return;
        const dx = e.clientX - startX.current; startX.current = null;
        if (Math.abs(dx) < 50) return;
        swiped.current = true;
        step((dx < 0) !== rtl ? 1 : -1);
      }}
      onClick={e => {
        if (swiped.current) { swiped.current = false; return; }        // end of a swipe is not a click
        if (!e.target.closest('img,button')) onClose();                 // click on the dark backdrop
      }}
      className={`fixed inset-0 z-[2000] grid place-items-center px-3 pt-16 pb-[84px] md:px-[88px] md:py-[72px] bg-ink/[.92] transition-opacity duration-200 ${show ? 'opacity-100' : 'opacity-0'}`}>
      <button ref={closeBtn} type="button" onClick={onClose} aria-label={t('pd.close')} className={`${lbBtn} top-4 end-4`}><CloseIcon /></button>
      {n > 1 && <>
        <button type="button" onClick={() => step(-1)} aria-label={t('pd.prevp')} className={`${lbBtn} start-5 bottom-4 md:bottom-auto md:top-1/2 md:-mt-[22px]`}><ChevronLeft size={18} sw={1.8} className="rtl:-scale-x-100" /></button>
        <button type="button" onClick={() => step(1)} aria-label={t('pd.nextp')} className={`${lbBtn} end-5 bottom-4 md:bottom-auto md:top-1/2 md:-mt-[22px]`}><ChevronLeft size={18} sw={1.8} className="-scale-x-100 rtl:scale-x-100" /></button>
        <div dir="ltr" aria-live="polite" className="absolute bottom-7 md:bottom-6 left-1/2 -translate-x-1/2 text-sm text-white/75">{index + 1} / {n}</div>
      </>}
      <figure className={`m-0 max-w-[min(1200px,100%)] touch-pan-y transition-transform duration-[250ms] ease-out-soft ${show ? 'scale-100' : 'scale-[.96]'}`}>
        <img src={photos[index]} alt={alt} draggable="false" className="block max-w-full max-h-[calc(100vh-160px)] md:max-h-[calc(100vh-150px)] w-auto h-auto rounded-[10px] select-none" />
      </figure>
    </div>,
    document.body
  );
}

/* Main photo + square thumbnails (a slider when they don't all fit) + lightbox */
export default function Gallery({ car }) {
  const { t, rtl } = useI18n();
  const photos = carPhotos(car);
  const n = photos.length;
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const strip = useRef(null);
  const [scroll, setScroll] = useState({ scrollable: false, atStart: true, atEnd: true });

  // reset when moving to another car
  useEffect(() => { setIndex(0); }, [car]);

  // which slider arrows/fades to show
  useEffect(() => {
    const el = strip.current; if (!el) return;
    const sync = () => {
      const max = el.scrollWidth - el.clientWidth, pos = Math.abs(el.scrollLeft);   // scrollLeft < 0 in RTL
      setScroll({ scrollable: max > 2, atStart: pos <= 2, atEnd: pos >= max - 2 });
    };
    sync();
    el.addEventListener('scroll', sync, { passive: true });
    const ro = new ResizeObserver(sync); ro.observe(el);
    return () => { el.removeEventListener('scroll', sync); ro.disconnect(); };
  }, [n]);

  // keep the active thumbnail visible inside the slider (without scrolling the page)
  useEffect(() => {
    const el = strip.current, th = el?.querySelector(`[data-i="${index}"]`);
    if (!el || !th) return;
    const s = el.getBoundingClientRect(), r = th.getBoundingClientRect();
    if (r.left < s.left) el.scrollBy({ left: r.left - s.left - 8, behavior: 'smooth' });
    else if (r.right > s.right) el.scrollBy({ left: r.right - s.right + 8, behavior: 'smooth' });
  }, [index]);

  if (!n) return (
    <div className="relative aspect-[1000/746] rounded-[10px] overflow-hidden grid place-items-center bg-[radial-gradient(120%_90%_at_50%_15%,#fbfbfb_0%,#eee_60%,#e4e4e4_100%)]">
      <Tag car={car} /><CarDrawing car={car} className="w-4/5 h-auto" />
    </div>
  );

  const go = d => setIndex(i => (i + d + n) % n);
  const scrollStrip = d => strip.current.scrollBy({ left: d * (rtl ? -1 : 1) * strip.current.clientWidth * 0.8, behavior: 'smooth' });
  const fade = !scroll.scrollable ? '' : scroll.atStart && scroll.atEnd ? '' : scroll.atStart ? 'fade-end' : scroll.atEnd ? 'fade-start' : 'fade-both';
  const alt = t('pd.alt', car.name);

  return (
    <div className="flex flex-col gap-3 min-w-0">
      <div className="group relative aspect-[1000/746] rounded-[10px] overflow-hidden bg-surface">
        <button type="button" onClick={() => setLightbox(true)} aria-label={t('pd.zoom')} className="block size-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-ink focus-visible:-outline-offset-2">
          <img key={photos[index]} src={photos[index]} alt={alt} className="size-full object-cover animate-settle-fast" />
          <span aria-hidden="true" className={`${roundBtn} absolute top-3 end-3 size-9 opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 [@media(hover:none)]:opacity-100 [@media(hover:none)]:scale-100`}><ExpandIcon /></span>
        </button>
        <Tag car={car} />
        {n > 1 && <>
          <button type="button" onClick={() => go(-1)} aria-label={t('pd.prevp')} className={`${roundBtn} absolute top-1/2 -mt-5 start-3 size-10 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100`}><ChevronLeft size={18} sw={1.8} className="rtl:-scale-x-100" /></button>
          <button type="button" onClick={() => go(1)} aria-label={t('pd.nextp')} className={`${roundBtn} absolute top-1/2 -mt-5 end-3 size-10 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100`}><ChevronLeft size={18} sw={1.8} className="-scale-x-100 rtl:scale-x-100" /></button>
          <span dir="ltr" aria-hidden="true" className="absolute bottom-3 end-3 px-2.5 py-[3px] rounded-full bg-ink/70 text-white text-[12.5px] pointer-events-none">{index + 1} / {n}</span>
        </>}
      </div>

      {n > 1 && (
        <div className="relative [--to-end:right] [--to-start:left] rtl:[--to-end:left] rtl:[--to-start:right]">
          {scroll.scrollable && [[-1, 'start-[-6px]', scroll.atStart, t('pd.prevp')], [1, 'end-[-6px]', scroll.atEnd, t('pd.nextp')]].map(([d, pos, hidden, label]) => (
            <button key={d} type="button" tabIndex={-1} aria-label={label} onClick={() => scrollStrip(d)}
              className={`max-md:hidden absolute top-1/2 -mt-4 ${pos} z-[1] size-8 grid place-items-center border border-line-strong rounded-full bg-white text-ink shadow-[0_2px_8px_rgba(0,0,0,.1)] transition-[opacity,background-color] hover:bg-surface ${hidden ? 'opacity-0 pointer-events-none' : ''}`}>
              <ChevronLeft className={d === 1 ? '-scale-x-100 rtl:scale-x-100' : 'rtl:-scale-x-100'} />
            </button>
          ))}
          <div ref={strip} className={`flex gap-2.5 overflow-x-auto no-scrollbar snap-x snap-proximity p-[3px] ${fade}`}>
            {photos.map((p, i) => (
              <button key={p} type="button" data-i={i} onClick={() => setIndex(i)} aria-label={t('pd.photo', i + 1, n)} aria-current={i === index}
                className={`flex-none size-[92px] md:size-[120px] aspect-square snap-start rounded-lg overflow-hidden bg-surface transition-[opacity,outline-color] duration-200 outline-offset-1 hover:opacity-100 ${i === index ? 'opacity-100 outline-2 outline-ink' : 'opacity-55 outline-1 outline-transparent'}`}>
                <img src={p} alt="" loading="lazy" className="size-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

      {lightbox && <Lightbox photos={photos} index={index} setIndex={setIndex} alt={alt} onClose={() => setLightbox(false)} />}
    </div>
  );
}

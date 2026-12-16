import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../lib/i18n.jsx';
import { chats } from '../data/chats.js';
import { SectionHead } from './ui.jsx';
import ChatShot from './ChatShot.jsx';
import { ArrowLeftLong, ArrowRightLong, DragIcon } from './Icons.jsx';

/* Reviews: phone screenshots on a curved carousel (drag with inertia, auto-drift, snap, loop) */
export default function Reviews() {
  const { lang, t } = useI18n();
  const arcRef = useRef(null);
  const cards = useRef([]);
  const api = useRef({});                  // goTo() for the arrow buttons
  const [shown, setShown] = useState(0);   // card in the centre (for the caption)

  const chatName = c => (c[lang] ? c[lang][0] : c.name);
  const chatNote = c => (c[lang] ? c[lang][1] : c.note);
  const appName = c => t(c.type === 'wa' ? 'app.wa' : 'app.ig');

  useEffect(() => {
    const arc = arcRef.current, els = cards.current, n = els.length;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const AUTO = reduce ? 0 : 0.16;   // drift speed, in cards per second
    let pos = 0, vel = 0, speed = 0, dragging = false, moved = 0;
    let startX = 0, startPos = 0, lastX = 0, lastT = 0, tween = null, hovering = false, raf = 0, nearestShown = -1;

    const metrics = () => {
      const small = innerWidth < 810;
      return { spacing: els[0].offsetWidth + (small ? 18 : 40), R: small ? 1200 : 2100 };
    };
    const wrapD = i => { let d = ((i - pos) % n + n) % n; if (d > n / 2) d -= n; return d; };

    function render(){
      const { spacing, R } = metrics();
      els.forEach((el, i) => {
        const d = wrapD(i), theta = (d * spacing) / R;
        el.style.visibility = Math.abs(d) > 4.2 ? 'hidden' : 'visible';
        el.style.transform = `translate(${R * Math.sin(theta)}px, ${R * (1 - Math.cos(theta))}px) rotate(${theta}rad)`;
        el.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
        el.style.opacity = String(Math.max(0, Math.min(1, 4.2 - Math.abs(d))));
      });
      const nearest = ((Math.round(pos) % n) + n) % n;
      if (nearest !== nearestShown) { nearestShown = nearest; setShown(nearest); }
    }

    const easeInOut = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    function goTo(target, ms = 900){
      vel = 0;
      if (reduce) { pos = target; render(); return; }
      tween = { from: pos, to: target, start: performance.now(), ms };
    }
    api.current.step = dir => goTo(Math.round(pos) + dir);

    let last = performance.now();
    function frame(now){
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const box = arc.getBoundingClientRect();
      const visible = box.bottom > 0 && box.top < innerHeight;     // only animate while on screen
      if (!dragging) {
        if (tween) {
          const k = Math.min(1, (now - tween.start) / tween.ms);
          pos = tween.from + (tween.to - tween.from) * easeInOut(k);
          if (k >= 1) tween = null;
        } else {
          speed += (((visible && !hovering) ? AUTO : 0) - speed) * Math.min(1, dt * 2.5);  // ease drift in/out
          pos += (vel + speed) * dt;
          vel *= Math.exp(-dt * 3.2);                                 // momentum fades out
          if (Math.abs(vel) < 0.001) vel = 0;
        }
        if (visible) render();
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    const down = e => {
      dragging = true; moved = 0; vel = 0; tween = null;
      startX = lastX = e.clientX; startPos = pos; lastT = performance.now();
      arc.setPointerCapture(e.pointerId);
      arc.classList.add('dragging');
    };
    const move = e => {
      if (!dragging) return;
      const { spacing } = metrics(), now = performance.now();
      moved = Math.max(moved, Math.abs(e.clientX - startX));
      pos = startPos - (e.clientX - startX) / spacing;
      const v = (-(e.clientX - lastX) / spacing) / Math.max(0.008, (now - lastT) / 1000);
      vel = vel * 0.6 + v * 0.4;
      lastX = e.clientX; lastT = now;
      render();
    };
    const up = e => {
      if (!dragging) return;
      dragging = false;
      arc.classList.remove('dragging');
      if (performance.now() - lastT > 80) vel = 0;          // held still before letting go
      vel = Math.max(-6, Math.min(6, vel));
      if (moved < 6) {                                       // a tap: bring that card to the centre
        vel = 0;
        const i = els.indexOf(e.target.closest('article'));
        if (i >= 0) goTo(pos + wrapD(i), 700);
      }
    };
    const key = e => {
      if (e.key === 'ArrowRight') goTo(Math.round(pos) + 1);
      if (e.key === 'ArrowLeft') goTo(Math.round(pos) - 1);
    };
    const enter = () => (hovering = true), leave = () => (hovering = false);
    arc.addEventListener('pointerdown', down);
    arc.addEventListener('pointermove', move);
    arc.addEventListener('pointerup', up);
    arc.addEventListener('pointercancel', up);
    arc.addEventListener('mouseenter', enter);
    arc.addEventListener('mouseleave', leave);
    arc.addEventListener('keydown', key);
    addEventListener('resize', render);
    render();
    return () => {
      cancelAnimationFrame(raf);
      arc.removeEventListener('pointerdown', down);
      arc.removeEventListener('pointermove', move);
      arc.removeEventListener('pointerup', up);
      arc.removeEventListener('pointercancel', up);
      arc.removeEventListener('mouseenter', enter);
      arc.removeEventListener('mouseleave', leave);
      arc.removeEventListener('keydown', key);
      removeEventListener('resize', render);
    };
  }, []);

  const arrow = 'size-[50px] grid place-items-center border border-line rounded-[5px] transition-colors hover:border-ink';
  const current = chats[shown];

  return (
    <section id="reviews" className="flex flex-col gap-11 md:gap-20">
      <SectionHead label={t('rev.label')} title={t('rev.h2')} text={t('rev.p')}
        actions={
          <div className="hidden md:flex gap-2.5 rtl:[direction:ltr]">
            <button className={arrow} onClick={() => api.current.step(-1)} aria-label={t('rev.prev')}><ArrowLeftLong /></button>
            <button className={arrow} onClick={() => api.current.step(1)} aria-label={t('rev.next')}><ArrowRightLong /></button>
          </div>
        } />
      {/* --s scales the phones (380×675 at 1); the carousel height follows it */}
        <div ref={arcRef} tabIndex={0} aria-roledescription="carousel" aria-label={t('rev.aria')}
          className="arc-mask relative isolate z-0 overflow-hidden [direction:ltr] cursor-grab [&.dragging]:cursor-grabbing touch-pan-y select-none
            [--s:.64] max-[360px]:[--s:.58] md:[--s:.72] xl:[--s:.8] [@media(min-width:810px)_and_(max-height:800px)]:[--s:.68]
            [--w:calc(380px*var(--s))] [--h:calc(var(--w)*16/9)] [--fade:100px] md:[--fade:130px] h-[calc(var(--h)+40px+var(--fade))]">
          {chats.map((c, i) => (
            <ChatShot key={i} ref={el => (cards.current[i] = el)} chat={c} name={chatName(c)} note={chatNote(c)}
              label={t('chat.on', chatName(c), appName(c))} />
          ))}
        </div>
      {/* caption: a sibling of the carousel, so the section gap applies before it (pulled back up by the negative margin) */}
      <div className="flex flex-col items-center gap-0.5 text-center -mt-[60px] md:-mt-[70px] min-h-[52px] px-4">
          <b className="text-lg font-medium tracking-[-.02em]" aria-live="polite">{chatName(current)}</b>
          <span className="text-[15px] text-body">{appName(current)} · {chatNote(current)}</span>
          <span className="flex justify-center items-center gap-2 text-sm text-muted mt-3.5"><DragIcon /><span className="text-[15px] text-body">{t('rev.hint')}</span></span>
      </div>
    </section>
  );
}

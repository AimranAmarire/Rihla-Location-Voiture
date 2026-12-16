import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useI18n, LOCALE } from '../lib/i18n.jsx';
import { useDismiss } from '../lib/useDismiss.js';
import { addDays, addMonths, monthStart, sameDayMonth, daysBetween, todayIso, toDate, formatDate } from '../lib/dates.js';
import { CalendarIcon, ChevronLeft } from './Icons.jsx';
import { cn } from '../lib/cn.js';

/* Two fields ("Pick-up date", "Return date") sharing one calendar popover,
   modelled on the shadcn/ui Calendar in range mode. The field being edited is highlighted. */
export default function DateRangePicker({ from, to, onChange }) {
  const { lang, t } = useI18n();
  const locale = LOCALE[lang];
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState('from');                 // which date is being picked
  const [draft, setDraft] = useState({ from, to });          // unfinished change, discarded on close
  const [view, setView] = useState(monthStart(from));        // month shown
  const [focus, setFocus] = useState(from);                  // day with keyboard focus
  const wrap = useRef(null), popRef = useRef(null), fromBtn = useRef(null), toBtn = useRef(null);
  const refs = useMemo(() => [wrap], []);
  const today = todayIso();

  const close = useCallback(refocus => {
    setOpen(false);
    if (refocus) (mode === 'to' ? toBtn : fromBtn).current?.focus();
  }, [mode]);
  useDismiss(open, refs, close);

  // move keyboard focus to the focused day after each render of the grid
  useEffect(() => { if (open) popRef.current?.querySelector(`[data-d="${focus}"]`)?.focus(); }, [open, focus, view]);

  const openFor = m => {
    if (open && mode === m) { close(); return; }
    const d = open ? draft : { from, to };
    const f = m === 'to' ? (d.to || addDays(d.from, 1)) : d.from;
    setDraft(d); setMode(m); setFocus(f); setView(monthStart(f)); setOpen(true);
  };

  const pick = d => {
    if (d < today) return;
    setFocus(d);
    if (mode === 'from') {
      // new pick-up date; keep the return date if still after it, then move on to the return date
      const next = { from: d, to: draft.to && draft.to > d ? draft.to : null };
      setDraft(next);
      if (next.to) onChange(next.from, next.to);
      setMode('to');
    } else if (d <= draft.from) {
      setDraft({ from: d, to: null });                       // before the pick-up date: new pick-up date
    } else {
      setDraft({ from: draft.from, to: d });
      onChange(draft.from, d);
      setOpen(false);
      toBtn.current?.focus();
    }
  };

  const onKey = e => {
    if (!e.target.dataset.d) return;
    const rtl = document.documentElement.dir === 'rtl';
    const wd = (toDate(focus).getDay() + 6) % 7;
    const step = { ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    let next = null;
    if (step) next = addDays(focus, step);
    else if (e.key === 'PageUp') next = sameDayMonth(focus, -1);
    else if (e.key === 'PageDown') next = sameDayMonth(focus, 1);
    else if (e.key === 'Home') next = addDays(focus, -wd);
    else if (e.key === 'End') next = addDays(focus, 6 - wd);
    if (!next) return;
    e.preventDefault();
    if (next < today) next = today;
    setFocus(next);
    setView(monthStart(next));
  };

  // ----- calendar grid (Monday first, outside days shown) -----
  const shownFrom = open ? draft.from : from, shownTo = open ? draft.to : to;
  const first = toDate(view);
  const weekdays = [...Array(7)].map((_, i) => {
    const d = new Date(2024, 0, 1 + i);                     // 1 Jan 2024 was a Monday
    if (lang === 'ar') return d.toLocaleDateString(locale, { weekday: 'narrow' });
    const s = d.toLocaleDateString(locale, { weekday: 'short' }).replace('.', '');
    return s.charAt(0).toUpperCase() + s.slice(1, 2);
  });
  const weeks = [];
  let cur = addDays(view, -((first.getDay() + 6) % 7));
  do {
    const row = [];
    for (let i = 0; i < 7; i++, cur = addDays(cur, 1)) row.push(cur);
    weeks.push(row);
  } while (cur.slice(0, 7) === view.slice(0, 7));

  const field = active =>
    `flex items-center gap-2.5 w-full h-[46px] px-3 border rounded-[5px] bg-white text-[15px] text-ink text-start transition-[border-color,box-shadow] hover:border-[#c4c4c4] focus-visible:outline-none focus-visible:border-ink ${active ? 'border-ink shadow-[0_0_0_1px_var(--color-ink)]' : 'border-line-strong'}`;
  const hint = mode === 'from' ? t('pd.pickstart') : !draft.to ? t('pd.pickend') : t('pd.days', daysBetween(draft.from, draft.to));

  return (
    <div ref={wrap} className="relative col-span-full">
      <div className="grid grid-cols-2 gap-3">
        {[['from', fromBtn, 'pd.from', shownFrom], ['to', toBtn, 'pd.until', shownTo]].map(([m, ref, label, value]) => (
          <div key={m} className="flex flex-col gap-1.5 min-w-0">
            <span className="text-[13px] text-muted" id={`dp-${m}`}>{t(label)}</span>
            <button ref={ref} type="button" onClick={() => openFor(m)} aria-haspopup="dialog" aria-expanded={open && mode === m} aria-labelledby={`dp-${m} dp-${m}-v`}
              className={field(open && mode === m)}>
              <CalendarIcon className="text-muted flex-none" />
              <span id={`dp-${m}-v`} className={`truncate ${value ? '' : 'text-muted'}`}>{value ? formatDate(value, locale) : t('pd.choose')}</span>
            </button>
          </div>
        ))}
      </div>

      {open && (
        <div ref={popRef} role="dialog" aria-label={t('pd.dates')} onKeyDown={onKey}
          className={`absolute top-[calc(100%+6px)] z-30 p-3 bg-white border border-line-strong rounded-lg shadow-[0_4px_6px_-1px_rgba(0,0,0,.1),0_2px_4px_-2px_rgba(0,0,0,.1)] origin-top animate-pop-in ${mode === 'to' ? 'end-0' : 'start-0'}`}>
          <div className="relative flex items-center justify-center h-8 mb-1.5">
            {[[-1, 'start-1', t('pd.prevm'), view <= monthStart(today)], [1, 'end-1', t('pd.nextm'), false]].map(([dir, pos, label, disabled]) => (
              <button key={dir} type="button" aria-label={label} disabled={disabled} onClick={() => setView(addMonths(view, dir))}
                className={`absolute top-0.5 ${pos} size-7 grid place-items-center border border-line-strong rounded-md bg-white opacity-50 transition-opacity hover:enabled:opacity-100 hover:enabled:bg-surface disabled:opacity-20 disabled:cursor-default`}>
                <ChevronLeft className={dir === 1 ? '-scale-x-100 rtl:scale-x-100' : 'rtl:-scale-x-100'} />
              </button>
            ))}
            <div className="text-sm font-medium tracking-[-.01em]" aria-live="polite">{first.toLocaleDateString(locale, { month: 'long', year: 'numeric' })}</div>
          </div>
          <table role="grid" className="border-separate border-spacing-x-0 border-spacing-y-0.5">
            <thead><tr>{weekdays.map((w, i) => <th key={i} scope="col" className="w-9 h-7 p-0 text-[12.8px] font-normal text-muted">{w}</th>)}</tr></thead>
            <tbody>
              {weeks.map((row, r) => (
                <tr key={r}>
                  {row.map((d, c) => {
                    const past = d < today, isStart = d === shownFrom, isEnd = d === shownTo;
                    const mid = shownFrom && shownTo && d > shownFrom && d < shownTo;
                    const band = mid || (isStart && shownTo) || isEnd;   // grey band between the two ends
                    const round = `${(isStart && shownTo) || (mid && c === 0) ? 'rounded-s-md' : ''} ${isEnd || (mid && c === 6) ? 'rounded-e-md' : ''}`;
                    return (
                      <td key={d} className={`p-0 ${band ? 'bg-surface' : ''} ${round}`}>
                        <button type="button" data-d={d} tabIndex={d === focus ? 0 : -1} onClick={() => pick(d)}
                          aria-label={toDate(d).toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                          aria-disabled={past || undefined} aria-pressed={isStart || isEnd || mid || undefined}
                          className={cn('size-9 text-sm leading-none rounded-md transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-ink focus-visible:-outline-offset-2',
                            mid && 'rounded-none hover:bg-[#e6e6e6]',
                            !isStart && !isEnd && d === today && 'bg-surface font-medium',
                            !isStart && !isEnd && !mid && d.slice(0, 7) !== view.slice(0, 7) && 'text-muted opacity-55',
                            past && 'text-muted opacity-40 cursor-default hover:bg-transparent',
                            (isStart || isEnd) && 'bg-ink text-white hover:bg-ink opacity-100')}>
                          {+d.slice(8)}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-[12.5px] leading-[1.4] text-muted text-center">{hint}</p>
        </div>
      )}
    </div>
  );
}

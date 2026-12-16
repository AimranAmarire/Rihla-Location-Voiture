import { useCallback, useMemo, useRef, useState } from 'react';
import { useI18n } from '../lib/i18n.jsx';
import { useDismiss } from '../lib/useDismiss.js';
import { sbtn } from './ui.jsx';
import { FilterIcon, SortIcon } from './Icons.jsx';

/* Two shadcn/ui-style controls for the cars page:
   - FilterPopover: Popover + ToggleGroups (category, gearbox, seats)
   - SortMenu: DropdownMenu + RadioGroup */

const panel = 'absolute top-[calc(100%+6px)] start-0 z-30 bg-white border border-line-strong rounded-lg shadow-[0_4px_6px_-1px_rgba(0,0,0,.1),0_2px_4px_-2px_rgba(0,0,0,.1)] origin-top animate-pop-in';

function usePopover() {
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null), panelRef = useRef(null);
  const refs = useMemo(() => [btnRef, panelRef], []);
  const close = useCallback(refocus => { setOpen(false); if (refocus) btnRef.current?.focus(); }, []);
  useDismiss(open, refs, close);
  return { open, setOpen, close, btnRef, panelRef };
}

// arrow keys move focus inside a group of buttons
const arrowNav = (e, selector, { horizontal = true, rtl = false } = {}) => {
  const items = [...e.currentTarget.querySelectorAll(selector)];
  const i = items.indexOf(document.activeElement);
  if (i < 0) return;
  const map = { ArrowDown: 1, ArrowUp: -1, ...(horizontal ? { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 } : {}), Home: -i, End: items.length - 1 - i };
  if (map[e.key] === undefined) return;
  e.preventDefault();
  items[(i + map[e.key] + items.length) % items.length].focus();
};

/* groups: [{ key, label, options: [{ value, label, count }] }] */
export function FilterPopover({ groups, values, onChange, active, onClear, resultCount }) {
  const { t, rtl } = useI18n();
  const { open, setOpen, close, btnRef, panelRef } = usePopover();
  const toggle = () => {
    setOpen(o => !o);
    requestAnimationFrame(() => panelRef.current?.querySelector('[aria-checked="true"]')?.focus());
  };
  return (
    <div className="relative max-md:static">
      <button ref={btnRef} type="button" onClick={toggle} aria-haspopup="dialog" aria-expanded={open}
        className={sbtn(open ? 'bg-surface' : '')}>
        <FilterIcon className="text-muted" /><span>{t('cl.filter')}</span>
        {active > 0 && <span className="inline-grid place-items-center min-w-5 h-5 px-1.5 rounded-full bg-ink text-white text-xs font-medium leading-none">{active}</span>}
      </button>
      {open && (
        <div ref={panelRef} role="dialog" aria-label={t('cl.filter')}
          onKeyDown={e => arrowNav(e, '[role="radio"]', { rtl })}
          className={`${panel} w-[360px] max-md:w-auto max-md:inset-x-0 p-4 flex flex-col gap-4`}>
          {groups.map(g => (
            <div key={g.key} className="flex flex-col gap-2">
              <div className="text-sm font-medium tracking-[-.01em]" id={`fp-${g.key}`}>{g.label}</div>
              <div role="radiogroup" aria-labelledby={`fp-${g.key}`} className="flex flex-wrap gap-1.5">
                {g.options.map(o => {
                  const on = String(values[g.key]) === String(o.value);
                  return (
                    <button key={o.value} type="button" role="radio" aria-checked={on} onClick={() => onChange(g.key, o.value)}
                      className={`inline-flex items-center gap-1.5 h-8 px-2.5 border rounded-md text-[13.5px] transition-colors focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_rgba(7,7,7,.12)] ${on ? 'bg-ink border-ink text-white' : 'bg-white border-line-strong text-ink hover:bg-surface'}`}>
                      {o.label}<small className={`text-xs ${on ? 'text-white/60' : 'text-muted'}`}>{o.count}</small>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
          <div className="flex justify-between gap-2 -mx-4 -mb-4 px-4 py-3 border-t border-line">
            <button type="button" onClick={onClear} disabled={!active} className={sbtn('border-transparent bg-transparent shadow-none hover:bg-surface')}>{t('cl.reset')}</button>
            <button type="button" onClick={() => close(true)} className={sbtn('bg-ink border-ink text-white hover:bg-[#262626]')}>{t('cl.show', resultCount)}</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* options: [{ value, label }] */
export function SortMenu({ options, value, onChange }) {
  const { t } = useI18n();
  const { open, setOpen, close, btnRef, panelRef } = usePopover();
  const current = options.find(o => o.value === value);
  const toggle = () => {
    setOpen(o => !o);
    requestAnimationFrame(() => panelRef.current?.querySelector('[aria-checked="true"]')?.focus());
  };
  return (
    <div className="relative">
      <button ref={btnRef} type="button" onClick={toggle} aria-haspopup="menu" aria-expanded={open}
        onKeyDown={e => { if (e.key === 'ArrowDown' && !open) { e.preventDefault(); toggle(); } }}
        className={sbtn(open ? 'bg-surface' : '')}>
        <SortIcon className="text-muted" /><span>{current?.label}</span>
      </button>
      {open && (
        <div ref={panelRef} role="menu" onKeyDown={e => arrowNav(e, '[role="menuitemradio"]', { horizontal: false })}
          className={`${panel} min-w-[220px] p-1`}>
          <div className="px-2 py-1.5 text-[13px] font-medium text-muted">{t('cl.sort')}</div>
          <div className="h-px -mx-1 my-1 bg-line" role="separator" />
          {options.map(o => {
            const on = o.value === value;
            return (
              <button key={o.value} type="button" role="menuitemradio" aria-checked={on} tabIndex={-1}
                onClick={() => { onChange(o.value); close(true); }}
                className={`relative flex items-center w-full py-[7px] pe-2 ps-8 rounded text-sm text-ink text-start outline-none transition-colors hover:bg-surface focus-visible:bg-surface ${on ? 'font-medium' : ''}`}>
                {on && <span className="absolute start-3 top-1/2 -mt-1 size-2 rounded-full bg-ink" aria-hidden="true" />}
                {o.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

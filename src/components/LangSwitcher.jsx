import { useCallback, useMemo, useRef, useState } from 'react';
import { useI18n } from '../lib/i18n.jsx';
import { useDismiss } from '../lib/useDismiss.js';
import { GlobeIcon, ChevronDown, CheckIcon } from './Icons.jsx';

const OPTIONS = [['en', 'English', 'EN'], ['fr', 'Français', 'FR'], ['ar', 'العربية', 'AR']];

// Globe button + dropdown. `up` opens the list above the button (used at the bottom of the phone menu).
export default function LangSwitcher({ up = false }) {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const wrap = useRef(null), btn = useRef(null), items = useRef([]);
  const refs = useMemo(() => [wrap], []);
  const close = useCallback(refocus => { setOpen(false); if (refocus) btn.current?.focus(); }, []);
  useDismiss(open, refs, close);

  const toggle = () => {
    setOpen(o => !o);
    if (!open) requestAnimationFrame(() => items.current[OPTIONS.findIndex(o => o[0] === lang)]?.focus({ preventScroll: true }));
  };
  const onKey = e => {
    if (!open || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return;
    e.preventDefault();
    const i = items.current.indexOf(document.activeElement);
    items.current[(i + (e.key === 'ArrowDown' ? 1 : -1) + OPTIONS.length) % OPTIONS.length]?.focus();
  };

  return (
    <div ref={wrap} className="relative" onKeyDown={onKey}>
      <button ref={btn} type="button" onClick={toggle} aria-haspopup="true" aria-expanded={open} aria-label={t('lang.aria')}
        className={`inline-flex items-center gap-[7px] h-9 ps-[11px] pe-2.5 rounded-[10px] border text-[13.5px] font-medium text-[#f5f5f5] transition-colors hover:border-white/45 hover:bg-white/5 ${open ? 'border-white/45 bg-white/5' : 'border-white/20'}`}>
        <GlobeIcon />
        <span>{lang.toUpperCase()}</span>
        <ChevronDown className={`opacity-60 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <div role="menu"
        className={`absolute z-10 min-w-[168px] p-[5px] rounded-xl border border-white/10 bg-[#141414] shadow-[0_16px_40px_-12px_rgba(0,0,0,.6)] transition-[opacity,transform,visibility] duration-200
          ${up ? 'bottom-[calc(100%+8px)] start-0' : 'top-[calc(100%+8px)] end-0'}
          ${open ? 'opacity-100 visible translate-y-0' : `opacity-0 invisible ${up ? 'translate-y-1' : '-translate-y-1'}`}`}>
        {OPTIONS.map(([code, name, short], i) => (
          <a key={code} ref={el => (items.current[i] = el)} role="menuitem" href={`?lang=${code}`} lang={code} hrefLang={code}
            aria-current={code === lang ? 'true' : undefined}
            onClick={e => { e.preventDefault(); setLang(code); close(true); }}
            className={`flex items-center justify-between gap-4 px-2.5 py-2 rounded-lg text-sm transition-colors hover:bg-white/[.07] hover:text-white focus-visible:bg-white/[.07] focus-visible:outline-none ${code === lang ? 'text-white' : 'text-[#d4d4d4]'}`}>
            <span>{name}</span>
            {code === lang ? <CheckIcon size={14} sw={2.2} /> : <small className="text-[11.5px] text-[#7a7a7a] tracking-[.04em]">{short}</small>}
          </a>
        ))}
      </div>
    </div>
  );
}

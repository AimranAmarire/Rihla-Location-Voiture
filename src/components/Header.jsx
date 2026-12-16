import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useI18n } from '../lib/i18n.jsx';
import { WA_URL } from '../lib/cars.js';
import { hbtn } from './ui.jsx';
import LangSwitcher from './LangSwitcher.jsx';
import { WhatsAppIcon, ChevronRight, MailIcon } from './Icons.jsx';

export function Logo({ className = '' }) {
  return (
    <span className={`logo whitespace-nowrap tracking-[-.04em] leading-none ${className}`} dir="ltr">
      rihla<span className="font-normal opacity-[.78]">LocationVoiture</span><span className="text-saffron">.</span>
    </span>
  );
}

const NAV = [
  ['/cars', 'nav.cars'],
  ['/#reviews', 'nav.reviews'],
  ['/#faq', 'nav.faq'],
];

/* Fixed header. Over the home hero it starts transparent and turns solid on scroll;
   on the other pages it is solid from the start. */
export default function Header({ overHero = false }) {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(scrollY > 40);
    update();
    addEventListener('scroll', update, { passive: true });
    return () => removeEventListener('scroll', update);
  }, []);
  // phone menu: lock the page scroll, close with Escape or when the screen gets wide
  useEffect(() => {
    document.documentElement.classList.toggle('no-scroll', open);
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    const mq = matchMedia('(min-width: 810px)');
    const onMq = e => { if (e.matches) setOpen(false); };
    addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => { removeEventListener('keydown', onKey); mq.removeEventListener('change', onMq); };
  }, [open]);

  const solid = !overHero || scrolled || open;

  return (
    <header className={`fixed top-0 inset-x-0 z-[1000] text-white border-b transition-colors duration-300 ease-site ${solid ? 'bg-ink border-white/[.08]' : 'border-transparent'}`}>
      <nav className="wrap flex items-center gap-2 md:gap-4 h-16 md:h-[68px]" aria-label={t('nav.aria')}>
        <Link to="/" className="flex-1 min-w-0 inline-flex items-center" aria-label="rihlaLocationVoiture">
          <Logo className="text-[18px] min-[361px]:text-[21px] font-semibold text-[#f5f5f5]" />
        </Link>

        <div className="hidden md:flex items-center gap-1 whitespace-nowrap">
          {NAV.map(([to, key]) => (
            <Link key={key} to={to} className="px-3 py-1.5 rounded-lg text-sm rtl:text-[15px] font-medium text-[#d4d4d4] transition-colors hover:bg-white/[.08] hover:text-white">{t(key)}</Link>
          ))}
        </div>

        <div className="flex-1 min-w-0 flex justify-end items-center gap-2">
          <div className="hidden md:block"><LangSwitcher /></div>
          <a className={hbtn('hidden md:inline-flex bg-whatsapp text-white font-semibold hover:bg-whatsapp-dark')} href={WA_URL} target="_blank" rel="noopener">
            <WhatsAppIcon /><span>WhatsApp</span>
          </a>
          <Link to="/cars" className={hbtn('bg-[#f2f2f2] text-ink hover:bg-white')}>{t('nav.book')}</Link>
          <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls="mobileMenu" aria-label={t(open ? 'nav.close' : 'nav.open')}
            className="md:hidden grid place-items-center flex-none size-9 rounded-[10px] border border-white/20">
            <i className="relative block w-4 h-2.5">
              <span className={`absolute end-0 h-[1.5px] rounded bg-[#f5f5f5] transition-all duration-300 ${open ? 'top-[4.25px] w-4 rotate-45' : 'top-0 w-4'}`} />
              <span className={`absolute end-0 h-[1.5px] rounded bg-[#f5f5f5] transition-all duration-300 ${open ? 'top-[4.25px] w-4 -rotate-45' : 'top-[8.5px] w-[11px]'}`} />
            </i>
          </button>
        </div>
      </nav>

      {/* Phone menu */}
      <div id="mobileMenu"
        className={`md:hidden fixed inset-x-0 top-16 bottom-0 flex flex-col px-4 pt-3 pb-7 bg-ink overflow-y-auto overscroll-contain transition-[opacity,transform,visibility] duration-250 ease-site ${open ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}>
        <div>
          {NAV.map(([to, key]) => (
            <Link key={key} to={to} onClick={() => setOpen(false)} className="flex items-center justify-between py-4 border-b border-white/[.08] text-2xl font-medium tracking-[-.02em]">
              <span>{t(key)}</span><ChevronRight size={18} className="text-[#8f8f8f] rtl:-scale-x-100" />
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-3.5 mt-auto pt-7 text-[15px] text-[#bdbdbd]">
          <div className="self-start"><LangSwitcher up /></div>
          <a href={WA_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-2.5">
            <WhatsAppIcon /><span>{t('cb.wa')}</span>&nbsp;· <bdi dir="ltr">+212 6 00 00 00 00</bdi>
          </a>
          <a href="mailto:hello@rihlalocationvoiture.ma" className="inline-flex items-center gap-2.5"><MailIcon />hello@rihlalocationvoiture.ma</a>
          <a className={hbtn('h-[46px] text-base bg-whatsapp text-white font-semibold hover:bg-whatsapp-dark')} href={WA_URL} target="_blank" rel="noopener">
            <WhatsAppIcon /><span>{t('foot.chat')}</span>
          </a>
        </div>
      </div>
    </header>
  );
}

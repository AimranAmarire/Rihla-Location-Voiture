import { useState } from 'react';
import { Link } from 'react-router';
import { useI18n, Html, usePageMeta } from '../lib/i18n.jsx';
import { fleet, carTypes } from '../lib/cars.js';
import { btn, h1, Label, SectionHead } from '../components/ui.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import WhatsAppFloat from '../components/WhatsAppFloat.jsx';
import CarCard from '../components/CarCard.jsx';
import Reviews from '../components/Reviews.jsx';
import FaqItem from '../components/Faq.jsx';
import { CheckIcon } from '../components/Icons.jsx';

const PREVIEW = 9;   // three full rows of three; the full list is on /cars

function Hero() {
  const { t } = useI18n();
  return (
    <section className="relative min-h-svh md:min-h-[min(100svh,1000px)] flex items-end overflow-hidden text-white bg-ink">
      <div className="absolute inset-0 after:content-[''] after:absolute after:inset-0
        after:bg-[linear-gradient(to_top,rgba(7,7,7,.85)_0%,rgba(7,7,7,.5)_40%,rgba(7,7,7,.25)_70%,rgba(7,7,7,.35)_100%)]
        md:after:bg-[linear-gradient(to_bottom,rgba(7,7,7,.55)_0,rgba(7,7,7,0)_180px),linear-gradient(90deg,rgba(7,7,7,.55)_0%,rgba(7,7,7,.25)_50%,rgba(7,7,7,.15)_100%),linear-gradient(to_top,rgba(7,7,7,.75)_0%,rgba(7,7,7,.3)_35%,rgba(7,7,7,.1)_60%)]">
        <img src="/images/cars/genesis-g80.jpg" alt={t('hero.alt')} className="size-full object-cover object-[30%_60%] md:object-[50%_70%] animate-settle" />
      </div>
      <div className="wrap relative z-[2] flex flex-col gap-6 md:gap-[30px] pt-[120px] pb-7 md:pt-[180px] md:pb-10">
        <div className="flex flex-col gap-5">
          <Label light>{t('hero.label')}</Label>
          <Html as="h1" k="hero.h1" className={`${h1} max-w-[760px]`} />
          <p className="text-base md:text-lg tracking-[-.02em] text-white/80 max-w-[460px]">{t('hero.lead')}</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <a className={btn('light', 'flex-1 md:flex-none')} href="#cars">{t('hero.cta1')}</a>
          <a className={btn('ghost', 'flex-1 md:flex-none')} href="#reviews">{t('hero.cta2')}</a>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[13px] md:flex md:flex-wrap md:gap-7 md:text-sm text-white/85">
          {['hero.as1', 'hero.as2', 'hero.as3', 'hero.as4'].map(k => (
            <span key={k} className="inline-flex items-center gap-2"><CheckIcon /><Html k={k} /></span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Fleet() {
  const { t } = useI18n();
  const [filter, setFilter] = useState('All');
  const list = filter === 'All' ? fleet.slice(0, PREVIEW) : fleet.filter(c => c.type === filter);
  const chip = on => `flex-none inline-flex items-center gap-2 px-3 md:px-3.5 py-[7px] md:py-2 border rounded-full text-sm md:text-[15px] transition-colors ${on ? 'bg-ink border-ink text-white' : 'bg-white border-line text-ink hover:border-ink'}`;
  return (
    <section id="cars" className="flex flex-col gap-11 md:gap-20">
      <SectionHead center label={t('cars.label')} title={t('cars.h2')} text={t('cars.p')} />
      <div className="wrap">
        <div role="tablist" aria-label={t('cars.filterAria')}
          className="flex gap-2 -mt-5 md:-mt-10 -mx-4 px-4 md:mx-0 md:px-0 overflow-x-auto no-scrollbar md:flex-wrap md:justify-center">
          {carTypes.map(ty => (
            <button key={ty} role="tab" type="button" aria-selected={ty === filter} onClick={() => setFilter(ty)} className={chip(ty === filter)}>
              {t('type.' + ty)}
              <small className={`text-[13px] ${ty === filter ? 'text-white/60' : 'text-muted'}`}>{ty === 'All' ? fleet.length : fleet.filter(c => c.type === ty).length}</small>
            </button>
          ))}
        </div>
      </div>
      <div className="wrap grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5" aria-live="polite">
        {list.map((c, i) => <CarCard key={c.name} car={c} index={i} />)}
      </div>
      <div className="flex justify-center -mt-3.5 md:-mt-10">
        <Link className={btn('dark')} to={filter === 'All' ? '/cars' : `/cars?type=${encodeURIComponent(filter)}`}>{t('car.more', fleet.length)}</Link>
      </div>
    </section>
  );
}

function Faq() {
  const { t } = useI18n();
  return (
    <section id="faq">
      <div className="wrap grid grid-cols-1 xl:grid-cols-[1fr_1.4fr] gap-10 xl:gap-[60px]">
        <div className="flex items-start self-start xl:sticky xl:top-[110px]">
        <div className="flex flex-col gap-2.5 max-w-[640px]">
          <Label>{t('faq.label')}</Label>
          <h2 className="text-[36px] md:text-[50px] font-medium leading-[1.3] rtl:leading-[1.45] tracking-[-.05em]">{t('faq.h2')}</h2>
          <p className="text-body text-lg tracking-[-.02em]">{t('faq.p')}</p>
        </div>
        </div>
        <div className="border-t border-line">
          {[1, 2, 3, 4, 5, 6, 7].map(n => <FaqItem key={n} defaultOpen={n === 1} question={t(`faq.q${n}`)} answer={t(`faq.a${n}`)} />)}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { t } = useI18n();
  usePageMeta(t('meta.title'), t('meta.desc'));
  return (
    <>
      <Header overHero />
      <main id="top" className="flex flex-col gap-[90px] md:gap-[110px] xl:gap-[150px] pb-[90px] md:pb-[110px] xl:pb-[150px]">
        <Hero />
        <Fleet />
        <Reviews />
        <Faq />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

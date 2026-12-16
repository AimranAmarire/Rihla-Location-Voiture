import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import { useI18n, Html, usePageMeta, LOCALE } from '../lib/i18n.jsx';
import { fleet, carBySlug, minAge, waText } from '../lib/cars.js';
import { addDays, daysBetween, formatDate, todayIso } from '../lib/dates.js';
import { btn, h2, h3, Label, SectionHead } from '../components/ui.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import CarCard, { Specs } from '../components/CarCard.jsx';
import Gallery from '../components/Gallery.jsx';
import DateRangePicker from '../components/DateRangePicker.jsx';
import { WhatsAppIcon, CheckIcon, ChevronDown } from '../components/Icons.jsx';

// Similar cars: same category first, then the closest prices
const similarTo = c => fleet.filter(x => x !== c)
  .sort((a, b) => ((b.type === c.type) - (a.type === c.type)) || (Math.abs(a.price - c.price) - Math.abs(b.price - c.price)))
  .slice(0, 3);

function Crumbs({ car }) {
  const { t } = useI18n();
  const sep = "inline-flex items-center gap-2 before:content-['/'] before:text-line-strong";
  return (
    <nav className="wrap" aria-label={t('pd.crumbs')}>
      <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
        <li className="inline-flex items-center gap-2"><Link to="/" className="hover:text-ink">{t('pd.home')}</Link></li>
        <li className={sep}><Link to="/cars" className="hover:text-ink">{t('nav.cars')}</Link></li>
        {car && <li className={sep}><span aria-current="page" dir="ltr" className="text-ink">{car.name}</span></li>}
      </ol>
    </nav>
  );
}

function Booking({ car, bookRef, href, state, setState }) {
  const { t } = useI18n();
  const n = daysBetween(state.from, state.to);
  const row = 'flex justify-between items-baseline gap-4 py-3 border-b border-line text-[15px] text-body';
  return (
    <form ref={bookRef} noValidate onSubmit={e => e.preventDefault()} className="flex flex-col gap-4 p-5 border border-line-strong rounded-[10px]">
      <h2 className="text-lg font-medium tracking-[-.02em] leading-[1.4]">{t('pd.book.h')}</h2>
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-full flex flex-col gap-1.5">
          <label htmlFor="fCity" className="text-[13px] text-muted">{t('pd.city')}</label>
          <div className="relative">
            <select id="fCity" value={state.city} onChange={e => setState(s => ({ ...s, city: +e.target.value }))}
              className="w-full h-[46px] ps-3 pe-9 appearance-none border border-line-strong rounded-[5px] bg-white text-ink text-[15px] cursor-pointer transition-colors hover:border-[#c4c4c4] focus:outline-none focus:border-ink">
              {t('cities').map((c, i) => <option key={i} value={i}>{c}</option>)}
            </select>
            <ChevronDown className="absolute end-3.5 top-1/2 -mt-1.5 pointer-events-none" />
          </div>
        </div>
        <DateRangePicker from={state.from} to={state.to} onChange={(from, to) => setState(s => ({ ...s, from, to }))} />
      </div>
      <div className="flex flex-col border-t border-line" aria-live="polite">
        <div className={`${row} text-ink font-medium`}>
          <span>{t('pd.total')}<small className="block text-[13px] font-normal text-muted">{t('pd.days', n)} × {t('money', car.price)}</small></span>
          <b className="text-lg font-medium whitespace-nowrap">{t('money', n * car.price)}</b>
        </div>
        <div className={row}>
          <span>{t('car.deposit')}<small className="block text-[13px] text-muted">{t('pd.depnote')}</small></span>
          <b className="font-medium text-ink whitespace-nowrap">{t('money', car.deposit)}</b>
        </div>
      </div>
      <a className={btn('wa', 'w-full')} href={href} target="_blank" rel="noopener"><WhatsAppIcon /><span>{t('pd.book')}</span></a>
      <p className="text-[13px] leading-normal text-muted text-center">{t('pd.nopay')}</p>
    </form>
  );
}

export default function Car() {
  const { slug } = useParams();
  const car = carBySlug(slug);
  const { lang, t } = useI18n();
  usePageMeta(car ? t('pd.title', car.name) : t('pd.nf.h') + ' | rihlaLocationVoiture', car ? t('pd.desc', car.name, t('money', car.price)) : '');

  // booking form: city + dates (tomorrow → +3 days)
  const [state, setState] = useState(() => {
    const from = addDays(todayIso(), 1);
    return { city: 0, from, to: addDays(from, 3) };
  });
  const bookRef = useRef(null);
  const [showBar, setShowBar] = useState(false);

  // phones: show the bottom booking bar once the booking box has scrolled away
  useEffect(() => {
    const el = bookRef.current; if (!el) return;
    const io = new IntersectionObserver(([en]) => setShowBar(!en.isIntersecting && en.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, [car]);

  if (!car) return (
    <>
      <Header />
      <main className="flex flex-col gap-[90px] md:gap-[150px] pb-[90px] md:pb-[150px]">
        <section className="flex flex-col gap-6 pt-[84px] md:pt-[100px]">
          <Crumbs />
          <div className="wrap"><div className="flex flex-col items-start gap-4 max-w-[640px] pt-[60px] pb-5">
            <h1 className={h2}>{t('pd.nf.h')}</h1>
            <p className="text-body text-lg">{t('pd.nf.p')}</p>
            <Link className={btn('dark')} to="/cars">{t('pd.sim.all')}</Link>
          </div></div>
        </section>
        <section><div className="wrap grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">{fleet.slice(0, 3).map((c, i) => <CarCard key={c.name} car={c} index={i} />)}</div></section>
      </main>
      <Footer />
    </>
  );

  const nice = s => formatDate(s, LOCALE[lang]);
  const href = waText(t('pd.msg', car.name, t('cities')[state.city], nice(state.from), nice(state.to), t('pd.days', daysBetween(state.from, state.to))));
  const specs = [
    ['pd.r.cat', t('type.' + car.type)], ['pd.r.seats', car.seats], ['pd.r.gear', t('gear.' + car.gear)],
    ['pd.r.fuel', t('fuel.' + car.fuel)], ['pd.r.km', t('pd.v.km')], ['pd.r.dep', t('money', car.deposit)],
    ['pd.r.age', t('pd.v.age', minAge(car))], ['pd.r.lic', t('pd.v.lic')], ['pd.r.docs', t('pd.v.docs')],
  ];

  return (
    <>
      <Header />
      <main id="top" className="flex flex-col gap-[90px] md:gap-[110px] xl:gap-[150px] pb-[90px] md:pb-[110px] xl:pb-[150px]">
        {/* Photo + booking panel */}
        <section className="flex flex-col gap-6 pt-[84px] md:pt-[100px]">
          <Crumbs car={car} />
          <div className="wrap grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-7 lg:gap-10 items-start">
            <Gallery car={car} />
            <div className="flex flex-col gap-6 lg:sticky lg:top-[92px]">
              <div className="flex flex-col gap-2">
                <Label>{t('type.' + car.type)}</Label>
                <h1 className={h2}><bdi dir="ltr">{car.name}</bdi></h1>
                <span className="text-[15px] text-body">{t('car.similar')}</span>
                <div className="flex flex-col gap-0.5 pt-1">
                  <b className="text-[28px] md:text-[32px] font-medium tracking-[-.03em] leading-[1.3]">{t('money', car.price)} <small className="text-base font-normal text-body tracking-[-.01em]">{t('car.day')}</small></b>
                  <span className="text-sm text-muted">{t('pd.daily')}</span>
                </div>
              </div>
              <Specs car={car} />
              <Booking car={car} bookRef={bookRef} href={href} state={state} setState={setState} />
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2.5">
                {['pd.inc1', 'pd.inc2', 'pd.inc3', 'pd.inc4'].map(k => (
                  <li key={k} className="flex items-start gap-2 text-sm leading-normal text-body"><CheckIcon className="mt-0.5 text-ink flex-none" /><Html k={k} /></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Details: same two-column layout as the FAQ */}
        <section id="details">
          <div className="wrap grid grid-cols-1 xl:grid-cols-[1fr_1.4fr] gap-10 xl:gap-[60px]">
            <div className="flex items-start self-start xl:sticky xl:top-[110px]">
            <div className="flex flex-col gap-2.5 max-w-[640px]">
              <Label>{t('pd.spec.label')}</Label>
              <h2 className={h2}>{t('pd.spec.h2')}</h2>
              <p className="text-body text-lg tracking-[-.02em]">{t('pd.spec.p')}</p>
            </div>
            </div>
            <dl className="border-t border-line">
              {specs.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 py-4 md:py-5 border-b border-line">
                  <dt className="text-body">{t(k)}</dt><dd className="font-medium text-end">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="flex flex-col gap-11 md:gap-20">
          <SectionHead label={t('pd.how.label')} title={t('pd.how.h2')} />
          <div className="wrap">
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-5">
              {[1, 2, 3].map(i => (
                <li key={i} className="flex flex-col gap-2.5 pt-6 border-t border-ink">
                  <span className="text-sm text-muted">{'0' + i}</span>
                  <h3 className={h3}>{t(`pd.s${i}.h`)}</h3>
                  <p className="text-body">{t(`pd.s${i}.p`)}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Similar cars */}
        <section id="similar" className="flex flex-col gap-11 md:gap-20">
          <SectionHead label={t('pd.sim.label')} title={t('pd.sim.h2')}
            actions={<Link className={btn('dark')} to="/cars">{t('pd.sim.all')}</Link>} />
          <div className="wrap grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {similarTo(car).map((c, i) => <CarCard key={c.name} car={c} index={i} />)}
          </div>
        </section>
      </main>
      <Footer className="max-md:pb-[76px]" />

      {/* Phones: price + Book button stay in reach */}
      <div className={`md:hidden fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 px-4 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] bg-white border-t border-line-strong transition-transform duration-300 ease-site ${showBar ? 'translate-y-0' : 'translate-y-full'}`}>
        <b className="text-lg font-medium whitespace-nowrap">{t('money', car.price)} <small className="text-sm font-normal text-body">{t('car.day')}</small></b>
        <a className={btn('wa', 'px-4 py-[9px] text-[15px]')} href={href} target="_blank" rel="noopener"><WhatsAppIcon /><span>{t('pd.book')}</span></a>
      </div>
    </>
  );
}

import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router';
import { useI18n, usePageMeta } from '../lib/i18n.jsx';
import { fleet, carTypes, carGears, WA_URL } from '../lib/cars.js';
import { btn, h2, h3, Label } from '../components/ui.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import WhatsAppFloat from '../components/WhatsAppFloat.jsx';
import CarCard from '../components/CarCard.jsx';
import { FilterPopover, SortMenu } from '../components/FilterSort.jsx';
import { WhatsAppIcon } from '../components/Icons.jsx';

const SEATS = [5, 7];                 // "5+ seats", "7+ seats"
const SORTS = ['rec', 'asc', 'desc'];

/* All cars. Filters and sort live in the URL so a view can be shared:
   /cars?type=SUV&gear=Automatic&seats=7&sort=asc */
export default function Cars() {
  const { t } = useI18n();
  usePageMeta(t('cl.title'), t('cl.desc'));
  const [params, setParams] = useSearchParams();

  const f = {
    type: carTypes.includes(params.get('type')) ? params.get('type') : 'All',
    gear: carGears.includes(params.get('gear')) ? params.get('gear') : '',
    seats: SEATS.includes(+params.get('seats')) ? +params.get('seats') : 0,
    sort: SORTS.includes(params.get('sort')) ? params.get('sort') : 'rec',
  };
  const update = patch => {
    const next = { ...f, ...patch };
    const p = new URLSearchParams(params);
    [['type', next.type !== 'All' && next.type], ['gear', next.gear], ['seats', next.seats || ''], ['sort', next.sort !== 'rec' && next.sort]]
      .forEach(([k, v]) => v ? p.set(k, v) : p.delete(k));
    setParams(p, { replace: true });
  };

  const match = (c, o) => (o.type === 'All' || c.type === o.type) && (!o.gear || c.gear === o.gear) && (!o.seats || c.seats >= o.seats);
  const countIf = (k, v) => fleet.filter(c => match(c, { ...f, [k]: v })).length;   // what one option would give
  const cars = useMemo(() => {
    const out = fleet.filter(c => match(c, f));
    if (f.sort === 'asc') out.sort((a, b) => a.price - b.price);
    if (f.sort === 'desc') out.sort((a, b) => b.price - a.price);
    return out;
  }, [f.type, f.gear, f.seats, f.sort]);   // eslint-disable-line react-hooks/exhaustive-deps
  const active = (f.type !== 'All') + (f.gear !== '') + (f.seats !== 0);
  const clear = () => update({ type: 'All', gear: '', seats: 0 });

  const groups = [
    { key: 'type', label: t('cl.cat'), options: carTypes.map(ty => ({ value: ty, label: t('type.' + ty), count: countIf('type', ty) })) },
    { key: 'gear', label: t('cl.gear'), options: [{ value: '', label: t('cl.any'), count: countIf('gear', '') }, ...carGears.map(g => ({ value: g, label: t('gear.' + g), count: countIf('gear', g) }))] },
    { key: 'seats', label: t('cl.seats'), options: [{ value: 0, label: t('cl.any'), count: countIf('seats', 0) }, ...SEATS.map(s => ({ value: s, label: t('cl.seatsMin', s), count: countIf('seats', s) }))] },
  ];

  return (
    <>
      <Header />
      <main id="top" className="flex flex-col gap-[90px] md:gap-[110px] xl:gap-[150px] pb-[90px] md:pb-[110px] xl:pb-[150px]">
        <section className="flex flex-col gap-7 pt-[84px] md:pt-[100px]">
          <nav className="wrap" aria-label={t('pd.crumbs')}>
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
              <li className="inline-flex items-center gap-2"><Link to="/" className="hover:text-ink">{t('pd.home')}</Link></li>
              <li className="inline-flex items-center gap-2 before:content-['/'] before:text-line-strong"><span aria-current="page" className="text-ink">{t('nav.cars')}</span></li>
            </ol>
          </nav>
          <div className="wrap">
            <div className="flex flex-col gap-2.5 max-w-[640px]">
              <Label>{t('cars.label')}</Label>
              <h1 className={h2}>{t('cl.h1')}</h1>
              <p className="text-body text-base md:text-lg tracking-[-.02em]">{t('cars.p')}</p>
            </div>
          </div>

          {/* Toolbar: Filter + Sort on the start side, result count on the end side */}
          <div className="wrap">
            <div className="relative flex justify-between items-center gap-3 pb-4 border-b border-line">
              <div className="flex gap-2">
                <FilterPopover groups={groups} values={f} active={active} resultCount={cars.length}
                  onChange={(k, v) => update({ [k]: v })} onClear={clear} />
                <SortMenu value={f.sort} onChange={sort => update({ sort })}
                  options={SORTS.map(s => ({ value: s, label: t('cl.sort.' + s) }))} />
              </div>
              <span className="text-[15px] text-body" aria-live="polite">{t('cl.count', cars.length)}</span>
            </div>
          </div>

          <div className="wrap grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {cars.length ? cars.map((c, i) => <CarCard key={c.name} car={c} index={i} />) : (
              <div className="col-span-full flex flex-col items-center gap-3 px-5 py-20 text-center border border-dashed border-line-strong rounded-[10px]">
                <h2 className={h3}>{t('cl.none.h')}</h2>
                <p className="text-body">{t('cl.none.p')}</p>
                <button type="button" className={btn('dark')} onClick={clear}>{t('cl.reset')}</button>
              </div>
            )}
          </div>
        </section>

        {/* Can't find it? */}
        <section>
          <div className="wrap">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-[30px] px-6 py-9 md:p-[60px] rounded-[10px] bg-ink text-white">
              <div className="flex flex-col gap-3 max-w-[640px]">
                <Label light>{t('cb.wa')}</Label>
                <h2 className={h2}>{t('cl.cta.h2')}</h2>
                <p className="text-muted-dark text-base md:text-lg tracking-[-.02em]">{t('cl.cta.p')}</p>
              </div>
              <a className={btn('wa')} href={WA_URL} target="_blank" rel="noopener"><WhatsAppIcon /><span>{t('foot.chat')}</span></a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

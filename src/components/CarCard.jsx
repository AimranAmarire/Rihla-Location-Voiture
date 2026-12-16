import { Link, useNavigate } from 'react-router';
import { useI18n } from '../lib/i18n.jsx';
import { carPath, carPhotos, waText } from '../lib/cars.js';
import { h3 } from './ui.jsx';
import { SeatsIcon, GearIcon, FuelIcon, ArrowRight } from './Icons.jsx';

// Side-view drawing by body type, used when a car has no photo (viewBox 0 0 300 120, ground at y=90)
const BODY = {
  hatch:   { d: 'M28 90V72c0-8 6-13 16-15l42-5c14-16 30-22 52-22h44c20 0 32 9 44 26l22 3c14 2 22 8 22 18v13z', w: 'M98 51c11-12 23-16 39-16h22v16zM166 35h18c13 0 21 6 29 16h-47z', wheels: [76, 226] },
  sedan:   { d: 'M14 90V75c0-7 5-11 14-13l52-8c16-15 34-22 58-22h34c22 0 38 8 54 23l36 4c12 2 20 7 20 17v14z', w: 'M93 53c12-11 26-16 44-16h12v16zM156 37h15c17 0 30 6 42 16h-57z', wheels: [72, 236] },
  suv:     { d: 'M18 90V66c0-9 6-14 17-15l40-4 14-18c4-5 9-7 16-7h98c8 0 13 2 18 7l22 23 24 3c12 2 19 8 19 18v17z', w: 'M96 46l12-14c2-2 4-3 7-3h35v17zM158 29h36c4 0 7 1 9 4l12 13h-57z', wheels: [74, 236] },
  van:     { d: 'M16 90V46c0-12 8-20 20-20h168c12 0 20 3 28 12l30 28c11 2 22 8 22 18v6z', w: 'M30 32h46v20H30zM84 32h50v20H84zM142 32h52v20h-52zM202 34l24 18h-24z', wheels: [70, 236] },
  pickup:  { d: 'M14 90V60c0-6 4-10 11-10h88l8-18c3-5 7-7 13-7h58c7 0 11 3 15 8l18 22 34 4c10 1 17 7 17 16v15z', w: 'M128 47l8-15c1-2 3-3 6-3h22v18zM172 29h17c4 0 6 1 8 3l12 15h-37z', wheels: [70, 238] },
  offroad: { d: 'M22 90V40c0-8 5-13 13-13h152c6 0 10 2 13 7l18 26 30 4c12 2 20 8 20 18v8z', w: 'M34 33h46v22H34zM88 33h50v22H88zM146 33h37c3 0 5 1 7 4l13 18h-57z', wheels: [72, 236] },
};
const isLight = hex => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 200; };

export function CarDrawing({ car, className = '' }) {
  const b = BODY[car.body];
  const stroke = isLight(car.color) ? { stroke: '#bdbdbd', strokeWidth: 1.2 } : {};
  return (
    <svg viewBox="0 0 300 120" role="img" aria-label={car.name} className={className}>
      <ellipse cx="152" cy="108" rx="128" ry="7" fill="#000" opacity=".12" />
      <path d={b.d} fill={car.color} {...stroke} />
      <path d={b.w} fill="#1c2733" opacity=".78" />
      {b.wheels.map(x => (
        <g key={x}><circle cx={x} cy="90" r="19" fill="#0b0b0b" /><circle cx={x} cy="90" r="11" fill="#cfd2d6" /><circle cx={x} cy="90" r="4" fill="#0b0b0b" /></g>
      ))}
    </svg>
  );
}

export const Tag = ({ car }) => {
  const { t } = useI18n();
  return <span className="absolute top-3 start-3 z-[1] pointer-events-none bg-white text-ink text-[13px] px-2.5 py-[3px] rounded-full">{t('type.' + car.type)} · {t('seats', car.seats)}</span>;
};

export function Specs({ car }) {
  const { t } = useI18n();
  const item = 'inline-flex items-center gap-[7px] text-[15px] text-body';
  return (
    <div className="flex flex-wrap gap-[15px]">
      <span className={item}><SeatsIcon />{t('seats', car.seats)}</span>
      <span className={item}><GearIcon />{t('gear.' + car.gear)}</span>
      <span className={item}><FuelIcon />{t('fuel.' + car.fuel)}</span>
    </div>
  );
}

/* Fleet card. The whole card opens the car page; "Ask on WhatsApp" goes straight to WhatsApp. */
export default function CarCard({ car, index = 0 }) {
  const { t } = useI18n();
  const navigate = useNavigate();
  const photo = carPhotos(car)[0];
  return (
    <article onClick={e => { if (!e.target.closest('a')) navigate(carPath(car)); }}
      style={{ animationDelay: `${(index % 8) * 40}ms` }}
      className="group flex flex-col rounded-[10px] overflow-hidden cursor-pointer animate-card-in">
      <div className={`relative aspect-[1.38/1] overflow-hidden ${photo ? 'bg-surface' : 'grid place-items-center bg-[radial-gradient(120%_90%_at_50%_15%,#fbfbfb_0%,#eee_60%,#e4e4e4_100%)]'}`}>
        <Tag car={car} />
        {photo
          ? <img loading="lazy" src={photo} alt={car.name} className="size-full object-cover transition-transform duration-[600ms] ease-site group-hover:scale-[1.04]" />
          : <CarDrawing car={car} className="w-[82%] h-auto transition-transform duration-[600ms] ease-site group-hover:translate-x-1.5" />}
      </div>
      <div className="flex flex-col gap-2.5 p-5 border border-t-0 border-line rounded-b-[10px]">
        <div className="flex justify-between items-baseline gap-5">
          <div>
            <h3 className={h3} dir="ltr"><Link to={carPath(car)}>{car.name}</Link></h3>
            <span className="text-[15px] text-body">{t('car.similar')}</span>
          </div>
          <span className="text-base font-medium whitespace-nowrap">{t('money', car.price)} <small className="font-normal text-body text-sm">{t('car.day')}</small></span>
        </div>
        <Specs car={car} />
        <div className="flex justify-between items-center pt-3 border-t border-line text-sm text-body">
          <span>{t('car.deposit')} <b className="font-medium text-ink">{t('money', car.deposit)}</b></span>
          <a href={waText(t('car.msg', car.name))} target="_blank" rel="noopener" className="inline-flex items-center gap-[5px] text-sm text-ink">
            {t('car.ask')} <ArrowRight className="transition-transform duration-[250ms] group-hover:translate-x-[3px] rtl:-scale-x-100 rtl:group-hover:-translate-x-[3px]" />
          </a>
        </div>
      </div>
    </article>
  );
}

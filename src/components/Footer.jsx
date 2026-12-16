import { Link } from 'react-router';
import { useI18n } from '../lib/i18n.jsx';
import { WA_URL } from '../lib/cars.js';
import { btn } from './ui.jsx';
import { Logo } from './Header.jsx';
import { WhatsAppIcon, InstagramIcon, FacebookIcon } from './Icons.jsx';

export default function Footer({ className = '' }) {
  const { t } = useI18n();
  const col = 'flex flex-col gap-2';
  const head = 'text-sm font-normal text-muted-dark';
  const link = 'text-base hover:text-white/70';
  return (
    <footer className={`bg-ink text-white overflow-hidden ${className}`}>
      <div className="wrap pt-10 md:pt-[60px] flex flex-col gap-20 md:gap-[100px] xl:gap-[120px]">
        <div className="grid grid-cols-[1fr_1fr] xl:grid-cols-[1.5fr_1fr_1fr_1fr] gap-[30px]">
          <div className="col-span-2 xl:col-span-1 flex flex-col gap-5">
            <div>
              <Link to="/"><Logo className="text-[22px] font-medium" /></Link>
              <p className="text-sm text-muted-dark max-w-[380px] mt-2">{t('foot.p')}</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <a className={btn('wa')} href={WA_URL} target="_blank" rel="noopener"><WhatsAppIcon /><span>{t('foot.chat')}</span></a>
            </div>
            <div className="flex gap-2">
              <a className="size-[22px] grid place-items-center hover:opacity-70" href="https://www.instagram.com" target="_blank" rel="noopener" aria-label="Instagram"><InstagramIcon /></a>
              <a className="size-[22px] grid place-items-center hover:opacity-70" href="https://www.facebook.com" target="_blank" rel="noopener" aria-label="Facebook"><FacebookIcon /></a>
            </div>
          </div>
          <div className={col}><h4 className={head}>{t('foot.explore')}</h4>
            <Link className={link} to="/cars">{t('nav.cars')}</Link>
            <Link className={link} to="/#reviews">{t('nav.reviews')}</Link>
            <Link className={link} to="/#faq">{t('nav.faq')}</Link>
          </div>
          <div className={col}><h4 className={head}>{t('foot.company')}</h4>
            <a className={link} href="#">{t('foot.terms')}</a>
            <a className={link} href="#">{t('foot.privacy')}</a>
            <a className={link} href="#">{t('foot.careers')}</a>
          </div>
          <div className={col}><h4 className={head}>{t('foot.touch')}</h4>
            <a className={link} href={WA_URL} dir="ltr">+212 6 00 00 00 00</a>
            <a className={link} href="mailto:hello@rihlalocationvoiture.ma">hello@rihlalocationvoiture.ma</a>
            <span className="text-sm text-muted-dark">©2026 rihlaLocationVoiture</span>
          </div>
        </div>
        <div className="wordmark [direction:ltr] text-[clamp(38px,9.2vw,175px)] font-medium tracking-[-.08em] leading-none text-wordmark whitespace-nowrap -ms-[.05em] pb-[.06em] select-none" aria-hidden="true">
          rihlaLocationVoiture<span className="text-[#4a3618]">.</span>
        </div>
      </div>
    </footer>
  );
}

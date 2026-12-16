import { useI18n } from '../lib/i18n.jsx';
import { WA_URL } from '../lib/cars.js';
import { WhatsAppIcon } from './Icons.jsx';

// Floating WhatsApp button: slides in after load; on hover the icon "rings" (the button stays still)
export default function WhatsAppFloat() {
  const { t } = useI18n();
  return (
    <a href={WA_URL} target="_blank" rel="noopener" aria-label="WhatsApp"
      className="group fixed end-5 bottom-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-whatsapp text-white font-semibold text-[15px] shadow-[0_10px_30px_-10px_rgba(0,0,0,.5)] animate-wa-in transition-[transform,background-color] duration-300 ease-out-soft hover:bg-whatsapp-dark active:scale-[.97] active:duration-100">
      <WhatsAppIcon size={22} className="group-hover:animate-wa-ring" />
      <span className="hidden md:inline">{t('foot.chat')}</span>
    </a>
  );
}

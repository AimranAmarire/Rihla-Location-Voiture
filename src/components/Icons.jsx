// Inline SVG icons used across the site (stroke icons follow currentColor)
const stroke = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' };
const Svg = ({ size = 16, sw = 1.6, children, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth={sw} aria-hidden="true" {...stroke} {...p}>{children}</svg>
);

export const WhatsAppIcon = ({ size = 18, className = '' }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);
export const GlobeIcon = p => <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" /></Svg>;
export const ChevronDown = p => <Svg size={12} sw={2} {...p}><path d="m6 9 6 6 6-6" /></Svg>;
// points to the "previous" side; mirror it with a class for "next"
export const ChevronLeft = p => <Svg sw={2} {...p}><path d="m15 18-6-6 6-6" /></Svg>;
export const ChevronRight = p => <Svg sw={1.5} {...p}><path d="M9 6l6 6-6 6" /></Svg>;
export const CheckIcon = p => <Svg {...p}><path d="M5 12l5 5L20 7" /></Svg>;
export const ArrowRight = p => <Svg size={14} sw={1.8} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>;
export const ArrowLeftLong = p => <Svg size={18} {...p}><path d="M19 12H5M11 6l-6 6 6 6" /></Svg>;
export const ArrowRightLong = p => <Svg size={18} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>;
export const DragIcon = p => <Svg {...p}><path d="M8 9l-4 3 4 3M16 9l4 3-4 3M4 12h16" /></Svg>;
export const SeatsIcon = p => <Svg sw={1.5} {...p}><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0M16 4a3 3 0 0 1 0 6M21 20a6 6 0 0 0-3-5" /></Svg>;
export const GearIcon = p => <Svg sw={1.5} {...p}><circle cx="6" cy="6" r="2" /><circle cx="12" cy="6" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="6" cy="18" r="2" /><circle cx="12" cy="18" r="2" /><path d="M6 8v8M12 8v8M18 8v4H6" /></Svg>;
export const FuelIcon = p => <Svg sw={1.5} {...p}><path d="M5 20V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v15M3 20h14M15 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3" /></Svg>;
export const CalendarIcon = p => <Svg {...p}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></Svg>;
export const ExpandIcon = p => <Svg sw={1.8} {...p}><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></Svg>;
export const CloseIcon = p => <Svg size={20} sw={1.8} {...p}><path d="M6 6l12 12M18 6 6 18" /></Svg>;
export const FilterIcon = p => <Svg sw={1.8} {...p}><path d="M3 6h18M7 12h10M10 18h4" /></Svg>;
export const SortIcon = p => <Svg sw={1.8} {...p}><path d="m3 16 4 4 4-4M7 20V4M21 8l-4-4-4 4M17 4v16" /></Svg>;
export const MailIcon = p => <Svg sw={1.5} {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></Svg>;
export const InstagramIcon = p => <Svg size={20} sw={1.5} {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" /></Svg>;
export const FacebookIcon = p => <Svg size={20} sw={1.5} {...p}><circle cx="12" cy="12" r="9" /><path d="M15 8h-1.5A2.5 2.5 0 0 0 11 10.5V21M8.5 13h5" /></Svg>;

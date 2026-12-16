import { cn } from '../lib/cn.js';

// Small building blocks shared by every page
const BTN = {
  light: 'bg-white text-ink hover:bg-[#e9e9e9]',
  dark: 'bg-ink text-white hover:bg-[#262626]',
  ghost: 'text-white border border-white/25 hover:border-white/70',
  wa: 'bg-whatsapp text-white font-semibold hover:bg-whatsapp-dark',
};
export const btn = (variant = 'dark', extra = '') =>
  cn('inline-flex items-center justify-center gap-2 px-[18px] py-[11px] rounded-[5px] text-base leading-[1.7] whitespace-nowrap transition-colors duration-200 ease-site', BTN[variant], extra);

// small header button (36px tall)
export const hbtn = (extra = '') =>
  cn('inline-flex items-center justify-center gap-2 h-9 px-3.5 rounded-[10px] text-sm rtl:text-[15px] font-medium whitespace-nowrap border border-transparent transition-colors duration-200 ease-site', extra);

// shadcn-style outline button (Filter / Sort / panel actions)
export const sbtn = (extra = '') =>
  cn('inline-flex items-center justify-center gap-2 h-9 px-3.5 rounded-md border border-line-strong bg-white text-ink text-sm font-medium whitespace-nowrap shadow-[0_1px_2px_rgba(0,0,0,.05)] transition-colors hover:bg-surface focus-visible:outline-none focus-visible:border-[#a3a3a3] focus-visible:shadow-[0_0_0_3px_rgba(7,7,7,.12)] disabled:opacity-50 disabled:cursor-default', extra);

// "• Our fleet" eyebrow label
export function Label({ children, light = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-[15px] leading-[1.6] before:content-[''] before:size-[3px] before:rounded-full before:bg-current ${light ? 'text-white' : 'text-body'} ${className}`}>
      {children}
    </span>
  );
}

export const h1 = 'text-[42px] md:text-[62px] font-medium leading-[1.15] rtl:leading-[1.35] tracking-[-.06em]';
export const h2 = 'text-[36px] md:text-[50px] font-medium leading-[1.3] rtl:leading-[1.45] tracking-[-.05em]';
export const h3 = 'text-lg font-medium leading-[1.8] tracking-[-.02em]';

// Section heading: label + title + optional paragraph (+ optional actions on the side)
export function SectionHead({ label, title, text, center = false, actions, as: Title = 'h2', className = '' }) {
  return (
    <div className={`wrap flex flex-col md:flex-row gap-6 ${center ? 'md:justify-center text-center items-center' : 'items-start md:items-end md:justify-between'} ${className}`}>
      <div className={`flex flex-col gap-2.5 max-w-[640px] ${center ? 'items-center' : ''}`}>
        <Label>{label}</Label>
        <Title className={h2}>{title}</Title>
        {text && <p className="text-body text-lg tracking-[-.02em]">{text}</p>}
      </div>
      {actions}
    </div>
  );
}

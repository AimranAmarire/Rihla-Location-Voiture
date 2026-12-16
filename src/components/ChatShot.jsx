import { forwardRef } from 'react';
import { cn } from '../lib/cn.js';

/* A phone screenshot of a WhatsApp or Instagram conversation (pure markup, no images).
   Sizes come from the CSS variables --w/--h/--s set on the carousel. */
const StatusBar = () => (
  <div className="flex justify-between items-center px-[22px] pt-3.5 pb-1.5 text-[13px] font-semibold">
    <span>9:41</span>
    <i className="flex gap-1 items-center not-italic">
      <svg width="16" height="10" viewBox="0 0 16 10"><rect x="0" y="6" width="3" height="4" rx="1" fill="currentColor" /><rect x="4.3" y="4" width="3" height="6" rx="1" fill="currentColor" /><rect x="8.6" y="2" width="3" height="8" rx="1" fill="currentColor" /><rect x="12.9" y="0" width="3" height="10" rx="1" fill="currentColor" /></svg>
      <svg width="22" height="11" viewBox="0 0 22 11"><rect x=".5" y=".5" width="18" height="10" rx="3" fill="none" stroke="currentColor" opacity=".5" /><rect x="2" y="2" width="14" height="7" rx="1.5" fill="currentColor" /><rect x="19.5" y="3.5" width="1.5" height="4" rx=".75" fill="currentColor" opacity=".5" /></svg>
    </i>
  </div>
);
const Back = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>;

const avatar = 'size-[34px] rounded-full grid place-items-center font-semibold text-[13px] flex-none bg-ink text-white';

function Thread({ chat }) {
  const wa = chat.type === 'wa';
  const bubble = 'relative max-w-[78%] px-[9px] pt-1.5 pb-[5px] break-words';
  return (
    <div className="flex-1 flex flex-col justify-end gap-[5px] px-2.5 pt-2.5 pb-3.5 overflow-hidden">
      {chat.msgs.map(([side, text, extra], i) => {
        if (side === 'day') return (
          <div key={i} className={`self-center text-[11px] px-[9px] py-[3px] rounded-[7px] my-1 ${wa ? 'bg-white text-[#54656f] shadow-[0_1px_.5px_rgba(0,0,0,.1)]' : 'text-[#8e8e8e]'}`}>{text}</div>
        );
        if (side === 'photo') return (
          <div key={i} className={`${bubble} self-end p-1 ${wa ? 'bg-[#d9fdd3] rounded-[9px]' : 'rounded-[18px] bg-gradient-to-br from-[#7a3cf0] to-[#3d6bff]'}`}>
            <div className="w-[170px] h-[110px] rounded-[7px] bg-cover bg-center mb-1" style={{ backgroundImage: `url('${text}')` }} />
          </div>
        );
        const out = side === 'out';
        if (wa) return (
          <div key={i} className={`${bubble} rounded-[9px] shadow-[0_1px_.5px_rgba(0,0,0,.13)] ${out ? 'self-end bg-[#d9fdd3]' : 'self-start bg-white'}`}>
            {text}
            <span className="float-right ms-2 mt-[5px] text-[10.5px] opacity-55 whitespace-nowrap">{extra || ''}{out && <span className="text-[#53bdeb] text-[11px] ms-0.5">✓✓</span>}</span>
          </div>
        );
        const react = extra === 'react';
        return (
          <div key={i} className={`${bubble} rounded-[18px] px-3 py-[7px] ${out ? 'self-end bg-gradient-to-br from-[#7a3cf0] to-[#3d6bff] text-white' : 'self-start bg-[#efefef]'} ${react ? 'mb-2' : ''}`}>
            {text}
            {react && <span className="absolute -bottom-[9px] right-1.5 bg-white rounded-full text-[11px] px-1 shadow-[0_1px_3px_rgba(0,0,0,.15)]">❤️</span>}
          </div>
        );
      })}
      {!wa && <div className="self-end text-[11px] text-[#8e8e8e] -mt-px">Seen</div>}
    </div>
  );
}

const ChatShot = forwardRef(function ChatShot({ chat, name, note, label }, ref) {
  const wa = chat.type === 'wa';
  return (
    <article ref={ref} role="group" aria-label={label}
      className="group/shot absolute top-[30px] left-1/2 w-[var(--w)] h-[var(--h)] ml-[calc(var(--w)/-2)] rounded-[calc(26px*var(--s))] overflow-hidden bg-white shadow-[0_20px_50px_-10px_rgba(0,0,0,.35)] will-change-transform origin-bottom cursor-pointer font-[system-ui,-apple-system,'Segoe_UI',Roboto,sans-serif] tracking-normal">
      <div className={`absolute inset-0 [zoom:var(--s)] flex flex-col text-sm leading-[1.38] ${wa ? 'bg-[#efeae2] bg-[radial-gradient(rgba(0,0,0,.035)_1px,transparent_1px)] bg-[length:14px_14px] text-[#111b21]' : 'bg-white text-black'}`}>
        <div className={wa ? 'bg-white border-b border-[#e9edef]' : 'border-b border-[#efefef]'}>
          <StatusBar />
          <div className="flex items-center gap-2.5 px-3 pt-1.5 pb-2.5">
            <Back />
            {wa
              ? <div className={avatar}>r.</div>
              : <div className="p-0.5 rounded-full bg-[conic-gradient(from_200deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5,#feda75)]"><div className={cn(avatar, 'size-8 border-2 border-white')}>r.</div></div>}
            <div className="flex flex-col leading-[1.2] min-w-0">
              <b className="text-sm font-semibold whitespace-nowrap">
                {wa ? <>rihlaLocationVoiture<span className="inline-grid place-items-center size-[13px] rounded-full bg-[#1daa61] text-white text-[8px] ms-1 align-[1px]">✓</span></> : 'rihlalocationvoiture'}
              </b>
              <small className="text-[11.5px] opacity-65">{wa ? 'online' : 'rihlaLocationVoiture · Car rental Morocco'}</small>
            </div>
          </div>
        </div>
        <Thread chat={chat} />
        {/* compose bar + home indicator */}
        <div className="relative flex items-center gap-2 px-2.5 pt-2 pb-[26px] after:content-[''] after:absolute after:bottom-2 after:left-1/2 after:w-[120px] after:h-1 after:-ml-[60px] after:rounded-full after:bg-current after:opacity-85">
          {wa ? <>
            <div className="flex-1 h-9 rounded-full flex items-center px-3.5 text-[13px] bg-white text-[#8696a0]">Message</div>
            <div className="size-[34px] rounded-full bg-[#1daa61] grid place-items-center flex-none">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-2.1A7 7 0 0 0 19 12z" /></svg>
            </div>
          </> : (
            <div className="flex-1 h-9 rounded-full flex items-center justify-between px-3.5 text-[13px] border border-[#dbdbdb] text-[#8e8e8e]"><span>Message…</span><span>🎙️ 🖼️</span></div>
          )}
        </div>
      </div>
      {/* name + note, shown on hover */}
      <div dir="auto" className="absolute inset-x-0 bottom-0 z-[5] px-5 pt-[60px] pb-5 text-white font-sans pointer-events-none bg-[radial-gradient(ellipse_120%_100%_at_50%_100%,rgba(0,0,0,.85)_0%,rgba(0,0,0,.6)_25%,rgba(0,0,0,.3)_50%,transparent_100%)] opacity-0 translate-y-5 transition-[opacity,transform] duration-300 ease-out group-hover/shot:opacity-100 group-hover/shot:translate-y-0 [.dragging_&]:opacity-0">
        <h3 className="text-lg font-semibold leading-[1.2] mb-2">{name}</h3>
        <p className="text-sm leading-[1.3] text-[#ccc]">{note}</p>
      </div>
    </article>
  );
});

export default ChatShot;

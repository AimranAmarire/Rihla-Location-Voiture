import { useRef } from 'react';

/* One FAQ row: <details> that opens/closes with a smooth height animation */
export default function FaqItem({ question, answer, defaultOpen = false }) {
  const ref = useRef(null), anim = useRef(null);

  const onClick = e => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();
    const d = ref.current, summary = d.querySelector('summary');
    const start = d.offsetHeight;
    const closing = d.open && !d.dataset.closing;
    anim.current?.cancel();
    let end;
    if (closing) {
      d.dataset.closing = '1';
      end = summary.offsetHeight + (d.offsetHeight - d.clientHeight);   // keep the bottom border
    } else {
      delete d.dataset.closing;
      d.open = true;
      end = d.offsetHeight;
    }
    anim.current = d.animate({ height: [start + 'px', end + 'px'] }, { duration: 350, easing: 'cubic-bezier(.2,.7,.2,1)' });
    anim.current.onfinish = () => {
      anim.current = null;
      if (closing) { d.open = false; delete d.dataset.closing; }
    };
  };

  return (
    <details ref={ref} open={defaultOpen} className="group overflow-hidden border-b border-line">
      <summary onClick={onClick}
        className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex justify-between items-center gap-5 py-[22px] text-base md:text-lg font-medium tracking-[-.02em]">
        <span>{question}</span>
        {/* plus that turns into a minus */}
        <span className="relative size-5 flex-none before:content-[''] before:absolute before:inset-x-[3px] before:top-[9px] before:h-[1.5px] before:bg-ink after:content-[''] after:absolute after:inset-x-[3px] after:top-[9px] after:h-[1.5px] after:bg-ink after:rotate-90 after:transition-transform after:duration-[250ms] group-open:after:rotate-0 group-data-[closing]:after:rotate-90" />
      </summary>
      <p className="pr-10 pb-6 text-body max-w-[640px]">{answer}</p>
    </details>
  );
}

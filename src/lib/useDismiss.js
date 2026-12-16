import { useEffect } from 'react';

/* Close a popover/menu when the user clicks or tabs outside of `refs`, or presses Escape.
   Same behaviour as shadcn/ui (Radix) popovers. */
export function useDismiss(open, refs, onClose) {
  useEffect(() => {
    if (!open) return;
    const outside = target => refs.every(r => !r.current || !r.current.contains(target));
    const onPointer = e => { if (outside(e.target)) onClose(false); };
    const onFocus = e => { if (outside(e.target)) onClose(false); };
    const onKey = e => { if (e.key === 'Escape') { e.preventDefault(); onClose(true); } };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('focusin', onFocus);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('focusin', onFocus);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, refs, onClose]);
}

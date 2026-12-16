import { twMerge } from 'tailwind-merge';

// Join class names; when two Tailwind classes clash (bg-white vs bg-ink), the later one wins.
export const cn = (...classes) => twMerge(classes.filter(Boolean).join(' '));

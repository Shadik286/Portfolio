import type { CSSProperties } from 'react';

/** CSS custom properties in inline styles */
export const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** Attributes for a link that opens in a new tab */
export const ext = (href?: string) => (href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {});

/** Same page (#id) and same site (/path) links stay in the tab; everything else opens a new one */
export const link = (href: string) => (/^[#/]/.test(href) ? { href } : ext(href));

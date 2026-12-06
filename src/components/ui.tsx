import { Fragment } from 'react';
import type { ReactNode } from 'react';
import { vars } from '../lib/dom';

/** Label that rolls up on hover, with an identical copy rolling in from below */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span data-t={children}>{children}</span>
    </span>
  );
}

/** Letters grouped by word so lines only break between words */
export function Letters({ text, cls }: { text: string; cls: 'ch' | 'cs' }) {
  let i = 0;
  const parts = text.split(' ');
  return (
    <>
      {parts.map((w, wi) => (
        <Fragment key={wi}>
          <span className="wd">
            {[...w].map((c, ci) => (
              <span key={ci} className={cls} style={vars({ '--i': i++ })}>
                {c}
              </span>
            ))}
          </span>
          {wi < parts.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </>
  );
}

/** Words rising out of masks; *word* is drawn in the accent colour */
export function Words({ text }: { text: string }) {
  const parts = text.split(' ');
  return (
    <>
      {parts.map((raw, i) => {
        const acc = raw.startsWith('*');
        const w = raw.replace(/\*/g, '');
        return (
          <Fragment key={i}>
            <span className="wm">
              <span className={acc ? 'w acc' : 'w'} style={vars({ '--i': i })}>
                {w}
              </span>
            </span>
            {i < parts.length - 1 ? ' ' : null}
          </Fragment>
        );
      })}
    </>
  );
}

/** Text where **word** is drawn bold */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
        part.startsWith('**') && part.endsWith('**') && part.length > 4 ? <b key={i}>{part.slice(2, -2)}</b> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}

/** Mono eyebrow that types itself in */
export function Label({ children }: { children: string }) {
  return (
    <span className="eyebrow type" style={vars({ '--n': [...children].length })}>
      {children}
    </span>
  );
}

export function SectionHead({ num, label, title, children }: { num: string; label: string; title: string; children?: ReactNode }) {
  return (
    <div className="vel head">
      <Label>{`${num} — ${label}`}</Label>
      <h2 className="h2">
        <Words text={title} />
      </h2>
      {children}
    </div>
  );
}

export function Rule() {
  return (
    <div className="wrap">
      <div className="rule" />
    </div>
  );
}

export const ArrowRight = () => (
  <svg className="ba" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const ArrowUpRight = ({ size = 18 }: { size?: number }) => (
  <svg className="go" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

export const Moon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
  </svg>
);

export const Sun = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

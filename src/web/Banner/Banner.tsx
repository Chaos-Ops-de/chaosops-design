import React, { useLayoutEffect, useRef, useState } from 'react';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';
import './Banner.css';

export type BannerType = 'info' | 'success' | 'warning' | 'error';
export type BannerVariant = 'card' | 'bar';

export interface BannerProps {
  /** Severity picks the hue, icon and live-region role. */
  type?: BannerType;
  title?: React.ReactNode;
  children: React.ReactNode;
  /**
   * `card` (default) is a rounded notice inside page content. `bar` runs
   * edge to edge at the top of the page (system notices, support mode):
   * square corners, a bottom rule and its content kept to the page width.
   * On phones a bar's text is cut to two lines with a "Mehr anzeigen" toggle,
   * so a long notice doesn't take over the screen.
   */
  variant?: BannerVariant;
  /** Buttons shown after the text (e.g. `<Button size="xs" variant="outline">`); outline buttons take the banner's hue. */
  actions?: React.ReactNode;
  /** Renders a close button; the banner otherwise stays until the state it reports changes. */
  onDismiss?: () => void;
  /** Overrides the live-region role the type picks (`alert` for warning/error, `status` otherwise). */
  role?: 'alert' | 'status';
  /** Replaces the default icon for the type. */
  icon?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

// Each type maps onto a palette hue: `--chaos-<tone>`, `-tint` and `-ink`.
const bannerConfig: Record<BannerType, { tone: string; Icon: React.FC<{ size?: number }> }> = {
  info: { tone: 'info', Icon: Info },
  success: { tone: 'green', Icon: CheckCircle2 },
  warning: { tone: 'amber', Icon: AlertTriangle },
  error: { tone: 'danger', Icon: AlertCircle },
};

/**
 * Full-width, in-flow notice for system state (e.g. a degraded server). It
 * stays until dismissed — use a Toast for transient news. Hue is never the
 * only signal: every type has its own icon and a left border.
 */
export const Banner: React.FC<BannerProps> = ({ type = 'info', variant = 'card', title, children, actions, onDismiss, role, icon, className, style }) => {
  const { tone, Icon } = bannerConfig[type];
  const urgent = type === 'error' || type === 'warning';
  const bar = variant === 'bar';
  const contentRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(false);

  // Bar only: show the toggle when the two-line cut actually hides text.
  // The cut is a CSS media rule, so this re-measures on every resize.
  useLayoutEffect(() => {
    const el = contentRef.current;
    if (!bar || !el || expanded) return;
    const measure = () => setClamped(el.scrollHeight > el.clientHeight + 1);
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [bar, expanded, children, title]);

  return (
    <div
      className={['chaos-banner', `chaos-banner--${tone}`, bar && 'chaos-banner--bar', className].filter(Boolean).join(' ')}
      style={style}
      role={role ?? (urgent ? 'alert' : 'status')}
    >
      <span className="chaos-banner__icon" aria-hidden="true">{icon ?? <Icon size={bar ? 18 : 20} />}</span>
      {bar ? (
        <div className="chaos-banner__body">
          <div ref={contentRef} className={['chaos-banner__content', expanded && 'chaos-banner__content--expanded'].filter(Boolean).join(' ')}>
            {title && <span className="chaos-banner__title">{title}</span>}
            <span className="chaos-banner__text">{children}</span>
          </div>
          {(clamped || expanded) && (
            <button type="button" className="chaos-banner__more" aria-expanded={expanded} onClick={() => setExpanded((v) => !v)}>
              {expanded ? 'Weniger anzeigen' : 'Mehr anzeigen'}
            </button>
          )}
        </div>
      ) : (
        <div className="chaos-banner__body">
          {title && <div className="chaos-banner__title">{title}</div>}
          <div className="chaos-banner__text">{children}</div>
        </div>
      )}
      {actions && <div className="chaos-banner__actions">{actions}</div>}
      {onDismiss && (
        <button type="button" className="chaos-banner__dismiss" onClick={onDismiss} aria-label="Schließen">
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
};

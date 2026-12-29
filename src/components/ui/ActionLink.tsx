import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

interface ActionLinkProps {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: 'primary' | 'secondary';
  size?: 'md' | 'sm';
  showArrow?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function ActionLink({
  children,
  to,
  href,
  variant = 'secondary',
  size = 'md',
  showArrow = false,
  ariaLabel,
  className = '',
}: ActionLinkProps) {
  const classes = [
    'btn',
    variant === 'primary' ? 'btn-primary' : 'btn-secondary',
    size === 'sm' ? 'btn-sm' : '',
    className,
  ].join(' ');

  const content = (
    <>
      {children}
      {showArrow && <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
      aria-label={ariaLabel}
    >
      {content}
    </a>
  );
}

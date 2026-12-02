import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/assetUrl';

interface AegisBrandBadgeProps {
  compact?: boolean;
  linkHome?: boolean;
}

/**
 * Displays the official AEGIS logo emblem inside an archival warm-ivory badge
 * framed to integrate cleanly onto dark poster surfaces.
 */
export function AegisBrandBadge({
  compact = false,
  linkHome = false,
}: AegisBrandBadgeProps) {
  const inner = (
    <div className="inline-flex items-center border border-copper/55 bg-obsidian/90 p-1.5 backdrop-blur-md transition-colors hover:border-copper">
      <div className="flex shrink-0 items-center justify-center rounded-[3px] border border-ink/70 bg-[#F6F5F0] px-1.5 py-0.5 shadow-sm">
        <img
          src={assetUrl('/assets/club/aegis-logo.svg')}
          alt="AEGIS Logo"
          className={compact ? 'h-4 w-auto object-contain' : 'h-5 w-auto object-contain sm:h-6'}
        />
      </div>
    </div>
  );

  if (linkHome) {
    return (
      <Link to="/" aria-label="Return to Home" className="inline-block">
        {inner}
      </Link>
    );
  }

  return inner;
}

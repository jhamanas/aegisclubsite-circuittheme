import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/assetUrl';

interface AegisBrandBadgeProps {
  compact?: boolean;
  linkHome?: boolean;
  subtitle?: string;
}

/**
 * Displays the official AEGIS Cyber Security Club emblem & wordmark inside an
 * archival warm-ivory badge framed to integrate cleanly onto dark emerald surfaces.
 */
export function AegisBrandBadge({
  compact = false,
  linkHome = false,
  subtitle = 'CYBER SECURITY CLUB · DSCE',
}: AegisBrandBadgeProps) {
  const inner = (
    <div className="inline-flex items-center gap-2.5 border border-copper/55 bg-obsidian/90 px-2 py-1.5 backdrop-blur-md transition-colors hover:border-copper">
      <div className="flex shrink-0 items-center justify-center rounded-[3px] border border-ink/70 bg-[#F6F5F0] px-1.5 py-0.5 shadow-sm">
        <img
          src={assetUrl('/assets/club/aegis-logo.svg')}
          alt="AEGIS Cyber Security Club Logo"
          className={compact ? 'h-4 w-auto object-contain' : 'h-5 w-auto object-contain sm:h-6'}
        />
      </div>
      {!compact && (
        <div className="hidden pr-1 text-left sm:block">
          <div className="text-[9px] font-medium tracking-[0.2em] text-ink uppercase">
            AEGIS MATRIX
          </div>
          <div className="text-[8px] tracking-[0.16em] text-copper uppercase">
            {subtitle}
          </div>
        </div>
      )}
    </div>
  );

  if (linkHome) {
    return (
      <Link to="/" aria-label="Return to AEGIS Main Circuit Map" className="inline-block">
        {inner}
      </Link>
    );
  }

  return inner;
}

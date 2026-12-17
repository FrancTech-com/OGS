import React from 'react';
import { useCms } from '../context/CmsContext';

interface SocialLinksProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

const FacebookIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M22 12.06C22 6.504 17.523 2 12 2S2 6.504 2 12.06c0 5.022 3.657 9.184 8.438 9.94v-7.03H7.898v-2.91h2.54V9.845c0-2.522 1.492-3.915 3.777-3.915 1.094 0 2.238.197 2.238.197v2.476h-1.26c-1.243 0-1.63.776-1.63 1.572v1.885h2.773l-.443 2.91h-2.33V22C18.343 21.244 22 17.082 22 12.06Z" />
  </svg>
);

const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .593.046.877.136V9.4a6.33 6.33 0 0 0-.877-.062A6.34 6.34 0 0 0 3.13 15.7a6.34 6.34 0 0 0 10.86 4.44 6.29 6.29 0 0 0 1.83-4.44V8.72a8.18 8.18 0 0 0 4.77 1.52V6.79a4.85 4.85 0 0 1-1-.1Z" />
  </svg>
);

export const SocialLinks: React.FC<SocialLinksProps> = ({
  variant = 'dark',
  compact = false,
}) => {
  const {
    state: { company },
  } = useCms();

  const fbUrl = company.socials?.facebook?.trim();
  const ttUrl = company.socials?.tiktok?.trim();

  if (!fbUrl && !ttUrl) return null;

  const baseClass =
    variant === 'dark'
      ? 'border border-white/20 bg-white/8 text-white hover:border-[#EAB938] hover:bg-[#EAB938] hover:text-[#081C07]'
      : 'border border-[#D0C9BC] bg-white text-[#0E310B] hover:border-[#0E310B] hover:bg-[#0E310B] hover:text-white';

  const padClass = compact ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-xs';

  return (
    <div className="flex flex-wrap items-center gap-2">
      {fbUrl && (
        <a
          href={fbUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Oyoma General Stores on Facebook"
          className={`inline-flex items-center gap-2 rounded-lg font-bold transition-colors ${baseClass} ${padClass}`}
        >
          <FacebookIcon className="h-3.5 w-3.5" />
          <span>Facebook</span>
        </a>
      )}
      {ttUrl && (
        <a
          href={ttUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Oyoma General Stores on TikTok"
          className={`inline-flex items-center gap-2 rounded-lg font-bold transition-colors ${baseClass} ${padClass}`}
        >
          <TikTokIcon className="h-3.5 w-3.5" />
          <span>TikTok</span>
        </a>
      )}
    </div>
  );
};

import { SUPPLIED_ASSETS } from '../data/gameContent';

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function DeadLagoonLogo({
  className = '',
  showWordmark = true,
  size = 'md',
}: LogoProps) {
  const imgSize =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-20 h-20 sm:w-24 sm:h-24' : 'w-11 h-11';
  const textSize =
    size === 'sm'
      ? 'text-lg tracking-[0.12em]'
      : size === 'lg'
        ? 'text-3xl tracking-[0.16em]'
        : 'text-xl tracking-[0.14em]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        className={`${imgSize} shrink-0 overflow-hidden border border-white/20 bg-[#0E1217]`}
      >
        <img
          src={SUPPLIED_ASSETS.logo}
          alt="Dead Lagoon official emblem"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </span>
      {showWordmark && (
        <span
          className={`font-display font-bold uppercase text-[#EEF3F8] whitespace-nowrap shrink-0 leading-none ${textSize}`}
        >
          DEAD <span className="text-[#38BDF8]">LAGOON</span>
        </span>
      )}
    </span>
  );
}

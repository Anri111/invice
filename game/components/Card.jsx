import { Video as LucideIcon } from 'lucide-react';

interface CardProps {
  icon: LucideIcon;
  isFlipped: boolean;
  isMatched: boolean;
  onClick: () => void;
}

export function Card({ icon: Icon, isFlipped, isMatched, onClick }: CardProps) {
  return (
    <button
      onClick={onClick}
      disabled={isFlipped || isMatched}
      className={`
        relative w-full aspect-square rounded-xl transition-all duration-500 transform
        ${isFlipped || isMatched ? 'rotate-y-180' : ''}
        ${isMatched ? 'opacity-50 scale-95' : 'hover:scale-105'}
        ${!isFlipped && !isMatched ? 'cursor-pointer' : 'cursor-default'}
      `}
      style={{
        transformStyle: 'preserve-3d',
        transform: isFlipped || isMatched ? 'rotateY(180deg)' : 'rotateY(0deg)',
      }}
    >
      <div
        className="absolute inset-0 w-full h-full rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg flex items-center justify-center"
        style={{
          backfaceVisibility: 'hidden',
        }}
      >
        <div className="w-12 h-12 bg-white/20 rounded-lg" />
      </div>

      <div
        className={`
          absolute inset-0 w-full h-full rounded-xl shadow-lg flex items-center justify-center
          ${isMatched
            ? 'bg-gradient-to-br from-green-400 to-green-600'
            : 'bg-gradient-to-br from-purple-500 to-pink-600'
          }
        `}
        style={{
          backfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)',
        }}
      >
        <Icon className="w-12 h-12 text-white" strokeWidth={2} />
      </div>
    </button>
  );
}

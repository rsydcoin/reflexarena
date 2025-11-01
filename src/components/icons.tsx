import { Circle, Square, Star, Triangle } from 'lucide-react';
import type { LucideProps } from 'lucide-react';

const defaultClassName = "h-16 w-16 md:h-24 md:w-24 text-accent transition-all";

export const GameCircle = (props: LucideProps) => (
  <Circle className={defaultClassName} fill="currentColor" {...props} />
);
export const GameSquare = (props: LucideProps) => (
  <Square className={defaultClassName} fill="currentColor" {...props} />
);
export const GameTriangle = (props: LucideProps) => (
  <Triangle className={defaultClassName} fill="currentColor" {...props} />
);
export const GameStar = (props: LucideProps) => (
  <Star className={defaultClassName} fill="currentColor" {...props} />
);

export const SymbolMap: Record<string, React.ComponentType<LucideProps>> = {
    circle: GameCircle,
    square: GameSquare,
    triangle: GameTriangle,
    star: GameStar,
};

import Image from 'next/image';

export function RecipeBookArt({ dish, label, priority = false }: { dish: string; label?: string; priority?: boolean }) {
  return (
    <Image className="recipe-book-art" src={`/pencil/${dish}.webp`} alt={label ?? ''}
      width={740} height={560} sizes={priority ? '(max-width: 660px) 90vw, 42vw' : '240px'}
      priority={priority} unoptimized />
  );
}

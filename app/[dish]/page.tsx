import { notFound } from 'next/navigation';
import { newRecipes } from '../new-recipes';
import { DishPage } from '../dish-page';

export default async function RecipeRoute({ params }: { params: Promise<{ dish: string }> }) {
  const { dish } = await params;
  if (!newRecipes.some((recipe) => recipe.slug === dish)) notFound();
  return <DishPage slug={dish} />;
}

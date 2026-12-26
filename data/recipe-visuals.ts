export function recipeVisual(slug: string, category: string) {
  if (slug === "frites-maison-dorees") return "/editorial-fries.webp";
  if (slug === "saumon-citron-herbes") return "/editorial-salmon.webp";
  if (slug === "poulet-citron-thym" || slug === "poulet-paprika-fume") return "/editorial-chicken.webp";
  if (category === "Poissons") return "/editorial-salmon.webp";
  if (category === "Légumes" || category === "Végétarien") return "/editorial-vegetables.webp";
  if (category === "Desserts") return "/book-chaussons.webp";
  return "/editorial-chicken.webp";
}

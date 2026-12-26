export type Source = { label: string; url: string };
export type Recipe = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  ingredients: string[];
  steps: string[];
  sources: Source[];
  verificationNote: string;
  minutes: number;
  ovenTemperature: number;
  coreTemperature: number | null;
  publishedAt?: string;
  illustration: "chicken" | "potato" | "fish";
  status?: "archive";
};

export const featuredRecipes: Recipe[] = [
  {
    slug: "poulet-citron-thym",
    title: "Blancs de poulet citron & thym",
    category: "Viandes",
    summary: "Un plat simple à préparer avec une cuisson à cœur contrôlée au thermomètre.",
    ingredients: ["430 g de blancs de poulet", "1 c. à café d’huile", "1 c. à café de thym", "Zeste d’un demi-citron", "Sel et poivre"],
    steps: [
      "Séchez les blancs de poulet et mélangez-les avec l’huile, le thym et le zeste de citron.",
      "Placez-les sans les superposer dans le panier. Réglez à 180 °C pour environ 18 min, puis ajustez selon l’épaisseur et le modèle.",
      "Mesurez 75 °C au centre de la partie la plus épaisse avant de servir. Salez et poivrez selon votre goût.",
    ],
    sources: [
      { label: "Philips Home · repères Airfryer", url: "https://www.home-appliances.philips/be/fr/articles/kitchen-tips/how-to-cook-chicken-in-the-airfryer" },
      { label: "FoodSafety.gov · température de la volaille", url: "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures" },
    ],
    verificationNote: "Réglages et température à cœur recoupés avec les sources indiquées. Adaptation éditoriale non testée en cuisine.",
    minutes: 18, ovenTemperature: 180, coreTemperature: 75, illustration: "chicken",
  },
  {
    slug: "frites-maison-dorees",
    title: "Frites maison dorées",
    category: "Légumes",
    summary: "La base croustillante : une seule couche, un peu d’huile et un panier secoué à mi-cuisson.",
    ingredients: ["800 g de pommes de terre", "1 c. à soupe d’huile", "Paprika doux, facultatif", "Sel après cuisson"],
    steps: [
      "Taillez les pommes de terre en bâtonnets réguliers, rincez-les puis séchez-les soigneusement.",
      "Mélangez avec l’huile. Cuisez en plusieurs fournées si besoin, autour de 180 °C pendant 18 à 25 min selon le modèle.",
      "Secouez le panier à mi-cuisson et poursuivez jusqu’à la coloration désirée. Salez au moment de servir.",
    ],
    sources: [
      { label: "Philips Home · tableau Airfryer", url: "https://www.home-appliances.philips/fr/fr/u/kitchen-appliances/airfryers" },
      { label: "Philips Home · méthode pour les frites", url: "https://www.home-appliances.philips/sg/en/articles/kitchen-tips/how-to-cook-potatoes-in-the-airfryer" },
    ],
    verificationNote: "Réglages recoupés avec le tableau du fabricant. Texture et durée varient selon le modèle ; adaptation non testée en cuisine.",
    minutes: 25, ovenTemperature: 180, coreTemperature: null, illustration: "potato",
  },
  {
    slug: "saumon-citron-herbes",
    title: "Saumon au citron & herbes",
    category: "Poissons",
    summary: "Un filet de saumon tout simple, avec une cuisson à ajuster à son épaisseur.",
    ingredients: ["300 g de filet de saumon", "1 c. à café d’huile", "1 c. à café d’herbes séchées", "Quelques gouttes de citron après cuisson"],
    steps: [
      "Épongez le filet, retirez les arêtes visibles et badigeonnez-le d’huile et d’herbes.",
      "Placez-le dans le panier sans le superposer à d’autres aliments. Réglez à 180 °C pour environ 15 min selon l’épaisseur.",
      "Vérifiez 63 °C à cœur avec un thermomètre, puis ajoutez le citron au moment de servir.",
    ],
    sources: [
      { label: "Philips Home · tableau de cuisson", url: "https://www.home-appliances.philips/fr/fr/u/kitchen-appliances/airfryers" },
      { label: "FoodSafety.gov · température du poisson", url: "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures" },
    ],
    verificationNote: "Temps indicatif et température à cœur recoupés avec les sources indiquées. Adaptation non testée en cuisine.",
    minutes: 15, ovenTemperature: 180, coreTemperature: 63, illustration: "fish",
  },
];

export function illustrationFor(category: string): Recipe["illustration"] {
  if (/poisson|saumon|mer/i.test(category)) return "fish";
  if (/pomme|légume|végét/i.test(category)) return "potato";
  return "chicken";
}

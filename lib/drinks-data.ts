export interface Drink {
  id: string
  name: string
  brand: string
  country: string
  category: "ginebras" | "rones" | "whiskies" | "vodkas"
  description: string
  abv: number
  price?: number
  image?: string
  tastingNotes?: string[]
  type?: string
  region?: string
  year?: number
}

export const drinksDatabase: Drink[] = [
  // Ginebras - España
  {
    id: "gin-001",
    name: "Gin Mare",
    brand: "Gin Mare",
    country: "España",
    category: "ginebras",
    description: "Ginebra mediterránea con botánicos únicos de la costa española",
    abv: 42.7,
    price: 28,
    tastingNotes: ["Oliva arbequina", "Tomillo", "Romero", "Albahaca"],
    type: "Mediterranean Gin",
    region: "Cataluña",
  },
  {
    id: "gin-002",
    name: "Ginebra San Miguel",
    brand: "San Miguel",
    country: "España",
    category: "ginebras",
    description: "Ginebra premium española con botánicos locales",
    abv: 40,
    price: 24,
    tastingNotes: ["Enebro", "Naranja amarga", "Cardamomo"],
    type: "London Dry Gin",
    region: "Madrid",
  },

  // Ginebras - Reino Unido
  {
    id: "gin-003",
    name: "Hendrick's",
    brand: "Hendrick's",
    country: "Reino Unido",
    category: "ginebras",
    description: "Ginebra premium con infusión de pepino y pétalos de rosa",
    abv: 41.4,
    price: 35,
    tastingNotes: ["Pepino fresco", "Pétalos de rosa", "Enebro suave"],
    type: "London Dry Gin",
    region: "Escocia",
  },
  {
    id: "gin-004",
    name: "Bombay Sapphire",
    brand: "Bombay Sapphire",
    country: "Reino Unido",
    category: "ginebras",
    description: "Ginebra clásica con 10 botánicos exóticos",
    abv: 40,
    price: 22,
    tastingNotes: ["Enebro", "Cilantro", "Angélica", "Limón"],
    type: "London Dry Gin",
    region: "Inglaterra",
  },
  {
    id: "gin-005",
    name: "Tanqueray No. Ten",
    brand: "Tanqueray",
    country: "Reino Unido",
    category: "ginebras",
    description: "Ginebra premium con cítricos frescos",
    abv: 47.3,
    price: 32,
    tastingNotes: ["Lima fresca", "Pomelo", "Enebro", "Cilantro"],
    type: "London Dry Gin",
    region: "Inglaterra",
  },

  // Rones - Cuba
  {
    id: "rum-001",
    name: "Havana Club 7 Años",
    brand: "Havana Club",
    country: "Cuba",
    category: "rones",
    description: "Ron cubano añejado 7 años en barricas de roble",
    abv: 40,
    price: 25,
    tastingNotes: ["Vainilla", "Caramelo", "Especias", "Roble"],
    type: "Ron Añejo",
    region: "La Habana",
  },
  {
    id: "rum-002",
    name: "Santiago de Cuba 12 Años",
    brand: "Santiago de Cuba",
    country: "Cuba",
    category: "rones",
    description: "Ron premium cubano con 12 años de añejamiento",
    abv: 40,
    price: 35,
    tastingNotes: ["Miel", "Frutas secas", "Chocolate", "Tabaco"],
    type: "Ron Extra Añejo",
    region: "Santiago de Cuba",
  },

  // Rones - Jamaica
  {
    id: "rum-003",
    name: "Appleton Estate 12 Years",
    brand: "Appleton Estate",
    country: "Jamaica",
    category: "rones",
    description: "Ron jamaicano premium añejado 12 años",
    abv: 43,
    price: 45,
    tastingNotes: ["Frutas tropicales", "Especias", "Miel", "Roble tostado"],
    type: "Ron Añejo",
    region: "Nassau Valley",
  },
  {
    id: "rum-004",
    name: "Wray & Nephew White Overproof",
    brand: "Wray & Nephew",
    country: "Jamaica",
    category: "rones",
    description: "Ron blanco jamaicano de alta graduación",
    abv: 63,
    price: 18,
    tastingNotes: ["Caña de azúcar", "Especias intensas", "Frutas tropicales"],
    type: "Ron Blanco",
    region: "Kingston",
  },

  // Whiskies - Escocia
  {
    id: "whisky-001",
    name: "Macallan 12 Double Cask",
    brand: "Macallan",
    country: "Escocia",
    category: "whiskies",
    description: "Single malt escocés madurado en barricas americanas y europeas",
    abv: 40,
    price: 65,
    tastingNotes: ["Miel", "Vainilla", "Frutas secas", "Especias suaves"],
    type: "Single Malt Scotch",
    region: "Speyside",
  },
  {
    id: "whisky-002",
    name: "Lagavulin 16",
    brand: "Lagavulin",
    country: "Escocia",
    category: "whiskies",
    description: "Single malt isleño con intenso ahumado",
    abv: 43,
    price: 75,
    tastingNotes: ["Turba intensa", "Humo", "Frutas secas", "Especias"],
    type: "Single Malt Scotch",
    region: "Islay",
  },

  // Whiskies - Irlanda
  {
    id: "whisky-003",
    name: "Jameson Irish Whiskey",
    brand: "Jameson",
    country: "Irlanda",
    category: "whiskies",
    description: "Whiskey irlandés triple destilado",
    abv: 40,
    price: 28,
    tastingNotes: ["Miel", "Vainilla", "Nueces", "Especias suaves"],
    type: "Irish Whiskey",
    region: "Cork",
  },
  {
    id: "whisky-004",
    name: "Redbreast 12",
    brand: "Redbreast",
    country: "Irlanda",
    category: "whiskies",
    description: "Single pot still irlandés premium",
    abv: 40,
    price: 55,
    tastingNotes: ["Frutas secas", "Especias", "Miel", "Roble"],
    type: "Single Pot Still",
    region: "Cork",
  },

  // Whiskies - Estados Unidos
  {
    id: "whisky-005",
    name: "Maker's Mark",
    brand: "Maker's Mark",
    country: "Estados Unidos",
    category: "whiskies",
    description: "Bourbon kentucky con trigo en lugar de centeno",
    abv: 45,
    price: 32,
    tastingNotes: ["Vainilla", "Caramelo", "Especias suaves", "Miel"],
    type: "Bourbon Whiskey",
    region: "Kentucky",
  },

  // Whiskies - Japón
  {
    id: "whisky-006",
    name: "Yamazaki 12",
    brand: "Yamazaki",
    country: "Japón",
    category: "whiskies",
    description: "Single malt japonés de la primera destilería de Japón",
    abv: 43,
    price: 120,
    tastingNotes: ["Frutas tropicales", "Miel", "Especias", "Roble japonés"],
    type: "Single Malt Japanese",
    region: "Osaka",
  },

  // Vodkas - Rusia
  {
    id: "vodka-001",
    name: "Beluga Noble",
    brand: "Beluga",
    country: "Rusia",
    category: "vodkas",
    description: "Vodka premium ruso de malta de Siberia",
    abv: 40,
    price: 35,
    tastingNotes: ["Pureza cristalina", "Suavidad sedosa", "Final limpio"],
    type: "Premium Vodka",
    region: "Siberia",
  },
  {
    id: "vodka-002",
    name: "Russian Standard Platinum",
    brand: "Russian Standard",
    country: "Rusia",
    category: "vodkas",
    description: "Vodka premium con agua glacial de Lago Ladoga",
    abv: 40,
    price: 28,
    tastingNotes: ["Pureza", "Suavidad", "Final neutro"],
    type: "Premium Vodka",
    region: "San Petersburgo",
  },

  // Vodkas - Polonia
  {
    id: "vodka-003",
    name: "Żubrówka Bison Grass",
    brand: "Żubrówka",
    country: "Polonia",
    category: "vodkas",
    description: "Vodka polaco con hierba de bisonte",
    abv: 40,
    price: 18,
    tastingNotes: ["Hierba fresca", "Vainilla", "Almendras", "Coco"],
    type: "Flavored Vodka",
    region: "Białystok",
  },
  {
    id: "vodka-004",
    name: "Belvedere",
    brand: "Belvedere",
    country: "Polonia",
    category: "vodkas",
    description: "Vodka premium polaco cuádruple destilado",
    abv: 40,
    price: 42,
    tastingNotes: ["Pureza", "Cremosidad", "Especias suaves"],
    type: "Premium Vodka",
    region: "Mazovia",
  },
]

export function getDrinksByCountryAndCategory(country: string, category: string): Drink[] {
  return drinksDatabase.filter((drink) => drink.country === country && drink.category === category)
}

export function getCountriesForCategory(category: string): { name: string; count: number }[] {
  const drinks = drinksDatabase.filter((drink) => drink.category === category)
  const countryCount: { [key: string]: number } = {}

  drinks.forEach((drink) => {
    countryCount[drink.country] = (countryCount[drink.country] || 0) + 1
  })

  return Object.entries(countryCount).map(([name, count]) => ({ name, count }))
}

export function getAllDrinks(): Drink[] {
  return drinksDatabase
}

export function getDrinkById(id: string): Drink | undefined {
  return drinksDatabase.find((drink) => drink.id === id)
}

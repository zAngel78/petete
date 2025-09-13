"use client"

import { Card } from "@/components/ui/card"
import type { DrinkCategory } from "@/app/page"

interface CategorySelectorProps {
  onCategorySelect: (category: DrinkCategory) => void
}

const categories = [
  {
    id: "ginebras" as DrinkCategory,
    name: "Ginebras",
    description: "Destilados botánicos premium de todo el mundo",
    icon: "🌿",
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
  {
    id: "rones" as DrinkCategory,
    name: "Rones",
    description: "Rones añejos y especiales del Caribe y más allá",
    icon: "🏝️",
    gradient: "from-amber-500/20 to-orange-500/20",
  },
  {
    id: "whiskies" as DrinkCategory,
    name: "Whiskies",
    description: "Single malts y blends de Escocia, Irlanda y el mundo",
    icon: "🥃",
    gradient: "from-yellow-500/20 to-amber-500/20",
  },
  {
    id: "vodkas" as DrinkCategory,
    name: "Vodkas",
    description: "Vodkas premium y artesanales de Europa del Este",
    icon: "❄️",
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
]

export function CategorySelector({ onCategorySelect }: CategorySelectorProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
      {categories.map((category) => (
        <Card
          key={category.id}
          className="group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg border-2 hover:border-primary/50 bg-gradient-to-br from-card to-muted"
          onClick={() => onCategorySelect(category.id)}
        >
          <div className="p-6 text-center space-y-4">
            <div
              className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br ${category.gradient} flex items-center justify-center text-2xl group-hover:scale-110 transition-transform`}
            >
              {category.icon}
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{category.name}</h3>
              <p className="text-sm text-muted-foreground text-pretty">{category.description}</p>
            </div>

            <div className="pt-2">
              <div className="inline-flex items-center text-sm text-primary font-medium group-hover:gap-2 transition-all">
                Explorar
                <span className="ml-1 group-hover:ml-0 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}

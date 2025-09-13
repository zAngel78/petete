"use client"

import { useState } from "react"
import { CategorySelector } from "@/components/category-selector"
import { WorldMapReal } from "@/components/world-map-real"
import { DrinksList } from "@/components/drinks-list"
import { Header } from "@/components/header"

export type DrinkCategory = "ginebras" | "rones" | "whiskies" | "vodkas"

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<DrinkCategory | null>(null)
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null)

  const handleCategorySelect = (category: DrinkCategory) => {
    setSelectedCategory(category)
    setSelectedCountry(null) // Reset country selection when category changes
  }

  const handleCountrySelect = (country: string) => {
    setSelectedCountry(country)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {!selectedCategory ? (
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-balance">Carta Digital Premium</h1>
              <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
                Explora nuestra selección exclusiva de bebidas premium de todo el mundo
              </p>
            </div>
            <CategorySelector onCategorySelect={handleCategorySelect} />
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold capitalize">{selectedCategory}</h1>
                <p className="text-muted-foreground">Selecciona un país para ver nuestra selección</p>
              </div>
              <button
                onClick={() => setSelectedCategory(null)}
                className="px-4 py-2 text-sm bg-muted hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors"
              >
                Cambiar categoría
              </button>
            </div>

            {!selectedCountry ? (
              <WorldMapReal category={selectedCategory} onCountrySelect={handleCountrySelect} />
            ) : (
              <DrinksList
                category={selectedCategory}
                country={selectedCountry}
                onBack={() => setSelectedCountry(null)}
              />
            )}
          </div>
        )}
      </main>
    </div>
  )
}

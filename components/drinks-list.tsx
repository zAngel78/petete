"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getDrinksByCountryAndCategory, type Drink } from "@/lib/drinks-data"
import type { DrinkCategory } from "@/app/page"

interface DrinksListProps {
  category: DrinkCategory
  country: string
  onBack: () => void
}

export function DrinksList({ category, country, onBack }: DrinksListProps) {
  const [selectedDrink, setSelectedDrink] = useState<Drink | null>(null)
  const drinks = getDrinksByCountryAndCategory(country, category)

  if (selectedDrink) {
    return <DrinkDetail drink={selectedDrink} onBack={() => setSelectedDrink(null)} />
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">
            {category} de {country}
          </h2>
          <p className="text-muted-foreground">{drinks.length} bebidas disponibles</p>
        </div>
        <Button variant="outline" onClick={onBack}>
          ← Volver al mapa
        </Button>
      </div>

      {drinks.length === 0 ? (
        <Card className="p-8 text-center">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">No hay bebidas disponibles</h3>
            <p className="text-muted-foreground">
              Actualmente no tenemos {category} de {country} en nuestra carta.
            </p>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {drinks.map((drink) => (
            <Card
              key={drink.id}
              className="group cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-lg hover:border-primary/50"
              onClick={() => setSelectedDrink(drink)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">{drink.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{drink.brand}</p>
                  </div>
                  {drink.price && (
                    <Badge variant="secondary" className="ml-2">
                      €{drink.price}
                    </Badge>
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Tipo:</span>
                  <span className="font-medium">{drink.type}</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Graduación:</span>
                  <span className="font-medium">{drink.abv}% vol.</span>
                </div>

                {drink.region && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Región:</span>
                    <span className="font-medium">{drink.region}</span>
                  </div>
                )}

                <p className="text-sm text-muted-foreground text-pretty">{drink.description}</p>

                {drink.tastingNotes && drink.tastingNotes.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-sm font-medium">Notas de cata:</span>
                    <div className="flex flex-wrap gap-1">
                      {drink.tastingNotes.slice(0, 3).map((note, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {note}
                        </Badge>
                      ))}
                      {drink.tastingNotes.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{drink.tastingNotes.length - 3} más
                        </Badge>
                      )}
                    </div>
                  </div>
                )}

                <div className="pt-2 flex items-center text-sm text-primary font-medium group-hover:gap-2 transition-all">
                  Ver detalles
                  <span className="ml-1 group-hover:ml-0 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

function DrinkDetail({ drink, onBack }: { drink: Drink; onBack: () => void }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={onBack}>
          ← Volver a la lista
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <CardTitle className="text-3xl">{drink.name}</CardTitle>
                  <p className="text-xl text-muted-foreground">{drink.brand}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <Badge variant="secondary">{drink.type}</Badge>
                    <span className="text-muted-foreground">{drink.country}</span>
                    {drink.region && <span className="text-muted-foreground">• {drink.region}</span>}
                  </div>
                </div>
                {drink.price && (
                  <div className="text-right">
                    <div className="text-3xl font-bold text-primary">€{drink.price}</div>
                    <div className="text-sm text-muted-foreground">por botella</div>
                  </div>
                )}
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Descripción</h3>
                <p className="text-muted-foreground leading-relaxed">{drink.description}</p>
              </div>

              {drink.tastingNotes && drink.tastingNotes.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-3">Notas de cata</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {drink.tastingNotes.map((note, index) => (
                      <Badge key={index} variant="outline" className="justify-center py-2">
                        {note}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Información técnica</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Graduación alcohólica:</span>
                <span className="font-medium">{drink.abv}% vol.</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Categoría:</span>
                <span className="font-medium capitalize">{drink.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">País de origen:</span>
                <span className="font-medium">{drink.country}</span>
              </div>
              {drink.region && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Región:</span>
                  <span className="font-medium">{drink.region}</span>
                </div>
              )}
              {drink.year && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Año:</span>
                  <span className="font-medium">{drink.year}</span>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Disponibilidad</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Disponible en barra</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Disponible para llevar</span>
                </div>
                <p className="text-xs text-muted-foreground mt-3">
                  Consulta con nuestro personal para más información sobre disponibilidad y recomendaciones de maridaje.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

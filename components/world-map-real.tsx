"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { getCountriesForCategory } from "@/lib/drinks-data"
import type { DrinkCategory } from "@/app/page"
import { ComposableMap, Geographies, Geography, ZoomableGroup } from "react-simple-maps"

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"


interface WorldMapRealProps {
  category: DrinkCategory
  onCountrySelect: (country: string) => void
}

export function WorldMapReal({ category, onCountrySelect }: WorldMapRealProps) {
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null)
  const availableCountries = getCountriesForCategory(category)
  const availableCountryNames = availableCountries.map((c) => c.name)
  

  // Mapeo de nombres en español (de nuestros datos) a nombres en inglés (del mapa)
  const spanishToEnglishNames: Record<string, string> = {
    "España": "Spain",
    "Reino Unido": "United Kingdom", 
    "Escocia": "United Kingdom",
    "Irlanda": "Ireland",
    "Estados Unidos": "United States of America",
    "México": "Mexico",
    "Jamaica": "Jamaica",
    "Cuba": "Cuba",
    "Brasil": "Brazil",
    "Argentina": "Argentina",
    "Japón": "Japan",
    "China": "China",
    "India": "India",
    "Australia": "Australia",
    "Rusia": "Russia",
    "Polonia": "Poland",
    "Francia": "France",
    "Alemania": "Germany",
    "Italia": "Italy"
  }

  const isCountryAvailable = (englishName: string): boolean => {
    // Buscar si alguno de nuestros países en español corresponde a este nombre en inglés
    const matchingSpanishName = Object.keys(spanishToEnglishNames).find(
      spanishName => spanishToEnglishNames[spanishName] === englishName
    )
    
    return matchingSpanishName ? availableCountryNames.includes(matchingSpanishName) : false
  }

  const getAvailableCountryForEnglishName = (englishName: string): string | null => {
    const matchingSpanishName = Object.keys(spanishToEnglishNames).find(
      spanishName => spanishToEnglishNames[spanishName] === englishName
    )
    
    return matchingSpanishName && availableCountryNames.includes(matchingSpanishName) ? matchingSpanishName : null
  }

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="text-center space-y-4">
          <h2 className="text-2xl font-bold">Países disponibles para {category}</h2>
          <p className="text-muted-foreground">Haz clic en cualquier país resaltado para ver nuestra selección</p>
        </div>

        <div className="mt-8 relative">
          <div className="bg-gradient-to-b from-blue-50 to-blue-100 dark:from-blue-950/20 dark:to-blue-900/20 rounded-xl p-4 overflow-hidden">
            <ComposableMap
              projection="geoEqualEarth"
              projectionConfig={{
                scale: 140,
                center: [0, 0],
              }}
              width={800}
              height={400}
              style={{ width: "100%", height: "auto" }}
            >
              <ZoomableGroup zoom={1} center={[0, 0]} minZoom={0.5} maxZoom={8}>
                <Geographies geography={geoUrl}>
                  {({ geographies }) => 
                    geographies.map((geo) => {
                      const props = geo.properties || {}
                      const englishName = props.name || "Unknown"
                      
                      const availableSpanishName = getAvailableCountryForEnglishName(englishName)
                      const isAvailable = isCountryAvailable(englishName)
                      const isHovered = hoveredCountry === availableSpanishName

                      return (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          fill={isAvailable ? "#ff6b35" : "#f1f5f9"}
                          stroke={isAvailable ? "#dc2626" : "#cbd5e1"}
                          strokeWidth={isAvailable ? 1.5 : 0.5}
                          style={{
                            default: {
                              outline: "none",
                            },
                            hover: {
                              outline: "none",
                              fill: isAvailable ? "#ff8c42" : "#f1f5f9",
                              cursor: isAvailable ? "pointer" : "default",
                            },
                            pressed: {
                              outline: "none",
                              fill: isAvailable ? "#ff6b35" : "#f1f5f9",
                            },
                          }}
                          onClick={() => {
                            if (isAvailable && availableSpanishName) {
                              onCountrySelect(availableSpanishName)
                            }
                          }}
                          onMouseEnter={() => {
                            if (isAvailable && availableSpanishName) {
                              setHoveredCountry(availableSpanishName)
                            }
                          }}
                          onMouseLeave={() => {
                            setHoveredCountry(null)
                          }}
                        />
                      )
                    })
                  }
                </Geographies>
              </ZoomableGroup>
            </ComposableMap>
          </div>
          
          {hoveredCountry && (
            <div className="absolute top-4 left-4 bg-white/95 dark:bg-black/95 px-3 py-2 rounded-lg shadow-lg border">
              <div className="text-sm font-semibold">{hoveredCountry}</div>
              <div className="text-xs text-muted-foreground">
                {availableCountries.find(c => c.name === hoveredCountry)?.count || 0} {category} disponibles
              </div>
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="mt-4 flex justify-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-gradient-to-b from-amber-400 to-amber-500 rounded"></div>
            <span>Disponible</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-gradient-to-b from-gray-300 to-gray-400 rounded"></div>
            <span>Próximamente</span>
          </div>
        </div>
      </Card>

      {/* Country selection grid - same as before */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {availableCountries.map((country) => (
          <Card
            key={country.name}
            className="group cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-md hover:border-primary/50"
            onClick={() => onCountrySelect(country.name)}
            onMouseEnter={() => setHoveredCountry(country.name)}
            onMouseLeave={() => setHoveredCountry(null)}
          >
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-primary rounded-full group-hover:scale-125 transition-transform" />
                </div>
                <div>
                  <h3 className="font-semibold group-hover:text-primary transition-colors">{country.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {country.count} {category} disponibles
                  </p>
                </div>
              </div>
              <div className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">→</div>
            </div>
          </Card>
        ))}
      </div>

      {availableCountries.length === 0 && (
        <Card className="p-8 text-center">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Próximamente</h3>
            <p className="text-muted-foreground">Estamos trabajando en añadir {category} a nuestra carta digital.</p>
          </div>
        </Card>
      )}
    </div>
  )
}

"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { getCountriesForCategory } from "@/lib/drinks-data"
import type { DrinkCategory } from "@/app/page"
import { ComposableMap, Geographies, Geography, ZoomableGroup } from "react-simple-maps"

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"

interface WorldMapProps {
  category: DrinkCategory
  onCountrySelect: (country: string) => void
}

export function WorldMap({ category, onCountrySelect }: WorldMapProps) {
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null)
  const availableCountries = getCountriesForCategory(category)
  const availableCountryNames = availableCountries.map((c) => c.name)

  const countryNameToIso: Record<string, string> = {
    España: "ESP",
    "Reino Unido": "GBR",
    Francia: "FRA",
    Alemania: "DEU",
    Italia: "ITA",
    Rusia: "RUS",
    "Estados Unidos": "USA",
    México: "MEX",
    Jamaica: "JAM",
    Cuba: "CUB",
    Brasil: "BRA",
    Argentina: "ARG",
    Japón: "JPN",
    China: "CHN",
    India: "IND",
    Australia: "AUS",
  }

  const getCountryNameFromIso = (iso: string): string => {
    return Object.keys(countryNameToIso).find((name) => countryNameToIso[name] === iso) || ""
  }

  const isCountryAvailable = (iso: string): boolean => {
    const countryName = getCountryNameFromIso(iso)
    return availableCountryNames.includes(countryName)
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
              projection="geoMercator"
              projectionConfig={{
                scale: 120,
                center: [0, 20],
              }}
              width={800}
              height={400}
              style={{ width: "100%", height: "auto" }}
            >
              <ZoomableGroup>
                <Geographies geography={geoUrl}>
                  {({ geographies }) =>
                    geographies.map((geo) => {
                      const iso = geo.properties.ISO_A3
                      const countryName = getCountryNameFromIso(iso)
                      const isAvailable = isCountryAvailable(iso)
                      const isHovered = hoveredCountry === countryName

                      return (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          fill={isAvailable ? "#f59e0b" : "#d1d5db"}
                          stroke={isHovered ? "#dc2626" : "#374151"}
                          strokeWidth={isHovered ? 2 : 0.5}
                          style={{
                            default: {
                              outline: "none",
                            },
                            hover: {
                              outline: "none",
                              fill: isAvailable ? "#fbbf24" : "#d1d5db",
                              cursor: isAvailable ? "pointer" : "default",
                            },
                            pressed: {
                              outline: "none",
                            },
                          }}
                          onClick={() => {
                            if (isAvailable && countryName) {
                              onCountrySelect(countryName)
                            }
                          }}
                          onMouseEnter={() => {
                            if (isAvailable && countryName) {
                              setHoveredCountry(countryName)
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

      {/* Country selection grid */}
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

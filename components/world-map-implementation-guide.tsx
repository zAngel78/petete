"use client"

import { Card } from "@/components/ui/card"

export function WorldMapImplementationGuide() {
  return (
    <Card className="p-6 space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Implementación de Mapa Real</h2>
        <p className="text-muted-foreground">Guía completa para un mapamundi profesional</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">1. Instalación</h3>
          <div className="bg-muted p-4 rounded-lg font-mono text-sm">
            <p>npm install react-simple-maps</p>
            <p>npm install d3-geo</p>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">2. Datos Geográficos</h3>
          <div className="bg-muted p-4 rounded-lg text-sm">
            <p>• world-110m.json (Natural Earth)</p>
            <p>• world-50m.json (más detalle)</p>
            <p>• Formato TopoJSON optimizado</p>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">3. Componentes Básicos</h3>
          <div className="bg-muted p-4 rounded-lg text-sm space-y-1">
            <p>• ComposableMap (contenedor)</p>
            <p>• Geographies (datos del mapa)</p>
            <p>• Geography (cada país)</p>
            <p>• Marker (puntos específicos)</p>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">4. Características</h3>
          <div className="bg-muted p-4 rounded-lg text-sm space-y-1">
            <p>• Zoom y pan interactivo</p>
            <p>• Proyecciones cartográficas</p>
            <p>• Tooltips y hover effects</p>
            <p>• Responsive design</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Código de Ejemplo</h3>
        <div className="bg-muted p-4 rounded-lg font-mono text-xs overflow-x-auto">
          <pre>{`import { ComposableMap, Geographies, Geography } from "react-simple-maps"

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/world-110m.json"

export function WorldMap() {
  return (
    <ComposableMap>
      <Geographies geography={geoUrl}>
        {({ geographies }) =>
          geographies.map((geo) => (
            <Geography
              key={geo.rsmKey}
              geography={geo}
              fill="#DDD"
              stroke="#FFF"
              onClick={() => handleCountryClick(geo.properties.NAME)}
            />
          ))
        }
      </Geographies>
    </ComposableMap>
  )
}`}</pre>
        </div>
      </div>

      <div className="bg-amber-50 dark:bg-amber-950/20 p-4 rounded-lg">
        <h4 className="font-semibold text-amber-800 dark:text-amber-200 mb-2">💡 Ventajas del Mapa Real</h4>
        <ul className="text-sm text-amber-700 dark:text-amber-300 space-y-1">
          <li>• Fronteras geográficas precisas y actualizadas</li>
          <li>• Proyecciones cartográficas profesionales</li>
          <li>• Zoom y navegación fluida</li>
          <li>• Datos vectoriales escalables (SVG)</li>
          <li>• Compatible con dispositivos móviles</li>
          <li>• Personalización completa de estilos</li>
        </ul>
      </div>
    </Card>
  )
}

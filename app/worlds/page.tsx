"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Shield, Sword, Map, Plus, Search, ArrowLeft, Globe, MapPin, Mountain, Waves } from "lucide-react"
import Link from "next/link"

const mockWorlds = [
  {
    id: 1,
    name: "Grand Line",
    type: "Oceano Mágico",
    size: "Massivo",
    climate: "Variado",
    locations: 47,
    timeZone: "Tempo Pirata",
    description: "O oceano mais perigoso do mundo, onde apenas os piratas mais corajosos se aventuram.",
    image: "/placeholder.svg?height=200&width=300",
    status: "Ativo",
    features: ["Ilhas Magnéticas", "Log Pose", "Calm Belt"],
  },
  {
    id: 2,
    name: "Alabasta",
    type: "Reino Desértico",
    size: "Grande",
    climate: "Árido",
    locations: 12,
    timeZone: "Tempo Padrão",
    description: "Um vasto reino no deserto com uma rica história e cultura milenar.",
    image: "/placeholder.svg?height=200&width=300",
    status: "Ativo",
    features: ["Oásis", "Tempestades de Areia", "Ruínas Antigas"],
  },
  {
    id: 3,
    name: "Skypiea",
    type: "Ilha Celestial",
    size: "Médio",
    climate: "Nublado",
    locations: 8,
    timeZone: "Tempo das Nuvens",
    description: "Uma ilha mística flutuando nas nuvens, lar de anjos e mistérios antigos.",
    image: "/placeholder.svg?height=200&width=300",
    status: "Ativo",
    features: ["Nuvens Sólidas", "Dial Shells", "Vearth"],
  },
]

export default function WorldsPage() {
  const [worlds] = useState(mockWorlds)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredWorlds = worlds.filter(
    (world) =>
      world.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      world.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      world.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-amber-950 to-slate-800">
      {/* Header */}
      <header className="border-b border-amber-400/30 bg-slate-900/90 backdrop-blur-sm sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <Link href="/" className="flex items-center space-x-3">
                <div className="relative">
                  <Shield className="h-10 w-10 text-amber-400 drop-shadow-lg" />
                  <Sword className="h-6 w-6 text-amber-300 absolute top-2 left-2" />
                </div>
                <div>
                  <span className="text-3xl font-bold text-amber-400 drop-shadow-lg font-serif tracking-wide">
                    TavernHost
                  </span>
                  <p className="text-xs text-amber-200/80 font-medium">Sua Taverna Virtual</p>
                </div>
              </Link>

              <div className="flex items-center space-x-2 text-amber-200/60">
                <span>/</span>
                <span className="text-amber-300 font-medium">Mundos Expansivos</span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button
                  variant="outline"
                  className="border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-slate-900 bg-transparent"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Voltar
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-amber-400 mb-4 font-serif">Mundos Expansivos</h1>
          <p className="text-xl text-amber-200/80 max-w-3xl mx-auto leading-relaxed">
            Construa territórios épicos, ilhas misteriosas e reinos vastos. Crie mapas interativos e defina fusos
            horários únicos.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <Input
              placeholder="Buscar mundos e territórios..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 h-12"
            />
          </div>

          <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold px-8 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all">
            <Plus className="w-5 h-5 mr-2" />
            Novo Mundo
          </Button>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-amber-600/30">
            <CardContent className="p-6 text-center">
              <Globe className="w-8 h-8 text-amber-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{worlds.length}</p>
              <p className="text-slate-400">Mundos Criados</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-green-600/30">
            <CardContent className="p-6 text-center">
              <MapPin className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{worlds.reduce((acc, world) => acc + world.locations, 0)}</p>
              <p className="text-slate-400">Localizações Totais</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-blue-600/30">
            <CardContent className="p-6 text-center">
              <Map className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{worlds.filter((w) => w.status === "Ativo").length}</p>
              <p className="text-slate-400">Mundos Ativos</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-purple-600/30">
            <CardContent className="p-6 text-center">
              <Mountain className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">
                {worlds.reduce((acc, world) => acc + world.features.length, 0)}
              </p>
              <p className="text-slate-400">Características Únicas</p>
            </CardContent>
          </Card>
        </div>

        {/* Worlds Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredWorlds.map((world) => (
            <Card
              key={world.id}
              className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-2 border-amber-600/30 hover:border-amber-400/60 transition-all cursor-pointer shadow-xl hover:shadow-2xl backdrop-blur-sm group overflow-hidden"
            >
              <div className="h-48 bg-gradient-to-br from-blue-600/20 to-green-600/20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <Badge className="mb-2 bg-amber-500/20 text-amber-300 border-amber-500/50">{world.type}</Badge>
                </div>
              </div>

              <CardHeader className="pb-4">
                <CardTitle className="text-white text-xl font-serif group-hover:text-amber-300 transition-colors">
                  {world.name}
                </CardTitle>
                <CardDescription className="text-slate-300 line-clamp-2 leading-relaxed">
                  {world.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2 text-slate-400">
                    <Mountain className="w-4 h-4" />
                    <span>{world.size}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-400">
                    <Waves className="w-4 h-4" />
                    <span>{world.climate}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-400">
                    <MapPin className="w-4 h-4" />
                    <span>{world.locations} locais</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-400">
                    <Globe className="w-4 h-4" />
                    <span className="truncate">{world.timeZone}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {world.features.slice(0, 3).map((feature, index) => (
                    <Badge key={index} variant="outline" className="text-xs text-blue-400 border-blue-400/50">
                      {feature}
                    </Badge>
                  ))}
                  {world.features.length > 3 && (
                    <Badge variant="outline" className="text-xs text-slate-400">
                      +{world.features.length - 3}
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredWorlds.length === 0 && (
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="text-center py-16">
              <Map className="w-20 h-20 text-slate-400 mx-auto mb-6 opacity-50" />
              <h3 className="text-2xl font-semibold text-white mb-4 font-serif">
                {searchTerm ? "Nenhum mundo encontrado" : "Sistema em Desenvolvimento"}
              </h3>
              <p className="text-slate-400 mb-8 text-lg max-w-md mx-auto">
                {searchTerm
                  ? "Tente ajustar sua busca para encontrar mundos"
                  : "O sistema completo de criação de mundos estará disponível em breve"}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Shield, Sword, Plus, Search, ArrowLeft, User, Heart, Zap, Star, BookOpen } from "lucide-react"
import Link from "next/link"

const mockCharacters = [
  {
    id: 1,
    name: "Monkey D. Luffy",
    class: "Pirata",
    level: 85,
    health: 1000,
    mana: 500,
    organization: "Piratas do Chapéu de Palha",
    status: "Ativo",
    avatar: "/placeholder.svg?height=80&width=80",
    abilities: ["Gomu Gomu no Mi", "Haki do Rei", "Gear Fourth"],
    location: "Grand Line",
  },
  {
    id: 2,
    name: "Roronoa Zoro",
    class: "Espadachim",
    level: 82,
    health: 950,
    mana: 200,
    organization: "Piratas do Chapéu de Palha",
    status: "Ativo",
    avatar: "/placeholder.svg?height=80&width=80",
    abilities: ["Santoryu", "Haki do Armamento", "Asura"],
    location: "Grand Line",
  },
  {
    id: 3,
    name: "Nami",
    class: "Navegadora",
    level: 75,
    health: 600,
    mana: 800,
    organization: "Piratas do Chapéu de Palha",
    status: "Ativo",
    avatar: "/placeholder.svg?height=80&width=80",
    abilities: ["Clima-Tact", "Navegação", "Meteorologia"],
    location: "Grand Line",
  },
]

export default function CharactersPage() {
  const [characters] = useState(mockCharacters)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredCharacters = characters.filter(
    (char) =>
      char.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      char.class.toLowerCase().includes(searchTerm.toLowerCase()) ||
      char.organization.toLowerCase().includes(searchTerm.toLowerCase()),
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
                <span className="text-amber-300 font-medium">Fichas de Personagens</span>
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
          <h1 className="text-5xl font-bold text-amber-400 mb-4 font-serif">Fichas de Personagens</h1>
          <p className="text-xl text-amber-200/80 max-w-3xl mx-auto leading-relaxed">
            Crie e gerencie fichas personalizáveis para seus personagens. Defina atributos, habilidades e histórias
            épicas.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <Input
              placeholder="Buscar personagens..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 h-12"
            />
          </div>

          <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold px-8 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all">
            <Plus className="w-5 h-5 mr-2" />
            Nova Ficha
          </Button>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-amber-600/30">
            <CardContent className="p-6 text-center">
              <User className="w-8 h-8 text-amber-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{characters.length}</p>
              <p className="text-slate-400">Total de Personagens</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-green-600/30">
            <CardContent className="p-6 text-center">
              <Heart className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{characters.filter((c) => c.status === "Ativo").length}</p>
              <p className="text-slate-400">Personagens Ativos</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-blue-600/30">
            <CardContent className="p-6 text-center">
              <Zap className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">
                {Math.round(characters.reduce((acc, char) => acc + char.level, 0) / characters.length)}
              </p>
              <p className="text-slate-400">Nível Médio</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-purple-600/30">
            <CardContent className="p-6 text-center">
              <Star className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">
                {characters.reduce((acc, char) => acc + char.abilities.length, 0)}
              </p>
              <p className="text-slate-400">Total de Habilidades</p>
            </CardContent>
          </Card>
        </div>

        {/* Characters Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCharacters.map((character) => (
            <Card
              key={character.id}
              className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-2 border-amber-600/30 hover:border-amber-400/60 transition-all cursor-pointer shadow-xl hover:shadow-2xl backdrop-blur-sm group"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/20 border-2 border-amber-500/50 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                      <User className="w-8 h-8 text-amber-400" />
                    </div>
                    <div>
                      <CardTitle className="text-white text-xl font-serif group-hover:text-amber-300 transition-colors">
                        {character.name}
                      </CardTitle>
                      <div className="flex items-center space-x-2 mt-2">
                        <Badge variant="outline" className="text-xs">
                          {character.class}
                        </Badge>
                        <Badge variant="outline" className="text-xs text-amber-400 border-amber-400">
                          Nível {character.level}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <div className="flex items-center space-x-2 text-red-400">
                      <Heart className="w-4 h-4" />
                      <span>{character.health} HP</span>
                    </div>
                    <div className="flex items-center space-x-2 text-blue-400">
                      <Zap className="w-4 h-4" />
                      <span>{character.mana} MP</span>
                    </div>
                  </div>

                  <div className="text-sm text-slate-400">
                    <p className="flex items-center space-x-2">
                      <Shield className="w-4 h-4" />
                      <span className="truncate">{character.organization}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {character.abilities.slice(0, 3).map((ability, index) => (
                      <Badge key={index} variant="outline" className="text-xs text-purple-400 border-purple-400/50">
                        {ability}
                      </Badge>
                    ))}
                    {character.abilities.length > 3 && (
                      <Badge variant="outline" className="text-xs text-slate-400">
                        +{character.abilities.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredCharacters.length === 0 && (
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="text-center py-16">
              <BookOpen className="w-20 h-20 text-slate-400 mx-auto mb-6 opacity-50" />
              <h3 className="text-2xl font-semibold text-white mb-4 font-serif">
                {searchTerm ? "Nenhum personagem encontrado" : "Sistema em Desenvolvimento"}
              </h3>
              <p className="text-slate-400 mb-8 text-lg max-w-md mx-auto">
                {searchTerm
                  ? "Tente ajustar sua busca para encontrar personagens"
                  : "O sistema completo de fichas personalizáveis estará disponível em breve"}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

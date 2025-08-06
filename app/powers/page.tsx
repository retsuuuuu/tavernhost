"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Shield, Sword, Zap, Plus, Search, ArrowLeft, Flame, Star, Crown } from "lucide-react"
import Link from "next/link"

const mockPowers = [
  {
    id: 1,
    name: "Gomu Gomu no Mi",
    type: "Akuma no Mi - Paramecia",
    rarity: "Lendária",
    element: "Borracha",
    description: "Permite ao usuário esticar seu corpo como borracha, tornando-se imune a ataques físicos.",
    requirements: ["Força de Vontade Extrema", "Treinamento Intenso"],
    limitations: ["Vulnerável ao Kairoseki", "Fraqueza à água do mar"],
    techniques: ["Gear Second", "Gear Third", "Gear Fourth"],
    users: ["Monkey D. Luffy"],
    status: "Ativa",
  },
  {
    id: 2,
    name: "Mera Mera no Mi",
    type: "Akuma no Mi - Logia",
    rarity: "Épica",
    element: "Fogo",
    description: "Permite ao usuário criar, controlar e se transformar em fogo.",
    requirements: ["Resistência ao Calor", "Controle Emocional"],
    limitations: ["Vulnerável ao Kairoseki", "Fraqueza à água e Haki"],
    techniques: ["Hiken", "Dai Enkai", "Entei"],
    users: ["Portgas D. Ace", "Sabo"],
    status: "Ativa",
  },
  {
    id: 3,
    name: "Haki do Rei",
    type: "Haki Supremo",
    rarity: "Mítica",
    element: "Espiritual",
    description: "O poder de dominar a vontade dos outros através da própria força de espírito.",
    requirements: ["Nascimento Especial", "Força de Vontade Suprema"],
    limitations: ["Gasto Extremo de Energia", "Não Funciona em Todos"],
    techniques: ["Rajada Básica", "Controle Direcionado", "Dominação Total"],
    users: ["Monkey D. Luffy", "Shanks", "Whitebeard"],
    status: "Ativa",
  },
]

const rarityColors = {
  Comum: "text-gray-400 border-gray-400",
  Incomum: "text-green-400 border-green-400",
  Rara: "text-blue-400 border-blue-400",
  Épica: "text-purple-400 border-purple-400",
  Lendária: "text-orange-400 border-orange-400",
  Mítica: "text-red-400 border-red-400",
}

export default function PowersPage() {
  const [powers] = useState(mockPowers)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredPowers = powers.filter(
    (power) =>
      power.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      power.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      power.description.toLowerCase().includes(searchTerm.toLowerCase()),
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
                <span className="text-amber-300 font-medium">Poderes & Habilidades</span>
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
          <h1 className="text-5xl font-bold text-amber-400 mb-4 font-serif">Poderes & Habilidades</h1>
          <p className="text-xl text-amber-200/80 max-w-3xl mx-auto leading-relaxed">
            Catálogo completo de Akuma no Mi, magias, habilidades especiais e técnicas místicas. Gerencie poderes únicos
            com raridades e limitações.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <Input
              placeholder="Buscar poderes e habilidades..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 h-12"
            />
          </div>

          <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold px-8 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all">
            <Plus className="w-5 h-5 mr-2" />
            Novo Poder
          </Button>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-amber-600/30">
            <CardContent className="p-6 text-center">
              <Zap className="w-8 h-8 text-amber-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{powers.length}</p>
              <p className="text-slate-400">Poderes Catalogados</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-green-600/30">
            <CardContent className="p-6 text-center">
              <Flame className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{powers.filter((p) => p.status === "Ativa").length}</p>
              <p className="text-slate-400">Poderes Ativos</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-blue-600/30">
            <CardContent className="p-6 text-center">
              <Star className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">
                {powers.reduce((acc, power) => acc + power.techniques.length, 0)}
              </p>
              <p className="text-slate-400">Técnicas Totais</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-purple-600/30">
            <CardContent className="p-6 text-center">
              <Crown className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">
                {powers.reduce((acc, power) => acc + power.users.length, 0)}
              </p>
              <p className="text-slate-400">Usuários Ativos</p>
            </CardContent>
          </Card>
        </div>

        {/* Powers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPowers.map((power) => (
            <Card
              key={power.id}
              className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-2 border-amber-600/30 hover:border-amber-400/60 transition-all cursor-pointer shadow-xl hover:shadow-2xl backdrop-blur-sm group"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500/20 to-red-600/20 border-2 border-purple-500/50 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                      <Zap className="w-8 h-8 text-purple-400" />
                    </div>
                    <div>
                      <CardTitle className="text-white text-xl font-serif group-hover:text-amber-300 transition-colors">
                        {power.name}
                      </CardTitle>
                      <div className="flex items-center space-x-2 mt-2">
                        <Badge variant="outline" className="text-xs">
                          {power.type}
                        </Badge>
                        <Badge variant="outline" className={`text-xs ${rarityColors[power.rarity]}`}>
                          {power.rarity}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <CardDescription className="text-slate-300 line-clamp-3 leading-relaxed">
                  {power.description}
                </CardDescription>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2 text-slate-400">
                      <Flame className="w-4 h-4" />
                      <span>{power.element}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-400">
                      <Crown className="w-4 h-4" />
                      <span>{power.users.length} usuários</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs text-slate-500 font-medium">Técnicas:</div>
                    <div className="flex flex-wrap gap-1">
                      {power.techniques.slice(0, 3).map((technique, index) => (
                        <Badge key={index} variant="outline" className="text-xs text-blue-400 border-blue-400/50">
                          {technique}
                        </Badge>
                      ))}
                      {power.techniques.length > 3 && (
                        <Badge variant="outline" className="text-xs text-slate-400">
                          +{power.techniques.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs text-slate-500 font-medium">Limitações:</div>
                    <div className="flex flex-wrap gap-1">
                      {power.limitations.slice(0, 2).map((limitation, index) => (
                        <Badge key={index} variant="outline" className="text-xs text-red-400 border-red-400/50">
                          {limitation}
                        </Badge>
                      ))}
                      {power.limitations.length > 2 && (
                        <Badge variant="outline" className="text-xs text-slate-400">
                          +{power.limitations.length - 2}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredPowers.length === 0 && (
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="text-center py-16">
              <Zap className="w-20 h-20 text-slate-400 mx-auto mb-6 opacity-50" />
              <h3 className="text-2xl font-semibold text-white mb-4 font-serif">
                {searchTerm ? "Nenhum poder encontrado" : "Sistema em Desenvolvimento"}
              </h3>
              <p className="text-slate-400 mb-8 text-lg max-w-md mx-auto">
                {searchTerm
                  ? "Tente ajustar sua busca para encontrar poderes"
                  : "O sistema completo de poderes e habilidades estará disponível em breve"}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

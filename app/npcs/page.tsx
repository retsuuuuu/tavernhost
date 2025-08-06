"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Shield, Sword, Plus, Search, ArrowLeft, Bot, Brain, Heart, Crown, MessageCircle } from "lucide-react"
import Link from "next/link"

const mockNPCs = [
  {
    id: 1,
    name: "Shanks",
    role: "Yonkou",
    faction: "Piratas do Ruivo",
    personality: "Carismático",
    intelligence: 95,
    loyalty: 85,
    threat: 100,
    description: "Um dos Quatro Imperadores dos mares, conhecido por sua força e diplomacia.",
    status: "Ativo",
    relationships: ["Monkey D. Luffy", "Buggy", "Whitebeard"],
    motivations: ["Proteger o equilíbrio dos mares", "Treinar a nova geração"],
    secrets: ["Conhece a verdade sobre o One Piece"],
  },
  {
    id: 2,
    name: "Dracule Mihawk",
    role: "Shichibukai",
    faction: "Independente",
    personality: "Solitário",
    intelligence: 90,
    loyalty: 60,
    threat: 95,
    description: "O maior espadachim do mundo, conhecido como Olhos de Falcão.",
    status: "Ativo",
    relationships: ["Roronoa Zoro", "Shanks", "Perona"],
    motivations: ["Encontrar um oponente digno", "Manter sua supremacia"],
    secrets: ["Passado misterioso com Shanks"],
  },
  {
    id: 3,
    name: "Nico Robin",
    role: "Arqueóloga",
    faction: "Piratas do Chapéu de Palha",
    personality: "Intelectual",
    intelligence: 98,
    loyalty: 90,
    threat: 75,
    description: "A única pessoa capaz de ler os Poneglyphs e descobrir a história perdida.",
    status: "Ativo",
    relationships: ["Monkey D. Luffy", "Saul", "Crocodile"],
    motivations: ["Descobrir a verdadeira história", "Proteger seus amigos"],
    secrets: ["Conhecimento sobre o Século Perdido"],
  },
]

export default function NPCsPage() {
  const [npcs] = useState(mockNPCs)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredNPCs = npcs.filter(
    (npc) =>
      npc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      npc.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      npc.faction.toLowerCase().includes(searchTerm.toLowerCase()) ||
      npc.description.toLowerCase().includes(searchTerm.toLowerCase()),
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
                <span className="text-amber-300 font-medium">NPCs Inteligentes</span>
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
          <h1 className="text-5xl font-bold text-amber-400 mb-4 font-serif">NPCs Inteligentes</h1>
          <p className="text-xl text-amber-200/80 max-w-3xl mx-auto leading-relaxed">
            Gerencie personagens não-jogáveis com personalidades complexas, motivações profundas e relacionamentos
            dinâmicos.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <Input
              placeholder="Buscar NPCs por nome, função ou facção..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 h-12"
            />
          </div>

          <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold px-8 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all">
            <Plus className="w-5 h-5 mr-2" />
            Novo NPC
          </Button>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-amber-600/30">
            <CardContent className="p-6 text-center">
              <Bot className="w-8 h-8 text-amber-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{npcs.length}</p>
              <p className="text-slate-400">NPCs Criados</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-green-600/30">
            <CardContent className="p-6 text-center">
              <Brain className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">
                {Math.round(npcs.reduce((acc, npc) => acc + npc.intelligence, 0) / npcs.length)}
              </p>
              <p className="text-slate-400">Inteligência Média</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-blue-600/30">
            <CardContent className="p-6 text-center">
              <Heart className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">
                {npcs.reduce((acc, npc) => acc + npc.relationships.length, 0)}
              </p>
              <p className="text-slate-400">Relacionamentos Totais</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-purple-600/30">
            <CardContent className="p-6 text-center">
              <MessageCircle className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{npcs.filter((n) => n.status === "Ativo").length}</p>
              <p className="text-slate-400">NPCs Ativos</p>
            </CardContent>
          </Card>
        </div>

        {/* NPCs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNPCs.map((npc) => (
            <Card
              key={npc.id}
              className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-2 border-amber-600/30 hover:border-amber-400/60 transition-all cursor-pointer shadow-xl hover:shadow-2xl backdrop-blur-sm group"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-600/20 border-2 border-blue-500/50 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                      <Bot className="w-8 h-8 text-blue-400" />
                    </div>
                    <div>
                      <CardTitle className="text-white text-xl font-serif group-hover:text-amber-300 transition-colors">
                        {npc.name}
                      </CardTitle>
                      <div className="flex items-center space-x-2 mt-2">
                        <Badge variant="outline" className="text-xs">
                          {npc.role}
                        </Badge>
                        <Badge variant="outline" className="text-xs text-amber-400 border-amber-400">
                          {npc.personality}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <CardDescription className="text-slate-300 line-clamp-2 leading-relaxed">
                  {npc.description}
                </CardDescription>

                <div className="space-y-3">
                  <div className="text-sm text-slate-400">
                    <p className="flex items-center space-x-2">
                      <Crown className="w-4 h-4" />
                      <span className="truncate">{npc.faction}</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="text-center p-2 bg-slate-700/30 rounded">
                      <Brain className="w-4 h-4 mx-auto mb-1 text-blue-400" />
                      <p className="text-white font-bold">{npc.intelligence}</p>
                      <p className="text-slate-400">Intel</p>
                    </div>
                    <div className="text-center p-2 bg-slate-700/30 rounded">
                      <Heart className="w-4 h-4 mx-auto mb-1 text-green-400" />
                      <p className="text-white font-bold">{npc.loyalty}</p>
                      <p className="text-slate-400">Lealdade</p>
                    </div>
                    <div className="text-center p-2 bg-slate-700/30 rounded">
                      <Sword className="w-4 h-4 mx-auto mb-1 text-red-400" />
                      <p className="text-white font-bold">{npc.threat}</p>
                      <p className="text-slate-400">Ameaça</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs text-slate-500 font-medium">Relacionamentos:</div>
                    <div className="flex flex-wrap gap-1">
                      {npc.relationships.slice(0, 2).map((rel, index) => (
                        <Badge key={index} variant="outline" className="text-xs text-purple-400 border-purple-400/50">
                          {rel}
                        </Badge>
                      ))}
                      {npc.relationships.length > 2 && (
                        <Badge variant="outline" className="text-xs text-slate-400">
                          +{npc.relationships.length - 2}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs text-slate-500 font-medium">Motivações:</div>
                    <div className="flex flex-wrap gap-1">
                      {npc.motivations.slice(0, 2).map((motivation, index) => (
                        <Badge key={index} variant="outline" className="text-xs text-green-400 border-green-400/50">
                          {motivation}
                        </Badge>
                      ))}
                      {npc.motivations.length > 2 && (
                        <Badge variant="outline" className="text-xs text-slate-400">
                          +{npc.motivations.length - 2}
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
        {filteredNPCs.length === 0 && (
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="text-center py-16">
              <Bot className="w-20 h-20 text-slate-400 mx-auto mb-6 opacity-50" />
              <h3 className="text-2xl font-semibold text-white mb-4 font-serif">
                {searchTerm ? "Nenhum NPC encontrado" : "Sistema em Desenvolvimento"}
              </h3>
              <p className="text-slate-400 mb-8 text-lg max-w-md mx-auto">
                {searchTerm
                  ? "Tente ajustar sua busca para encontrar NPCs"
                  : "O sistema completo de NPCs inteligentes estará disponível em breve"}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

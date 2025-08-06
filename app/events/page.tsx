"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Shield,
  Sword,
  Calendar,
  Plus,
  Search,
  ArrowLeft,
  Flame,
  Clock,
  Users,
  AlertTriangle,
  Trophy,
} from "lucide-react"
import Link from "next/link"

const mockEvents = [
  {
    id: 1,
    name: "Guerra de Marineford",
    type: "Guerra Global",
    status: "Concluído",
    priority: "Crítica",
    startDate: "2023-08-15",
    endDate: "2023-08-17",
    participants: 50000,
    location: "Marineford",
    description: "A maior guerra da era moderna, decidindo o destino dos mares e o futuro da pirataria.",
    consequences: ["Morte de Whitebeard", "Ascensão de Blackbeard", "Nova Era Pirata"],
    organizer: "Marinha Mundial",
    visibility: "Pública",
  },
  {
    id: 2,
    name: "Festival de Dressrosa",
    type: "Celebração",
    status: "Ativo",
    priority: "Baixa",
    startDate: "2024-02-01",
    endDate: "2024-02-07",
    participants: 10000,
    location: "Dressrosa",
    description: "Festival anual celebrando a libertação do reino e a derrota de Doflamingo.",
    consequences: ["Fortalecimento da aliança", "Celebração da liberdade"],
    organizer: "Rei Riku",
    visibility: "Pública",
  },
  {
    id: 3,
    name: "Reunião dos Yonkou",
    type: "Encontro Secreto",
    status: "Planejado",
    priority: "Alta",
    startDate: "2024-03-20",
    endDate: "2024-03-20",
    participants: 4,
    location: "Ilha Neutra",
    description: "Encontro secreto entre os Quatro Imperadores para discutir o futuro dos mares.",
    consequences: ["Possível aliança", "Mudança no equilíbrio de poder"],
    organizer: "Shanks",
    visibility: "Secreta",
  },
]

const priorityColors = {
  Baixa: "text-green-400 border-green-400",
  Média: "text-yellow-400 border-yellow-400",
  Alta: "text-orange-400 border-orange-400",
  Crítica: "text-red-400 border-red-400",
}

const statusColors = {
  Planejado: "text-blue-400 border-blue-400",
  Ativo: "text-green-400 border-green-400",
  Pausado: "text-yellow-400 border-yellow-400",
  Concluído: "text-gray-400 border-gray-400",
  Cancelado: "text-red-400 border-red-400",
}

export default function EventsPage() {
  const [events] = useState(mockEvents)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredEvents = events.filter(
    (event) =>
      event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase()),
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
                <span className="text-amber-300 font-medium">Eventos Globais</span>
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
          <h1 className="text-5xl font-bold text-amber-400 mb-4 font-serif">Eventos Globais</h1>
          <p className="text-xl text-amber-200/80 max-w-3xl mx-auto leading-relaxed">
            Organize batalhas épicas, festivais grandiosos e eventos que moldam o destino do mundo. Gerencie cronogramas
            e consequências.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <Input
              placeholder="Buscar eventos por nome, tipo ou localização..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 h-12"
            />
          </div>

          <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold px-8 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all">
            <Plus className="w-5 h-5 mr-2" />
            Novo Evento
          </Button>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-amber-600/30">
            <CardContent className="p-6 text-center">
              <Calendar className="w-8 h-8 text-amber-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{events.length}</p>
              <p className="text-slate-400">Eventos Totais</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-green-600/30">
            <CardContent className="p-6 text-center">
              <Flame className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{events.filter((e) => e.status === "Ativo").length}</p>
              <p className="text-slate-400">Eventos Ativos</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-blue-600/30">
            <CardContent className="p-6 text-center">
              <Users className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">
                {events.reduce((acc, event) => acc + event.participants, 0).toLocaleString()}
              </p>
              <p className="text-slate-400">Participantes Totais</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-purple-600/30">
            <CardContent className="p-6 text-center">
              <Trophy className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{events.filter((e) => e.status === "Concluído").length}</p>
              <p className="text-slate-400">Eventos Concluídos</p>
            </CardContent>
          </Card>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event) => (
            <Card
              key={event.id}
              className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-2 border-amber-600/30 hover:border-amber-400/60 transition-all cursor-pointer shadow-xl hover:shadow-2xl backdrop-blur-sm group"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-red-500/20 to-orange-600/20 border-2 border-red-500/50 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                      <Flame className="w-8 h-8 text-red-400" />
                    </div>
                    <div>
                      <CardTitle className="text-white text-xl font-serif group-hover:text-amber-300 transition-colors">
                        {event.name}
                      </CardTitle>
                      <div className="flex items-center space-x-2 mt-2">
                        <Badge variant="outline" className="text-xs">
                          {event.type}
                        </Badge>
                        <Badge variant="outline" className={`text-xs ${statusColors[event.status]}`}>
                          {event.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <CardDescription className="text-slate-300 line-clamp-3 leading-relaxed">
                  {event.description}
                </CardDescription>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2 text-slate-400">
                      <Users className="w-4 h-4" />
                      <span>{event.participants.toLocaleString()} participantes</span>
                    </div>
                    <Badge variant="outline" className={`text-xs ${priorityColors[event.priority]}`}>
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      {event.priority}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(event.startDate).toLocaleDateString("pt-BR")}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span className="truncate">{event.location}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs text-slate-500 font-medium">Consequências:</div>
                    <div className="flex flex-wrap gap-1">
                      {event.consequences.slice(0, 2).map((consequence, index) => (
                        <Badge key={index} variant="outline" className="text-xs text-purple-400 border-purple-400/50">
                          {consequence}
                        </Badge>
                      ))}
                      {event.consequences.length > 2 && (
                        <Badge variant="outline" className="text-xs text-slate-400">
                          +{event.consequences.length - 2}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Organizador: {event.organizer}</span>
                    <Badge variant="outline" className="text-xs">
                      {event.visibility}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredEvents.length === 0 && (
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="text-center py-16">
              <Calendar className="w-20 h-20 text-slate-400 mx-auto mb-6 opacity-50" />
              <h3 className="text-2xl font-semibold text-white mb-4 font-serif">
                {searchTerm ? "Nenhum evento encontrado" : "Sistema em Desenvolvimento"}
              </h3>
              <p className="text-slate-400 mb-8 text-lg max-w-md mx-auto">
                {searchTerm
                  ? "Tente ajustar sua busca para encontrar eventos"
                  : "O sistema completo de eventos globais estará disponível em breve"}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Users,
  Crown,
  Star,
  Settings,
  FileText,
  MapPin,
  Zap,
  Calendar,
  Shield,
  Sword,
  Clock,
  MessageSquare,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

import { OrganizationsModule } from "./components/organizations-module"
import { WorldsModule } from "./components/worlds-module"
import { EventsModule } from "./components/events-module"
import { PowersModule } from "./components/powers-module"

// Mock data for the RPG
const rpgData = {
  id: 1,
  title: "Grande Linha dos Piratas",
  description:
    "Aventure-se pelos mares mais perigosos em busca do One Piece. Um mundo vasto com ilhas únicas, poderes místicos e batalhas épicas que definirão o destino dos mares.",
  banner: "/placeholder.svg?height=300&width=1200",
  logo: "/placeholder.svg?height=100&width=100",
  master: {
    name: "Monkey D. Luffy",
    avatar: "/placeholder.svg?height=40&width=40",
    level: "Mestre Lendário",
  },
  stats: {
    players: 156,
    maxPlayers: 200,
    rating: 4.8,
    reviews: 89,
    created: "2023-06-15",
    lastActivity: "2024-01-15",
  },
  category: "Pirata",
  status: "Ativo",
  visibility: "public",
  premium: true,
  modules: {
    characters: true,
    npcs: true,
    organizations: true,
    locations: true,
    powers: true,
    events: true,
    timeline: true,
    rules: true,
  },
}

const recentActivity = [
  {
    type: "character",
    user: "Roronoa Zoro",
    action: "criou uma nova ficha de personagem",
    time: "2 horas atrás",
  },
  {
    type: "event",
    user: "Nami",
    action: "agendou o evento 'Batalha de Marineford'",
    time: "4 horas atrás",
  },
  {
    type: "location",
    user: "Sanji",
    action: "adicionou a localização 'All Blue'",
    time: "6 horas atrás",
  },
  {
    type: "organization",
    user: "Nico Robin",
    action: "criou a organização 'Piratas do Chapéu de Palha'",
    time: "1 dia atrás",
  },
]

const onlinePlayers = [
  { name: "Roronoa Zoro", avatar: "/placeholder.svg?height=32&width=32", status: "online" },
  { name: "Nami", avatar: "/placeholder.svg?height=32&width=32", status: "online" },
  { name: "Sanji", avatar: "/placeholder.svg?height=32&width=32", status: "away" },
  { name: "Usopp", avatar: "/placeholder.svg?height=32&width=32", status: "online" },
  { name: "Tony Chopper", avatar: "/placeholder.svg?height=32&width=32", status: "online" },
]

export default function RPGPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-800">
      {/* Header */}
      <header className="border-b border-amber-400/30 bg-slate-900/90 backdrop-blur-sm sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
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
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-slate-200 hover:text-amber-500 transition-colors">
                Home
              </Link>
              <Link href="/explore" className="text-slate-200 hover:text-amber-500 transition-colors">
                Explorar RPGs
              </Link>
              <Link href="/create" className="text-slate-200 hover:text-amber-500 transition-colors">
                Criar RPG
              </Link>
              <Link href="/rules" className="text-slate-200 hover:text-amber-500 transition-colors">
                Regras
              </Link>
              <Link href="/premium" className="text-slate-200 hover:text-amber-500 transition-colors">
                Premium
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                className="border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-slate-900 bg-transparent"
              >
                Login
              </Button>
              <Button className="bg-red-600 hover:bg-red-700 text-white">Registrar</Button>
            </div>
          </nav>
        </div>
      </header>

      {/* RPG Banner */}
      <div className="relative h-80 overflow-hidden">
        <Image src={rpgData.banner || "/placeholder.svg"} alt={rpgData.title} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="container mx-auto">
            <div className="flex items-end space-x-6">
              <div className="relative">
                <Image
                  src={rpgData.logo || "/placeholder.svg"}
                  alt={`${rpgData.title} Logo`}
                  width={100}
                  height={100}
                  className="rounded-lg border-4 border-amber-400 shadow-xl"
                />
                {rpgData.premium && (
                  <Badge className="absolute -top-2 -right-2 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 font-bold shadow-lg">
                    <Crown className="w-3 h-3 mr-1" />
                    Premium
                  </Badge>
                )}
              </div>

              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h1 className="text-5xl font-bold text-white font-serif drop-shadow-lg">{rpgData.title}</h1>
                  <Badge className="bg-gradient-to-r from-red-600 to-red-700 text-white font-bold text-lg px-4 py-2">
                    {rpgData.category}
                  </Badge>
                  <Badge variant="outline" className="text-green-400 border-green-400 font-bold text-lg px-4 py-2">
                    {rpgData.status}
                  </Badge>
                </div>

                <div className="flex items-center space-x-6 text-slate-300 mb-4">
                  <div className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-amber-500" />
                    <span>
                      {rpgData.stats.players}/{rpgData.stats.maxPlayers} jogadores
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="w-5 h-5 text-amber-500 fill-current" />
                    <span>
                      {rpgData.stats.rating} ({rpgData.stats.reviews} avaliações)
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Crown className="w-5 h-5 text-amber-500" />
                    <span>Mestre: {rpgData.master.name}</span>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all text-lg">
                    <Sword className="w-5 h-5 mr-2" />
                    Entrar no RPG
                  </Button>
                  <Button
                    variant="outline"
                    className="border-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-slate-900 bg-slate-900/50 backdrop-blur-sm font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all text-lg"
                  >
                    <MessageSquare className="w-5 h-5 mr-2" />
                    Chat
                  </Button>
                  <Button
                    variant="outline"
                    className="border-2 border-slate-400 text-slate-300 hover:bg-slate-700 bg-slate-900/50 backdrop-blur-sm font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all text-lg"
                  >
                    <Star className="w-5 h-5 mr-2" />
                    Favoritar
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-7 bg-slate-800">
                <TabsTrigger
                  value="overview"
                  className="data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900"
                >
                  Visão Geral
                </TabsTrigger>
                <TabsTrigger
                  value="characters"
                  className="data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900"
                >
                  Personagens
                </TabsTrigger>
                <TabsTrigger
                  value="organizations"
                  className="data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900"
                >
                  Organizações
                </TabsTrigger>
                <TabsTrigger
                  value="world"
                  className="data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900"
                >
                  Mundo
                </TabsTrigger>
                <TabsTrigger
                  value="powers"
                  className="data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900"
                >
                  Poderes
                </TabsTrigger>
                <TabsTrigger
                  value="events"
                  className="data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900"
                >
                  Eventos
                </TabsTrigger>
                <TabsTrigger
                  value="rules"
                  className="data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900"
                >
                  Regras
                </TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-6">
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white">Sobre o RPG</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-300 leading-relaxed">{rpgData.description}</p>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <Settings className="w-5 h-5 mr-2 text-amber-500" />
                        Módulos Ativos
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-3">
                        {Object.entries({
                          characters: { name: "Personagens", icon: Users },
                          npcs: { name: "NPCs", icon: Shield },
                          organizations: { name: "Organizações", icon: Crown },
                          locations: { name: "Localizações", icon: MapPin },
                          powers: { name: "Poderes", icon: Zap },
                          events: { name: "Eventos", icon: Calendar },
                          timeline: { name: "Timeline", icon: Clock },
                          rules: { name: "Regras", icon: FileText },
                        }).map(([key, module]) => (
                          <div
                            key={key}
                            className={`flex items-center space-x-2 p-2 rounded ${
                              rpgData.modules[key as keyof typeof rpgData.modules]
                                ? "bg-green-500/20 text-green-400"
                                : "bg-slate-700 text-slate-500"
                            }`}
                          >
                            <module.icon className="w-4 h-4" />
                            <span className="text-sm">{module.name}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <Clock className="w-5 h-5 mr-2 text-amber-500" />
                        Atividade Recente
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {recentActivity.map((activity, index) => (
                          <div key={index} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0" />
                            <div className="flex-1">
                              <p className="text-slate-300 text-sm">
                                <span className="text-amber-500 font-medium">{activity.user}</span> {activity.action}
                              </p>
                              <p className="text-slate-500 text-xs">{activity.time}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Characters Tab */}
              <TabsContent value="characters" className="space-y-6">
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center justify-between">
                      <span className="flex items-center">
                        <Users className="w-5 h-5 mr-2 text-amber-500" />
                        Personagens Ativos
                      </span>
                      <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                        Criar Personagem
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12 text-slate-400">
                      <Users className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <h3 className="text-lg font-semibold mb-2">Nenhum personagem criado</h3>
                      <p>Crie seu primeiro personagem para começar a aventura!</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* World Tab */}
              <TabsContent value="organizations" className="space-y-6">
                <OrganizationsModule />
              </TabsContent>

              <TabsContent value="world" className="space-y-6">
                <WorldsModule />
              </TabsContent>

              {/* Events Tab */}
              <TabsContent value="powers" className="space-y-6">
                <PowersModule />
              </TabsContent>

              <TabsContent value="events" className="space-y-6">
                <EventsModule />
              </TabsContent>

              {/* Rules Tab */}
              <TabsContent value="rules" className="space-y-6">
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <FileText className="w-5 h-5 mr-2 text-amber-500" />
                      Regras do RPG
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12 text-slate-400">
                      <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <h3 className="text-lg font-semibold mb-2">Regras em Preparação</h3>
                      <p>O mestre está finalizando as regras do jogo.</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Master Info */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Crown className="w-5 h-5 mr-2 text-amber-500" />
                  Mestre
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarImage src={rpgData.master.avatar || "/placeholder.svg"} />
                    <AvatarFallback>ML</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-white font-medium">{rpgData.master.name}</p>
                    <p className="text-slate-400 text-sm">{rpgData.master.level}</p>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full mt-4 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-slate-900 bg-transparent"
                >
                  Enviar Mensagem
                </Button>
              </CardContent>
            </Card>

            {/* Online Players */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center justify-between">
                  <span className="flex items-center">
                    <Users className="w-5 h-5 mr-2 text-amber-500" />
                    Jogadores Online
                  </span>
                  <Badge variant="outline" className="text-green-400 border-green-400">
                    {onlinePlayers.filter((p) => p.status === "online").length} online
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {onlinePlayers.map((player, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="relative">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={player.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{player.name[0]}</AvatarFallback>
                        </Avatar>
                        <div
                          className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-slate-800 ${
                            player.status === "online" ? "bg-green-500" : "bg-yellow-500"
                          }`}
                        />
                      </div>
                      <span className="text-slate-300 text-sm">{player.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* RPG Stats */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Estatísticas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-slate-400">Criado em:</span>
                  <span className="text-white">{new Date(rpgData.stats.created).toLocaleDateString("pt-BR")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Última atividade:</span>
                  <span className="text-white">{new Date(rpgData.stats.lastActivity).toLocaleDateString("pt-BR")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Total de jogadores:</span>
                  <span className="text-white">{rpgData.stats.players}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Avaliação:</span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-amber-500 fill-current" />
                    <span className="text-white">{rpgData.stats.rating}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

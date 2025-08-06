"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Users, Crown, Star, Filter, Shield, Eye, Lock, Globe, Sword, Scroll } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const rpgList = [
  {
    id: 1,
    title: "Grande Linha dos Piratas",
    description:
      "Aventure-se pelos mares mais perigosos em busca do One Piece. Um mundo vasto com ilhas únicas, poderes místicos e batalhas épicas.",
    image: "/placeholder.svg?height=200&width=300",
    players: 156,
    maxPlayers: 200,
    master: "Monkey D. Luffy",
    category: "Pirata",
    status: "Ativo",
    visibility: "public",
    premium: true,
    rating: 4.8,
  },
  {
    id: 2,
    title: "Reino de Alabasta",
    description:
      "Intrigas políticas e batalhas no deserto. Explore as areias douradas e descubra os segredos da família real.",
    image: "/placeholder.svg?height=200&width=300",
    players: 89,
    maxPlayers: 100,
    master: "Nefertari Vivi",
    category: "Político",
    status: "Ativo",
    visibility: "public",
    premium: false,
    rating: 4.6,
  },
  {
    id: 3,
    title: "Ilha do Céu",
    description:
      "Explore as nuvens e descubra os segredos celestiais. Um mundo suspenso onde a gravidade é apenas uma sugestão.",
    image: "/placeholder.svg?height=200&width=300",
    players: 234,
    maxPlayers: 300,
    master: "Enel",
    category: "Fantasia",
    status: "Ativo",
    visibility: "public",
    premium: true,
    rating: 4.9,
  },
  {
    id: 4,
    title: "Water 7",
    description:
      "A cidade dos construtores navais. Participe de intrigas urbanas e construa os navios mais incríveis dos mares.",
    image: "/placeholder.svg?height=200&width=300",
    players: 67,
    maxPlayers: 80,
    master: "Iceburg",
    category: "Urbano",
    status: "Ativo",
    visibility: "approval",
    premium: false,
    rating: 4.4,
  },
  {
    id: 5,
    title: "Thriller Bark",
    description: "Uma aventura sombria em um navio fantasma gigante. Enfrente zumbis, sombras e criaturas das trevas.",
    image: "/placeholder.svg?height=200&width=300",
    players: 45,
    maxPlayers: 60,
    master: "Gecko Moria",
    category: "Terror",
    status: "Ativo",
    visibility: "private",
    premium: false,
    rating: 4.2,
  },
  {
    id: 6,
    title: "Marineford",
    description:
      "A grande guerra! Participe do conflito mais épico entre piratas e marines. Cada decisão pode mudar o mundo.",
    image: "/placeholder.svg?height=200&width=300",
    players: 312,
    maxPlayers: 500,
    master: "Sengoku",
    category: "Guerra",
    status: "Ativo",
    visibility: "public",
    premium: true,
    rating: 4.7,
  },
]

const categories = ["Todos", "Pirata", "Fantasia", "Político", "Urbano", "Terror", "Guerra"]
const statusOptions = ["Todos", "Ativo", "Pausado", "Finalizado"]

export default function ExplorePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Todos")
  const [selectedStatus, setSelectedStatus] = useState("Todos")
  const [showFilters, setShowFilters] = useState(false)

  const filteredRPGs = rpgList.filter((rpg) => {
    const matchesSearch =
      rpg.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rpg.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "Todos" || rpg.category === selectedCategory
    const matchesStatus = selectedStatus === "Todos" || rpg.status === selectedStatus

    return matchesSearch && matchesCategory && matchesStatus
  })

  const getVisibilityIcon = (visibility: string) => {
    switch (visibility) {
      case "public":
        return <Globe className="w-4 h-4" />
      case "private":
        return <Lock className="w-4 h-4" />
      case "approval":
        return <Eye className="w-4 h-4" />
      default:
        return <Globe className="w-4 h-4" />
    }
  }

  const getVisibilityText = (visibility: string) => {
    switch (visibility) {
      case "public":
        return "Público"
      case "private":
        return "Privado"
      case "approval":
        return "Aprovação"
      default:
        return "Público"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-amber-950 to-slate-800">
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
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-amber-100 hover:text-amber-300 transition-colors font-medium">
                Taverna
              </Link>
              <Link href="/explore" className="text-amber-300 font-bold text-lg">
                Explorar RPGs
              </Link>
              <Link href="/create" className="text-amber-100 hover:text-amber-300 transition-colors font-medium">
                Criar RPG
              </Link>
              <Link href="/rules" className="text-amber-100 hover:text-amber-300 transition-colors font-medium">
                Regras
              </Link>
              <Link href="/premium" className="text-amber-100 hover:text-amber-300 transition-colors font-medium">
                Premium
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                className="border-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-slate-900 bg-transparent font-semibold px-6 py-2 rounded-lg shadow-md hover:shadow-lg transition-all"
              >
                Entrar
              </Button>
              <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold px-6 py-2 rounded-lg shadow-md hover:shadow-lg transition-all">
                Registrar
              </Button>
            </div>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-amber-400 mb-6 font-serif">Explorar RPGs</h1>
          <p className="text-xl text-amber-100 max-w-3xl mx-auto leading-relaxed font-medium">
            Descubra mundos incríveis criados por mestres apaixonados. Encontre sua próxima aventura épica na maior
            taverna virtual do mundo!
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-2 border-amber-600/30 rounded-xl p-8 mb-12 shadow-xl backdrop-blur-sm">
          <div className="flex flex-col lg:flex-row gap-6 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-amber-400 w-6 h-6" />
              <Input
                placeholder="Buscar RPGs por nome ou descrição..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 bg-slate-700/50 border-2 border-amber-600/30 text-amber-100 placeholder-amber-300/60 h-12 text-lg rounded-lg focus:border-amber-400 transition-all"
              />
            </div>

            <div className="flex gap-4 items-center">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48 bg-slate-700/50 border-2 border-amber-600/30 text-amber-100 h-12 rounded-lg">
                  <SelectValue placeholder="Categoria" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-amber-600/30">
                  {categories.map((category) => (
                    <SelectItem key={category} value={category} className="text-amber-100 hover:bg-amber-600/20">
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-48 bg-slate-700/50 border-2 border-amber-600/30 text-amber-100 h-12 rounded-lg">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-amber-600/30">
                  {statusOptions.map((status) => (
                    <SelectItem key={status} value={status} className="text-amber-100 hover:bg-amber-600/20">
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="border-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-slate-900 h-12 px-6 rounded-lg font-semibold"
              >
                <Filter className="w-5 h-5 mr-2" />
                Filtros
              </Button>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-6 text-amber-200 text-lg font-medium">
            <Scroll className="w-5 h-5 inline mr-2" />
            Encontrados {filteredRPGs.length} RPGs épicos
          </div>
        </div>

        {/* RPG Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRPGs.map((rpg) => (
            <Card
              key={rpg.id}
              className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-2 border-amber-600/30 hover:border-amber-400/60 transition-all duration-300 hover:transform hover:scale-105 shadow-xl hover:shadow-2xl backdrop-blur-sm"
            >
              <div className="relative">
                <Image
                  src={rpg.image || "/placeholder.svg"}
                  alt={rpg.title}
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="absolute top-3 right-3 flex gap-2">
                  {rpg.premium && (
                    <Badge className="bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 hover:from-amber-600 hover:to-amber-700 font-bold shadow-lg">
                      <Crown className="w-3 h-3 mr-1" />
                      Premium
                    </Badge>
                  )}
                  <Badge variant="outline" className="bg-slate-900/90 text-amber-100 border-amber-400/50 font-semibold">
                    {getVisibilityIcon(rpg.visibility)}
                    <span className="ml-1">{getVisibilityText(rpg.visibility)}</span>
                  </Badge>
                </div>
                <div className="absolute top-3 left-3">
                  <Badge className="bg-gradient-to-r from-red-600 to-red-700 text-white font-bold shadow-lg">
                    {rpg.category}
                  </Badge>
                </div>
              </div>

              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-amber-100 text-xl font-serif">{rpg.title}</CardTitle>
                  <div className="flex items-center space-x-1">
                    <Star className="w-5 h-5 text-amber-400 fill-current" />
                    <span className="text-amber-400 font-bold">{rpg.rating}</span>
                  </div>
                </div>
                <CardDescription className="text-amber-200/80 line-clamp-3 leading-relaxed">
                  {rpg.description}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2 text-amber-200">
                      <Users className="w-5 h-5 text-amber-400" />
                      <span className="font-medium">
                        {rpg.players}/{rpg.maxPlayers} aventureiros
                      </span>
                    </div>
                    <Badge variant="outline" className="text-green-400 border-green-400 font-semibold">
                      {rpg.status}
                    </Badge>
                  </div>

                  <div className="text-sm text-amber-200/80">
                    <Crown className="w-4 h-4 inline mr-2 text-amber-400" />
                    <span className="font-medium">Mestre: {rpg.master}</span>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      size="sm"
                      className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all"
                      asChild
                    >
                      <Link href={`/rpg/${rpg.id}`}>
                        <Sword className="w-4 h-4 mr-2" />
                        Entrar no RPG
                      </Link>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-slate-900 bg-transparent rounded-lg shadow-md hover:shadow-lg transition-all"
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredRPGs.length === 0 && (
          <div className="text-center py-16">
            <div className="text-amber-200/60 mb-6">
              <Search className="w-20 h-20 mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-4 font-serif">Nenhum RPG encontrado</h3>
              <p className="text-lg">Tente ajustar seus filtros de busca ou explore outras categorias.</p>
            </div>
            <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all text-lg mt-6">
              <Link href="/create" className="flex items-center">
                <Sword className="w-5 h-5 mr-2" />
                Criar seu Próprio RPG
              </Link>
            </Button>
          </div>
        )}

        {/* Load More */}
        {filteredRPGs.length > 0 && (
          <div className="text-center mt-12">
            <Button
              variant="outline"
              className="border-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-slate-900 bg-transparent font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all text-lg"
            >
              <Scroll className="w-5 h-5 mr-2" />
              Carregar Mais RPGs
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

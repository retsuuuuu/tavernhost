"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sword, Users, Crown, ChevronLeft, ChevronRight, Shield, Map, Scroll, Flame } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const featuredRPGs = [
  {
    id: 1,
    title: "Grande Linha dos Piratas",
    description: "Aventure-se pelos mares mais perigosos em busca do One Piece",
    image: "/placeholder.svg?height=400&width=800",
    players: 156,
    master: "Monkey D. Luffy",
    premium: true,
  },
  {
    id: 2,
    title: "Reino de Alabasta",
    description: "Intrigas políticas e batalhas épicas no deserto",
    image: "/placeholder.svg?height=400&width=800",
    players: 89,
    master: "Nefertari Vivi",
    premium: true,
  },
  {
    id: 3,
    title: "Ilha do Céu",
    description: "Explore as nuvens e descubra os segredos celestiais",
    image: "/placeholder.svg?height=400&width=800",
    players: 234,
    master: "Enel",
    premium: true,
  },
]

const features = [
  {
    icon: Scroll,
    title: "Fichas Personalizáveis",
    description: "Crie fichas únicas para seus personagens com campos customizáveis",
    link: "/characters",
  },
  {
    icon: Shield,
    title: "Organizações & Tripulações",
    description: "Forme alianças, guildas e tripulações com hierarquias complexas",
    link: "/organizations",
  },
  {
    icon: Map,
    title: "Mundos Expansivos",
    description: "Construa territórios, ilhas e reinos com mapas interativos",
    link: "/worlds",
  },
  {
    icon: Crown,
    title: "Poderes & Habilidades",
    description: "Sistema completo para Akuma no Mi, magias e habilidades especiais",
    link: "/powers",
  },
  {
    icon: Users,
    title: "NPCs Inteligentes",
    description: "Gerencie personagens não-jogáveis com histórias e motivações",
    link: "/npcs",
  },
  {
    icon: Flame,
    title: "Eventos Globais",
    description: "Organize batalhas épicas e eventos que afetam todo o mundo",
    link: "/events",
  },
]

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredRPGs.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredRPGs.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredRPGs.length) % featuredRPGs.length)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-amber-950 to-slate-800">
      {/* Header */}
      <header className="border-b border-amber-400/30 bg-slate-900/90 backdrop-blur-sm sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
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
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-amber-100 hover:text-amber-300 transition-colors font-medium">
                Taverna
              </Link>
              <Link href="/explore" className="text-amber-100 hover:text-amber-300 transition-colors font-medium">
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

      {/* Hero Banner */}
      <section className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={featuredRPGs[currentSlide].image || "/placeholder.svg"}
            alt={featuredRPGs[currentSlide].title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
        </div>

        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            {featuredRPGs[currentSlide].premium && (
              <Badge className="mb-4 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 hover:from-amber-600 hover:to-amber-700 font-semibold px-4 py-2 rounded-full shadow-lg">
                <Crown className="w-4 h-4 mr-2" />
                RPG Premium
              </Badge>
            )}
            <h1 className="text-6xl font-bold mb-6 text-shadow-lg font-serif leading-tight">
              {featuredRPGs[currentSlide].title}
            </h1>
            <p className="text-xl mb-8 text-amber-100 leading-relaxed font-medium">
              {featuredRPGs[currentSlide].description}
            </p>
            <div className="flex items-center space-x-8 mb-8">
              <div className="flex items-center space-x-3">
                <Users className="w-6 h-6 text-amber-400" />
                <span className="text-lg font-medium">{featuredRPGs[currentSlide].players} aventureiros</span>
              </div>
              <div className="flex items-center space-x-3">
                <Crown className="w-6 h-6 text-amber-400" />
                <span className="text-lg font-medium">Mestre: {featuredRPGs[currentSlide].master}</span>
              </div>
            </div>
            <div className="flex space-x-6">
              <Button
                size="lg"
                className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all text-lg"
              >
                <Sword className="w-5 h-5 mr-2" />
                Entrar na Aventura
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-slate-900 bg-slate-900/50 backdrop-blur-sm font-bold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all text-lg"
              >
                <Scroll className="w-5 h-5 mr-2" />
                Saber Mais
              </Button>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-slate-900/70 hover:bg-slate-900/90 text-amber-400 p-3 rounded-full transition-all shadow-lg hover:shadow-xl"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-slate-900/70 hover:bg-slate-900/90 text-amber-400 p-3 rounded-full transition-all shadow-lg hover:shadow-xl"
        >
          <ChevronRight className="w-8 h-8" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {featuredRPGs.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-4 h-4 rounded-full transition-all shadow-md ${
                index === currentSlide ? "bg-amber-400 shadow-lg" : "bg-white/50 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-gradient-to-b from-slate-800/50 to-amber-950/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-amber-400 mb-6 font-serif">Bem-vindo à TavernHost</h2>
            <p className="text-xl text-amber-100 max-w-4xl mx-auto leading-relaxed font-medium">
              A maior taverna virtual do mundo para RPGs por texto. Crie mundos épicos, gerencie aventuras inesquecíveis
              e conecte-se com milhares de aventureiros apaixonados por narrativas fantásticas.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-2 border-amber-600/30 hover:border-amber-500/60 transition-all shadow-lg hover:shadow-xl backdrop-blur-sm"
              >
                <Link href={feature.link} className="block">
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto mb-4 p-4 bg-gradient-to-br from-amber-500/20 to-amber-600/20 rounded-full border border-amber-500/30 hover:border-amber-400/50 transition-all cursor-pointer hover:scale-105">
                      <feature.icon className="w-12 h-12 text-amber-400" />
                    </div>
                    <CardTitle className="text-amber-100 text-xl font-serif hover:text-amber-300 transition-colors">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-amber-200/80 text-center leading-relaxed hover:text-amber-100 transition-colors">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-red-700 via-red-600 to-amber-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=400&width=1200')] opacity-10 bg-cover bg-center" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-5xl font-bold text-white mb-6 font-serif drop-shadow-lg">
            Pronto para Sua Grande Aventura?
          </h2>
          <p className="text-xl text-white/95 mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
            Junte-se a milhares de mestres e aventureiros. Crie seu mundo, conte sua história e viva aventuras épicas na
            maior taverna virtual do mundo.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              size="lg"
              className="bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold px-10 py-4 rounded-lg shadow-xl hover:shadow-2xl transition-all text-lg border border-amber-400/30"
            >
              <Sword className="w-6 h-6 mr-3" />
              Criar seu RPG
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-red-600 bg-transparent font-bold px-10 py-4 rounded-lg shadow-xl hover:shadow-2xl transition-all text-lg"
            >
              <Users className="w-6 h-6 mr-3" />
              Explorar RPGs
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-amber-600 bg-transparent font-bold px-10 py-4 rounded-lg shadow-xl hover:shadow-2xl transition-all text-lg"
            >
              <Crown className="w-6 h-6 mr-3" />
              Ver Planos Premium
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t-2 border-amber-600/30 py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative">
                  <Shield className="h-8 w-8 text-amber-400" />
                  <Sword className="h-5 w-5 text-amber-300 absolute top-1.5 left-1.5" />
                </div>
                <div>
                  <span className="text-2xl font-bold text-amber-400 font-serif">TavernHost</span>
                  <p className="text-xs text-amber-200/80">Sua Taverna Virtual</p>
                </div>
              </div>
              <p className="text-amber-200/80 leading-relaxed">
                A plataforma definitiva para RPGs por texto com temática medieval e fantasia épica.
              </p>
            </div>
            <div>
              <h3 className="text-amber-100 font-bold mb-6 text-lg font-serif">Plataforma</h3>
              <ul className="space-y-3 text-amber-200/80">
                <li>
                  <Link href="/explore" className="hover:text-amber-300 transition-colors font-medium">
                    Explorar RPGs
                  </Link>
                </li>
                <li>
                  <Link href="/create" className="hover:text-amber-300 transition-colors font-medium">
                    Criar RPG
                  </Link>
                </li>
                <li>
                  <Link href="/premium" className="hover:text-amber-300 transition-colors font-medium">
                    Planos Premium
                  </Link>
                </li>
                <li>
                  <Link href="/rules" className="hover:text-amber-300 transition-colors font-medium">
                    Regras
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-amber-100 font-bold mb-6 text-lg font-serif">Suporte</h3>
              <ul className="space-y-3 text-amber-200/80">
                <li>
                  <Link href="/help" className="hover:text-amber-300 transition-colors font-medium">
                    Central de Ajuda
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-amber-300 transition-colors font-medium">
                    Contato
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-amber-300 transition-colors font-medium">
                    Termos de Uso
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-amber-300 transition-colors font-medium">
                    Privacidade
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-amber-100 font-bold mb-6 text-lg font-serif">Comunidade</h3>
              <ul className="space-y-3 text-amber-200/80">
                <li>
                  <Link href="#" className="hover:text-amber-300 transition-colors font-medium">
                    Discord
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-amber-300 transition-colors font-medium">
                    Twitter
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-amber-300 transition-colors font-medium">
                    Instagram
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-amber-300 transition-colors font-medium">
                    YouTube
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-amber-600/30 mt-12 pt-8 text-center text-amber-200/80">
            <p className="font-medium">&copy; 2024 TavernHost. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Anchor, Upload, Palette, Settings, Users, Crown, Globe, Lock, Eye, Wand2 } from "lucide-react"
import Link from "next/link"

const themes = [
  { id: "pirate", name: "Pirata", colors: ["#DC2626", "#F59E0B", "#1E3A8A"] },
  { id: "fantasy", name: "Fantasia", colors: ["#7C3AED", "#EC4899", "#10B981"] },
  { id: "medieval", name: "Medieval", colors: ["#92400E", "#D97706", "#374151"] },
  { id: "modern", name: "Moderno", colors: ["#1F2937", "#6B7280", "#3B82F6"] },
  { id: "cyberpunk", name: "Cyberpunk", colors: ["#EF4444", "#8B5CF6", "#06B6D4"] },
  { id: "steampunk", name: "Steampunk", colors: ["#A16207", "#DC2626", "#374151"] },
]

const categories = [
  "Pirata",
  "Fantasia Medieval",
  "Ficção Científica",
  "Terror",
  "Mistério",
  "Aventura",
  "Romance",
  "Guerra",
  "Político",
  "Urbano",
  "Sobrenatural",
]

export default function CreateRPGPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    maxPlayers: 50,
    visibility: "public",
    requiresApproval: false,
    theme: "pirate",
    customColors: {
      primary: "#DC2626",
      secondary: "#F59E0B",
      accent: "#1E3A8A",
    },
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
  })

  const [currentStep, setCurrentStep] = useState("basic")

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleModuleToggle = (module: string) => {
    setFormData((prev) => ({
      ...prev,
      modules: {
        ...prev.modules,
        [module]: !prev.modules[module as keyof typeof prev.modules],
      },
    }))
  }

  const handleThemeChange = (themeId: string) => {
    const theme = themes.find((t) => t.id === themeId)
    if (theme) {
      setFormData((prev) => ({
        ...prev,
        theme: themeId,
        customColors: {
          primary: theme.colors[0],
          secondary: theme.colors[1],
          accent: theme.colors[2],
        },
      }))
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-800">
      {/* Header */}
      <header className="border-b border-amber-500/20 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <Anchor className="h-8 w-8 text-amber-500" />
              <span className="text-2xl font-bold text-amber-500">RPG Seas</span>
            </Link>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-slate-200 hover:text-amber-500 transition-colors">
                Home
              </Link>
              <Link href="/explore" className="text-slate-200 hover:text-amber-500 transition-colors">
                Explorar RPGs
              </Link>
              <Link href="/create" className="text-amber-500 font-semibold">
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

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Criar Novo RPG</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Dê vida ao seu mundo imaginário. Configure cada detalhe e comece sua jornada como mestre de RPG.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Tabs value={currentStep} onValueChange={setCurrentStep} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-slate-800">
              <TabsTrigger
                value="basic"
                className="data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900"
              >
                Básico
              </TabsTrigger>
              <TabsTrigger
                value="appearance"
                className="data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900"
              >
                Aparência
              </TabsTrigger>
              <TabsTrigger
                value="modules"
                className="data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900"
              >
                Módulos
              </TabsTrigger>
              <TabsTrigger
                value="settings"
                className="data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900"
              >
                Configurações
              </TabsTrigger>
            </TabsList>

            {/* Basic Information */}
            <TabsContent value="basic" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Wand2 className="w-5 h-5 mr-2 text-amber-500" />
                    Informações Básicas
                  </CardTitle>
                  <CardDescription className="text-slate-300">
                    Defina o nome, descrição e categoria do seu RPG
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-white">
                      Nome do RPG *
                    </Label>
                    <Input
                      id="title"
                      placeholder="Ex: Grande Linha dos Piratas"
                      value={formData.title}
                      onChange={(e) => handleInputChange("title", e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white placeholder-slate-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-white">
                      Descrição *
                    </Label>
                    <Textarea
                      id="description"
                      placeholder="Descreva o mundo, a ambientação e o que os jogadores podem esperar..."
                      value={formData.description}
                      onChange={(e) => handleInputChange("description", e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white placeholder-slate-400 min-h-32"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="category" className="text-white">
                        Categoria *
                      </Label>
                      <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                        <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                          <SelectValue placeholder="Selecione uma categoria" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="maxPlayers" className="text-white">
                        Máximo de Jogadores
                      </Label>
                      <Input
                        id="maxPlayers"
                        type="number"
                        min="1"
                        max="1000"
                        value={formData.maxPlayers}
                        onChange={(e) => handleInputChange("maxPlayers", Number.parseInt(e.target.value))}
                        className="bg-slate-700 border-slate-600 text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-white">Banner do RPG</Label>
                    <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center">
                      <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                      <p className="text-slate-400 mb-2">Clique para fazer upload ou arraste uma imagem</p>
                      <p className="text-sm text-slate-500">PNG, JPG até 5MB (1920x600px recomendado)</p>
                      <Button
                        variant="outline"
                        className="mt-4 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-slate-900 bg-transparent"
                      >
                        Escolher Arquivo
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Appearance */}
            <TabsContent value="appearance" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Palette className="w-5 h-5 mr-2 text-amber-500" />
                    Aparência e Tema
                  </CardTitle>
                  <CardDescription className="text-slate-300">
                    Personalize as cores e o tema visual do seu RPG
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <Label className="text-white">Tema Pré-definido</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {themes.map((theme) => (
                        <div
                          key={theme.id}
                          className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                            formData.theme === theme.id
                              ? "border-amber-500 bg-amber-500/10"
                              : "border-slate-600 hover:border-slate-500"
                          }`}
                          onClick={() => handleThemeChange(theme.id)}
                        >
                          <div className="flex space-x-2 mb-2">
                            {theme.colors.map((color, index) => (
                              <div key={index} className="w-6 h-6 rounded-full" style={{ backgroundColor: color }} />
                            ))}
                          </div>
                          <p className="text-white font-medium">{theme.name}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-white">Cores Personalizadas</Label>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label className="text-slate-300">Cor Primária</Label>
                        <div className="flex items-center space-x-2">
                          <input
                            type="color"
                            value={formData.customColors.primary}
                            onChange={(e) =>
                              handleInputChange("customColors", {
                                ...formData.customColors,
                                primary: e.target.value,
                              })
                            }
                            className="w-12 h-10 rounded border-slate-600"
                          />
                          <Input
                            value={formData.customColors.primary}
                            onChange={(e) =>
                              handleInputChange("customColors", {
                                ...formData.customColors,
                                primary: e.target.value,
                              })
                            }
                            className="bg-slate-700 border-slate-600 text-white"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-slate-300">Cor Secundária</Label>
                        <div className="flex items-center space-x-2">
                          <input
                            type="color"
                            value={formData.customColors.secondary}
                            onChange={(e) =>
                              handleInputChange("customColors", {
                                ...formData.customColors,
                                secondary: e.target.value,
                              })
                            }
                            className="w-12 h-10 rounded border-slate-600"
                          />
                          <Input
                            value={formData.customColors.secondary}
                            onChange={(e) =>
                              handleInputChange("customColors", {
                                ...formData.customColors,
                                secondary: e.target.value,
                              })
                            }
                            className="bg-slate-700 border-slate-600 text-white"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-slate-300">Cor de Destaque</Label>
                        <div className="flex items-center space-x-2">
                          <input
                            type="color"
                            value={formData.customColors.accent}
                            onChange={(e) =>
                              handleInputChange("customColors", {
                                ...formData.customColors,
                                accent: e.target.value,
                              })
                            }
                            className="w-12 h-10 rounded border-slate-600"
                          />
                          <Input
                            value={formData.customColors.accent}
                            onChange={(e) =>
                              handleInputChange("customColors", {
                                ...formData.customColors,
                                accent: e.target.value,
                              })
                            }
                            className="bg-slate-700 border-slate-600 text-white"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-white">Logo do RPG</Label>
                    <div className="border-2 border-dashed border-slate-600 rounded-lg p-6 text-center">
                      <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-slate-400 text-sm mb-2">Logo ou símbolo do RPG</p>
                      <p className="text-xs text-slate-500">PNG com fundo transparente (200x200px)</p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-2 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-slate-900 bg-transparent"
                      >
                        Upload Logo
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Modules */}
            <TabsContent value="modules" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Settings className="w-5 h-5 mr-2 text-amber-500" />
                    Módulos do RPG
                  </CardTitle>
                  <CardDescription className="text-slate-300">
                    Escolha quais funcionalidades estarão disponíveis no seu RPG
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {Object.entries({
                      characters: {
                        name: "Fichas de Personagem",
                        desc: "Sistema de criação e gerenciamento de personagens",
                      },
                      npcs: { name: "NPCs", desc: "Cadastro e organização de personagens não-jogáveis" },
                      organizations: {
                        name: "Organizações & Cargos",
                        desc: "Tripulações, guildas, facções e hierarquias",
                      },
                      locations: { name: "Localizações", desc: "Ilhas, reinos, cidades e territórios" },
                      powers: { name: "Poderes & Habilidades", desc: "Akuma no Mi, magias e habilidades especiais" },
                      events: { name: "Eventos Globais", desc: "Guerras, invasões e eventos que afetam o mundo" },
                      timeline: {
                        name: "Timeline Sincronizada",
                        desc: "Sistema de horário mundial para eventos simultâneos",
                      },
                      rules: { name: "Regras de Jogo", desc: "Documentação das regras e mecânicas do RPG" },
                    }).map(([key, module]) => (
                      <div key={key} className="flex items-start space-x-3 p-4 rounded-lg border border-slate-600">
                        <Switch
                          checked={formData.modules[key as keyof typeof formData.modules]}
                          onCheckedChange={() => handleModuleToggle(key)}
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <h3 className="text-white font-medium">{module.name}</h3>
                          <p className="text-slate-400 text-sm mt-1">{module.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Settings */}
            <TabsContent value="settings" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Users className="w-5 h-5 mr-2 text-amber-500" />
                    Configurações de Acesso
                  </CardTitle>
                  <CardDescription className="text-slate-300">
                    Defina como os jogadores podem acessar seu RPG
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <Label className="text-white">Visibilidade do RPG</Label>
                    <div className="space-y-3">
                      {[
                        {
                          value: "public",
                          icon: Globe,
                          label: "Público",
                          desc: "Qualquer pessoa pode ver e entrar no RPG",
                        },
                        {
                          value: "approval",
                          icon: Eye,
                          label: "Requer Aprovação",
                          desc: "Visível para todos, mas entrada precisa de aprovação",
                        },
                        {
                          value: "private",
                          icon: Lock,
                          label: "Privado",
                          desc: "Apenas jogadores convidados podem ver e entrar",
                        },
                      ].map((option) => (
                        <div
                          key={option.value}
                          className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                            formData.visibility === option.value
                              ? "border-amber-500 bg-amber-500/10"
                              : "border-slate-600 hover:border-slate-500"
                          }`}
                          onClick={() => handleInputChange("visibility", option.value)}
                        >
                          <div className="flex items-start space-x-3">
                            <option.icon className="w-5 h-5 text-amber-500 mt-0.5" />
                            <div>
                              <h3 className="text-white font-medium">{option.label}</h3>
                              <p className="text-slate-400 text-sm">{option.desc}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-lg border border-slate-600">
                    <div>
                      <h3 className="text-white font-medium">Aprovação Manual</h3>
                      <p className="text-slate-400 text-sm">Revisar manualmente cada novo jogador</p>
                    </div>
                    <Switch
                      checked={formData.requiresApproval}
                      onCheckedChange={(checked) => handleInputChange("requiresApproval", checked)}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Crown className="w-5 h-5 mr-2 text-amber-500" />
                    Recursos Premium
                  </CardTitle>
                  <CardDescription className="text-slate-300">
                    Desbloqueie funcionalidades avançadas com o plano Premium
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg border border-amber-500/50 bg-amber-500/5">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-white font-medium">Plano Premium</h3>
                        <Badge className="bg-amber-500 text-slate-900">
                          <Crown className="w-3 h-3 mr-1" />
                          Premium
                        </Badge>
                      </div>
                      <ul className="space-y-2 text-slate-300 text-sm">
                        <li>• RPGs ilimitados</li>
                        <li>• Destaque na página principal</li>
                        <li>• Personalização avançada</li>
                        <li>• Importação em massa de fichas</li>
                        <li>• Suporte prioritário</li>
                        <li>• Backup automático</li>
                      </ul>
                      <Button className="w-full mt-4 bg-amber-500 hover:bg-amber-600 text-slate-900">
                        Assinar Premium - R$ 19,90/mês
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Action Buttons */}
          <div className="flex justify-between items-center mt-8 p-6 bg-slate-800/50 rounded-lg">
            <Button
              variant="outline"
              onClick={() => {
                const steps = ["basic", "appearance", "modules", "settings"]
                const currentIndex = steps.indexOf(currentStep)
                if (currentIndex > 0) {
                  setCurrentStep(steps[currentIndex - 1])
                }
              }}
              disabled={currentStep === "basic"}
              className="border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              Anterior
            </Button>

            <div className="flex space-x-4">
              <Button
                variant="outline"
                className="border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-slate-900 bg-transparent"
              >
                Salvar Rascunho
              </Button>

              {currentStep === "settings" ? (
                <Button className="bg-red-600 hover:bg-red-700 text-white">Criar RPG</Button>
              ) : (
                <Button
                  onClick={() => {
                    const steps = ["basic", "appearance", "modules", "settings"]
                    const currentIndex = steps.indexOf(currentStep)
                    if (currentIndex < steps.length - 1) {
                      setCurrentStep(steps[currentIndex + 1])
                    }
                  }}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  Próximo
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

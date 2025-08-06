"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Zap,
  Plus,
  Edit,
  Trash2,
  Star,
  Flame,
  Wind,
  Mountain,
  Waves,
  Sun,
  Moon,
  Search,
  Crown,
  Users,
  Eye,
  BookOpen,
  Shield,
} from "lucide-react"

const powerTypes = [
  { value: "akuma", label: "Akuma no Mi", icon: Flame, color: "text-red-500" },
  { value: "haki", label: "Haki", icon: Star, color: "text-purple-500" },
  { value: "magic", label: "Magia", icon: Zap, color: "text-blue-500" },
  { value: "sword", label: "Técnica de Espada", icon: Mountain, color: "text-gray-500" },
  { value: "martial", label: "Arte Marcial", icon: Wind, color: "text-green-500" },
  { value: "elemental", label: "Elemental", icon: Waves, color: "text-cyan-500" },
  { value: "divine", label: "Divino", icon: Sun, color: "text-yellow-500" },
  { value: "cursed", label: "Amaldiçoado", icon: Moon, color: "text-indigo-500" },
]

const rarityLevels = [
  { value: "common", label: "Comum", color: "bg-gray-500", textColor: "text-gray-300" },
  { value: "uncommon", label: "Incomum", color: "bg-green-500", textColor: "text-green-300" },
  { value: "rare", label: "Raro", color: "bg-blue-500", textColor: "text-blue-300" },
  { value: "epic", label: "Épico", color: "bg-purple-500", textColor: "text-purple-300" },
  { value: "legendary", label: "Lendário", color: "bg-orange-500", textColor: "text-orange-300" },
  { value: "mythic", label: "Mítico", color: "bg-red-500", textColor: "text-red-300" },
]

const mockPowers = [
  {
    id: 1,
    name: "Gomu Gomu no Mi",
    type: "akuma",
    rarity: "legendary",
    description:
      "Fruta do Diabo que transforma o corpo do usuário em borracha, concedendo imunidade a ataques físicos e elétricos.",
    requirements: ["Nível 1", "Sem outras Akuma no Mi"],
    limitations: ["Vulnerável à água do mar", "Kairoseki anula os poderes", "Não pode nadar"],
    linkedCharacter: "Monkey D. Luffy",
    createdBy: "Eiichiro Oda",
    category: "Paramecia",
  },
  {
    id: 2,
    name: "Haki do Rei",
    type: "haki",
    rarity: "mythic",
    description: "Forma mais rara de Haki que permite ao usuário dominar a vontade de outros seres vivos.",
    requirements: ["Nível 50+", "Liderança Natural", "Força de Vontade Suprema"],
    limitations: ["Gasto extremo de energia", "Não funciona em usuários de Haki superior"],
    linkedCharacter: "Shanks",
    createdBy: "Eiichiro Oda",
    category: "Haoshoku",
  },
  {
    id: 3,
    name: "Santoryu",
    type: "sword",
    rarity: "epic",
    description: "Estilo de luta com três espadas desenvolvido por espadachins excepcionais.",
    requirements: ["Maestria em Espadas", "Força Física Excepcional", "Treinamento Intensivo"],
    limitations: ["Requer três espadas de qualidade", "Alto gasto de stamina"],
    linkedCharacter: "Roronoa Zoro",
    createdBy: "Roronoa Zoro",
    category: "Técnica de Combate",
  },
]

export function PowersModule() {
  const [powers, setPowers] = useState(mockPowers)
  const [selectedPower, setSelectedPower] = useState<any>(null)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterRarity, setFilterRarity] = useState("all")

  const [formData, setFormData] = useState({
    name: "",
    type: "",
    rarity: "common",
    description: "",
    requirements: "",
    limitations: "",
    linkedCharacter: "",
    category: "",
  })

  const filteredPowers = powers.filter((power) => {
    const matchesSearch =
      power.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      power.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || power.type === filterType
    const matchesRarity = filterRarity === "all" || power.rarity === filterRarity
    return matchesSearch && matchesType && matchesRarity
  })

  const handleCreatePower = () => {
    const newPower = {
      id: Date.now(),
      ...formData,
      requirements: formData.requirements
        .split(",")
        .map((r) => r.trim())
        .filter((r) => r),
      limitations: formData.limitations
        .split(",")
        .map((l) => l.trim())
        .filter((l) => l),
      createdBy: "Usuário Atual",
    }

    setPowers([...powers, newPower])
    setIsCreateModalOpen(false)
    setFormData({
      name: "",
      type: "",
      rarity: "common",
      description: "",
      requirements: "",
      limitations: "",
      linkedCharacter: "",
      category: "",
    })
  }

  const getPowerTypeInfo = (type: string) => {
    return powerTypes.find((t) => t.value === type) || powerTypes[0]
  }

  const getRarityInfo = (rarity: string) => {
    return rarityLevels.find((r) => r.value === rarity) || rarityLevels[0]
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-amber-400 mb-2 font-serif flex items-center">
            <Flame className="w-8 h-8 mr-3 text-amber-400" />
            Poderes & Habilidades
          </h2>
          <p className="text-amber-200/80 text-lg">Gerencie Akuma no Mi, magias, técnicas e habilidades especiais</p>
        </div>

        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all">
              <Plus className="w-5 h-5 mr-2" />
              Criar Novo Poder
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-600/50 rounded-xl shadow-2xl">
            <DialogHeader>
              <DialogTitle className="text-amber-400 text-2xl font-serif">Criar Novo Poder</DialogTitle>
              <DialogDescription className="text-amber-200/80 text-lg">
                Configure uma nova habilidade ou poder para seu mundo RPG
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-white">Nome do Poder *</Label>
                  <Input
                    placeholder="Ex: Gomu Gomu no Mi"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white">Tipo *</Label>
                  <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                    <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                      <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      {powerTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          <div className="flex items-center">
                            <type.icon className={`w-4 h-4 mr-2 ${type.color}`} />
                            {type.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-white">Raridade</Label>
                  <Select
                    value={formData.rarity}
                    onValueChange={(value) => setFormData({ ...formData, rarity: value })}
                  >
                    <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {rarityLevels.map((rarity) => (
                        <SelectItem key={rarity.value} value={rarity.value}>
                          <div className="flex items-center">
                            <div className={`w-3 h-3 rounded-full mr-2 ${rarity.color}`} />
                            {rarity.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-white">Categoria</Label>
                  <Input
                    placeholder="Ex: Paramecia, Logia, Zoan"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-white">Descrição Detalhada</Label>
                <Textarea
                  placeholder="Descreva o poder, seus efeitos e como funciona..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white min-h-24"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-white">Requisitos</Label>
                <Input
                  placeholder="Separados por vírgula (Ex: Nível 10, Força 50)"
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-white">Limitações e Fraquezas</Label>
                <Input
                  placeholder="Separadas por vírgula (Ex: Vulnerável à água, Alto gasto de energia)"
                  value={formData.limitations}
                  onChange={(e) => setFormData({ ...formData, limitations: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-white">Personagem Vinculado</Label>
                <Input
                  placeholder="Nome do personagem que possui este poder"
                  value={formData.linkedCharacter}
                  onChange={(e) => setFormData({ ...formData, linkedCharacter: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>

              <div className="flex justify-end space-x-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="border-slate-600 text-slate-300 hover:bg-slate-700"
                >
                  Cancelar
                </Button>
                <Button
                  type="button"
                  onClick={handleCreatePower}
                  disabled={!formData.name || !formData.type}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  Criar Poder
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <Input
            placeholder="Buscar poderes e habilidades..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-slate-700 border-slate-600 text-white"
          />
        </div>

        <div className="flex gap-4">
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-40 bg-slate-700 border-slate-600 text-white">
              <SelectValue placeholder="Tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos Tipos</SelectItem>
              {powerTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterRarity} onValueChange={setFilterRarity}>
            <SelectTrigger className="w-40 bg-slate-700 border-slate-600 text-white">
              <SelectValue placeholder="Raridade" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas Raridades</SelectItem>
              {rarityLevels.map((rarity) => (
                <SelectItem key={rarity.value} value={rarity.value}>
                  {rarity.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Powers Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPowers.map((power) => {
          const typeInfo = getPowerTypeInfo(power.type)
          const rarityInfo = getRarityInfo(power.rarity)

          return (
            <Card
              key={power.id}
              className="bg-slate-800/50 border-slate-700 hover:border-amber-500/50 transition-all cursor-pointer relative overflow-hidden"
              onClick={() => setSelectedPower(power)}
            >
              <div
                className={`absolute top-0 right-0 w-16 h-16 ${rarityInfo.color} opacity-10 transform rotate-45 translate-x-4 -translate-y-4`}
              />

              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <typeInfo.icon className={`w-8 h-8 ${typeInfo.color}`} />
                      <div
                        className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full ${rarityInfo.color} border-2 border-slate-800`}
                      />
                    </div>
                    <div>
                      <CardTitle className="text-white text-lg">{power.name}</CardTitle>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="outline" className={`text-xs ${rarityInfo.textColor} border-current`}>
                          {rarityInfo.label}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {typeInfo.label}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-1">
                    <Button size="sm" variant="ghost" className="text-slate-400 hover:text-amber-500">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-slate-400 hover:text-red-500">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                <CardDescription className="text-slate-300 line-clamp-3">{power.description}</CardDescription>

                {power.category && (
                  <div className="flex items-center space-x-2 text-sm">
                    <BookOpen className="w-4 h-4 text-amber-500" />
                    <span className="text-slate-400">Categoria: </span>
                    <span className="text-slate-300">{power.category}</span>
                  </div>
                )}

                {power.linkedCharacter && (
                  <div className="flex items-center space-x-2 text-sm">
                    <Users className="w-4 h-4 text-amber-500" />
                    <span className="text-slate-400">Usuário: </span>
                    <span className="text-slate-300">{power.linkedCharacter}</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{power.requirements.length} requisitos</span>
                  <span>{power.limitations.length} limitações</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Empty State */}
      {filteredPowers.length === 0 && (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="text-center py-12">
            <Zap className="w-16 h-16 text-slate-400 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold text-white mb-2">
              {searchTerm || filterType !== "all" || filterRarity !== "all"
                ? "Nenhum poder encontrado"
                : "Nenhum poder criado"}
            </h3>
            <p className="text-slate-400 mb-4">
              {searchTerm || filterType !== "all" || filterRarity !== "all"
                ? "Tente ajustar seus filtros de busca"
                : "Crie seu primeiro poder ou habilidade especial"}
            </p>
            {!searchTerm && filterType === "all" && filterRarity === "all" && (
              <Button onClick={() => setIsCreateModalOpen(true)} className="bg-red-600 hover:bg-red-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Criar Primeiro Poder
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Power Detail Modal */}
      {selectedPower && (
        <Dialog open={!!selectedPower} onOpenChange={() => setSelectedPower(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-800 border-slate-700">
            <DialogHeader>
              <div className="flex items-center space-x-4">
                {(() => {
                  const typeInfo = getPowerTypeInfo(selectedPower.type)
                  const rarityInfo = getRarityInfo(selectedPower.rarity)
                  return (
                    <>
                      <div className="relative">
                        <typeInfo.icon className={`w-12 h-12 ${typeInfo.color}`} />
                        <div
                          className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full ${rarityInfo.color} border-2 border-slate-800 flex items-center justify-center`}
                        >
                          <Star className="w-3 h-3 text-white" />
                        </div>
                      </div>
                      <div>
                        <DialogTitle className="text-white text-2xl">{selectedPower.name}</DialogTitle>
                        <DialogDescription className="text-slate-400 flex items-center space-x-4 mt-1">
                          <span>{typeInfo.label}</span>
                          <Badge className={`${rarityInfo.color} text-white`}>{rarityInfo.label}</Badge>
                          {selectedPower.category && <span className="text-amber-500">{selectedPower.category}</span>}
                        </DialogDescription>
                      </div>
                    </>
                  )
                })()}
              </div>
            </DialogHeader>

            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList className="grid w-full grid-cols-4 bg-slate-700">
                <TabsTrigger value="overview">Visão Geral</TabsTrigger>
                <TabsTrigger value="requirements">Requisitos</TabsTrigger>
                <TabsTrigger value="limitations">Limitações</TabsTrigger>
                <TabsTrigger value="usage">Uso</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="space-y-4">
                  <div>
                    <Label className="text-white font-medium">Descrição Completa</Label>
                    <p className="text-slate-300 mt-2 leading-relaxed">{selectedPower.description}</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-white font-medium">Informações Básicas</Label>
                      <div className="mt-2 space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Tipo:</span>
                          <span className="text-slate-300">{getPowerTypeInfo(selectedPower.type).label}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Raridade:</span>
                          <span className={getRarityInfo(selectedPower.rarity).textColor}>
                            {getRarityInfo(selectedPower.rarity).label}
                          </span>
                        </div>
                        {selectedPower.category && (
                          <div className="flex justify-between">
                            <span className="text-slate-400">Categoria:</span>
                            <span className="text-slate-300">{selectedPower.category}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span className="text-slate-400">Criado por:</span>
                          <span className="text-slate-300">{selectedPower.createdBy}</span>
                        </div>
                      </div>
                    </div>

                    {selectedPower.linkedCharacter && (
                      <div>
                        <Label className="text-white font-medium">Usuário Atual</Label>
                        <div className="mt-2 p-3 bg-slate-700/50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <Users className="w-5 h-5 text-amber-500" />
                            <span className="text-slate-300">{selectedPower.linkedCharacter}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="requirements" className="space-y-4">
                <div>
                  <Label className="text-white font-medium mb-3 block">Requisitos para Obter</Label>
                  <div className="space-y-2">
                    {selectedPower.requirements.map((req: string, index: number) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-slate-700/50 rounded-lg">
                        <div className="w-2 h-2 bg-green-500 rounded-full" />
                        <span className="text-slate-300">{req}</span>
                      </div>
                    ))}
                  </div>
                  {selectedPower.requirements.length === 0 && (
                    <div className="text-center py-8 text-slate-400">
                      <Crown className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>Nenhum requisito específico definido</p>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="limitations" className="space-y-4">
                <div>
                  <Label className="text-white font-medium mb-3 block">Limitações e Fraquezas</Label>
                  <div className="space-y-2">
                    {selectedPower.limitations.map((limitation: string, index: number) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-slate-700/50 rounded-lg">
                        <div className="w-2 h-2 bg-red-500 rounded-full" />
                        <span className="text-slate-300">{limitation}</span>
                      </div>
                    ))}
                  </div>
                  {selectedPower.limitations.length === 0 && (
                    <div className="text-center py-8 text-slate-400">
                      <Shield className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>Nenhuma limitação específica definida</p>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="usage" className="space-y-4">
                <div className="text-center py-8 text-slate-400">
                  <Eye className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Estatísticas de uso e histórico serão implementadas em versões futuras</p>
                </div>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}

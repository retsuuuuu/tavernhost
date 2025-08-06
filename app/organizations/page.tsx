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
  Crown,
  Users,
  Plus,
  Edit,
  Trash2,
  Shield,
  Sword,
  Flag,
  MapPin,
  Heart,
  Handshake,
  Zap,
  X,
  Upload,
  Search,
  ArrowLeft,
} from "lucide-react"
import Link from "next/link"

const organizationTypes = [
  "Tripulação Pirata",
  "Guilda de Mercadores",
  "Clã Ninja",
  "Facção Revolucionária",
  "Exército Imperial",
  "Governo Local",
  "Ordem Religiosa",
  "Sociedade Secreta",
  "Casa Nobre",
  "Corporação",
  "Seita Mística",
  "Aliança Militar",
]

const relationshipTypes = [
  { value: "ally", label: "Aliança", icon: Handshake, color: "text-green-500" },
  { value: "friend", label: "Amizade", icon: Heart, color: "text-blue-500" },
  { value: "neutral", label: "Neutralidade", icon: Shield, color: "text-gray-500" },
  { value: "rival", label: "Rivalidade", icon: Zap, color: "text-yellow-500" },
  { value: "enemy", label: "Guerra", icon: Sword, color: "text-red-500" },
]

const mockOrganizations = [
  {
    id: 1,
    name: "Piratas do Chapéu de Palha",
    type: "Tripulação Pirata",
    emblem: "/placeholder.svg?height=80&width=80",
    color: "#DC2626",
    description:
      "Uma tripulação pirata lendária em busca do One Piece, conhecida por sua lealdade e determinação inabalável.",
    location: "Thousand Sunny - Grand Line",
    founder: "Monkey D. Luffy",
    memberCount: 10,
    hierarchy: [
      { rank: "Capitão", members: ["Monkey D. Luffy"], permissions: ["Todas"] },
      { rank: "Imediato", members: ["Roronoa Zoro"], permissions: ["Combate", "Navegação"] },
      { rank: "Navegadora", members: ["Nami"], permissions: ["Navegação", "Tesouro"] },
      { rank: "Atirador", members: ["Usopp"], permissions: ["Combate", "Engenharia"] },
      { rank: "Cozinheiro", members: ["Sanji"], permissions: ["Suprimentos", "Combate"] },
    ],
    relationships: [
      { orgId: 2, type: "ally", name: "Aliança Heart", description: "Aliança estratégica contra inimigos comuns" },
      { orgId: 3, type: "enemy", name: "Marinha", description: "Conflito ideológico sobre liberdade nos mares" },
    ],
    createdAt: "2023-06-15",
    status: "Ativa",
  },
  {
    id: 2,
    name: "Aliança Heart",
    type: "Tripulação Pirata",
    emblem: "/placeholder.svg?height=80&width=80",
    color: "#F59E0B",
    description:
      "Tripulação médica liderada por Trafalgar Law, especializada em operações cirúrgicas e estratégias complexas.",
    location: "Polar Tang - Novo Mundo",
    founder: "Trafalgar D. Water Law",
    memberCount: 20,
    hierarchy: [
      { rank: "Capitão", members: ["Trafalgar Law"], permissions: ["Todas"] },
      { rank: "Navegador", members: ["Bepo"], permissions: ["Navegação"] },
      { rank: "Engenheiro", members: ["Penguin"], permissions: ["Manutenção"] },
    ],
    relationships: [
      { orgId: 1, type: "ally", name: "Piratas do Chapéu de Palha", description: "Aliança contra os Yonkou" },
    ],
    createdAt: "2023-08-20",
    status: "Ativa",
  },
  {
    id: 3,
    name: "Marinha",
    type: "Exército Imperial",
    emblem: "/placeholder.svg?height=80&width=80",
    color: "#1E40AF",
    description: "Força militar mundial responsável por manter a ordem e combater a pirataria em todos os mares.",
    location: "Marineford - Grand Line",
    founder: "Governo Mundial",
    memberCount: 50000,
    hierarchy: [
      { rank: "Almirante da Frota", members: ["Sengoku"], permissions: ["Comando Supremo"] },
      { rank: "Almirante", members: ["Akainu", "Kizaru", "Aokiji"], permissions: ["Comando Regional"] },
      { rank: "Vice-Almirante", members: ["Garp", "Tsuru"], permissions: ["Comando de Esquadra"] },
    ],
    relationships: [
      {
        orgId: 1,
        type: "enemy",
        name: "Piratas do Chapéu de Palha",
        description: "Perseguição ativa por crimes de pirataria",
      },
    ],
    createdAt: "2020-01-01",
    status: "Ativa",
  },
]

export default function OrganizationsPage() {
  const [organizations, setOrganizations] = useState(mockOrganizations)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [selectedOrg, setSelectedOrg] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")

  const [formData, setFormData] = useState({
    name: "",
    type: "",
    description: "",
    location: "",
    founder: "",
    color: "#DC2626",
    hierarchy: [{ rank: "Líder", members: [], permissions: ["Todas"] }],
    status: "Ativa",
  })

  const filteredOrganizations = organizations.filter((org) => {
    const matchesSearch =
      org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      org.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      org.founder.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || org.type === filterType
    const matchesStatus = filterStatus === "all" || org.status === filterStatus
    return matchesSearch && matchesType && matchesStatus
  })

  const handleCreateOrganization = () => {
    const newOrg = {
      id: Date.now(),
      ...formData,
      emblem: "/placeholder.svg?height=80&width=80",
      memberCount: 1,
      relationships: [],
      createdAt: new Date().toISOString().split("T")[0],
    }
    setOrganizations([...organizations, newOrg])
    setIsCreateModalOpen(false)
    setFormData({
      name: "",
      type: "",
      description: "",
      location: "",
      founder: "",
      color: "#DC2626",
      hierarchy: [{ rank: "Líder", members: [], permissions: ["Todas"] }],
      status: "Ativa",
    })
  }

  const addHierarchyRank = () => {
    setFormData({
      ...formData,
      hierarchy: [...formData.hierarchy, { rank: "", members: [], permissions: [] }],
    })
  }

  const updateHierarchyRank = (index: number, field: string, value: any) => {
    const newHierarchy = [...formData.hierarchy]
    newHierarchy[index] = { ...newHierarchy[index], [field]: value }
    setFormData({ ...formData, hierarchy: newHierarchy })
  }

  const removeHierarchyRank = (index: number) => {
    const newHierarchy = formData.hierarchy.filter((_, i) => i !== index)
    setFormData({ ...formData, hierarchy: newHierarchy })
  }

  const deleteOrganization = (id: number) => {
    setOrganizations(organizations.filter((org) => org.id !== id))
    setSelectedOrg(null)
  }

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
                <span className="text-amber-300 font-medium">Organizações</span>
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
          <h1 className="text-5xl font-bold text-amber-400 mb-4 font-serif">Organizações & Facções</h1>
          <p className="text-xl text-amber-200/80 max-w-3xl mx-auto leading-relaxed">
            Gerencie tripulações, guildas, facções e hierarquias complexas. Crie alianças épicas e rivalidades que
            moldarão o destino do seu mundo.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between mb-8">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <Input
                placeholder="Buscar organizações, fundadores..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder-slate-400 h-12"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-48 bg-slate-700/50 border-slate-600 text-white h-12">
                <SelectValue placeholder="Filtrar por tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os tipos</SelectItem>
                {organizationTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-48 bg-slate-700/50 border-slate-600 text-white h-12">
                <SelectValue placeholder="Filtrar por status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os status</SelectItem>
                <SelectItem value="Ativa">Ativa</SelectItem>
                <SelectItem value="Inativa">Inativa</SelectItem>
                <SelectItem value="Dissolvida">Dissolvida</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold px-8 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all">
                <Plus className="w-5 h-5 mr-2" />
                Nova Organização
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-600/50 rounded-xl shadow-2xl">
              <DialogHeader>
                <DialogTitle className="text-amber-400 text-3xl font-serif">Criar Nova Organização</DialogTitle>
                <DialogDescription className="text-amber-200/80 text-lg">
                  Configure uma nova organização épica para seu mundo RPG
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label className="text-white text-lg font-medium">Nome da Organização *</Label>
                    <Input
                      placeholder="Ex: Piratas do Chapéu de Palha"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-slate-700 border-slate-600 text-white h-12"
                    />
                  </div>

                  <div className="space-y-3">
                    <Label className="text-white text-lg font-medium">Tipo *</Label>
                    <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                      <SelectTrigger className="bg-slate-700 border-slate-600 text-white h-12">
                        <SelectValue placeholder="Selecione o tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        {organizationTypes.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-white text-lg font-medium">Descrição *</Label>
                  <Textarea
                    placeholder="Descreva a organização, seus objetivos, história e características únicas..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="bg-slate-700 border-slate-600 text-white min-h-32"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label className="text-white text-lg font-medium">Localização Principal</Label>
                    <Input
                      placeholder="Ex: Thousand Sunny - Grand Line"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="bg-slate-700 border-slate-600 text-white h-12"
                    />
                  </div>

                  <div className="space-y-3">
                    <Label className="text-white text-lg font-medium">Fundador</Label>
                    <Input
                      placeholder="Nome do fundador"
                      value={formData.founder}
                      onChange={(e) => setFormData({ ...formData, founder: e.target.value })}
                      className="bg-slate-700 border-slate-600 text-white h-12"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label className="text-white text-lg font-medium">Cor do Emblema</Label>
                    <div className="flex items-center space-x-3">
                      <input
                        type="color"
                        value={formData.color}
                        onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                        className="w-16 h-12 rounded border-slate-600"
                      />
                      <Input
                        value={formData.color}
                        onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                        className="bg-slate-700 border-slate-600 text-white h-12"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-white text-lg font-medium">Status</Label>
                    <Select
                      value={formData.status}
                      onValueChange={(value) => setFormData({ ...formData, status: value })}
                    >
                      <SelectTrigger className="bg-slate-700 border-slate-600 text-white h-12">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Ativa">Ativa</SelectItem>
                        <SelectItem value="Inativa">Inativa</SelectItem>
                        <SelectItem value="Dissolvida">Dissolvida</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-white text-lg font-medium">Hierarquia & Cargos</Label>
                    <Button
                      type="button"
                      size="sm"
                      onClick={addHierarchyRank}
                      className="bg-amber-600 hover:bg-amber-700 text-white"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Adicionar Cargo
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {formData.hierarchy.map((rank, index) => (
                      <div key={index} className="p-4 bg-slate-700/30 rounded-lg border border-slate-600">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-amber-400 font-medium">Cargo {index + 1}</h4>
                          {formData.hierarchy.length > 1 && (
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              onClick={() => removeHierarchyRank(index)}
                              className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                          <Input
                            placeholder="Nome do cargo"
                            value={rank.rank}
                            onChange={(e) => updateHierarchyRank(index, "rank", e.target.value)}
                            className="bg-slate-700 border-slate-600 text-white"
                          />
                          <Input
                            placeholder="Permissões (separadas por vírgula)"
                            value={rank.permissions.join(", ")}
                            onChange={(e) =>
                              updateHierarchyRank(
                                index,
                                "permissions",
                                e.target.value.split(", ").filter((p) => p.trim()),
                              )
                            }
                            className="bg-slate-700 border-slate-600 text-white"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-white text-lg font-medium">Emblema/Logo</Label>
                  <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center">
                    <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <p className="text-slate-400 mb-2">Clique para fazer upload do emblema</p>
                    <p className="text-sm text-slate-500">PNG, JPG até 5MB (recomendado: 200x200px)</p>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="mt-4 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-slate-900 bg-transparent"
                    >
                      Escolher Arquivo
                    </Button>
                  </div>
                </div>

                <div className="flex justify-end space-x-4 pt-6 border-t border-slate-600">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsCreateModalOpen(false)}
                    className="border-slate-600 text-slate-300 hover:bg-slate-700 px-8 py-3"
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="button"
                    onClick={handleCreateOrganization}
                    disabled={!formData.name || !formData.type}
                    className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-3"
                  >
                    Criar Organização
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-amber-600/30">
            <CardContent className="p-6 text-center">
              <Shield className="w-8 h-8 text-amber-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">{organizations.length}</p>
              <p className="text-slate-400">Total de Organizações</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-green-600/30">
            <CardContent className="p-6 text-center">
              <Users className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">
                {organizations.filter((o) => o.status === "Ativa").length}
              </p>
              <p className="text-slate-400">Organizações Ativas</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-blue-600/30">
            <CardContent className="p-6 text-center">
              <Crown className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">
                {organizations.reduce((acc, org) => acc + org.memberCount, 0)}
              </p>
              <p className="text-slate-400">Total de Membros</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-purple-600/30">
            <CardContent className="p-6 text-center">
              <Handshake className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <p className="text-2xl font-bold text-white">
                {organizations.reduce((acc, org) => acc + org.relationships.length, 0)}
              </p>
              <p className="text-slate-400">Relacionamentos</p>
            </CardContent>
          </Card>
        </div>

        {/* Organizations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredOrganizations.map((org) => (
            <Card
              key={org.id}
              className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-2 border-amber-600/30 hover:border-amber-400/60 transition-all cursor-pointer shadow-xl hover:shadow-2xl backdrop-blur-sm group"
              onClick={() => setSelectedOrg(org)}
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <div
                      className="w-16 h-16 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform"
                      style={{ backgroundColor: org.color + "20", border: `2px solid ${org.color}` }}
                    >
                      <Flag className="w-8 h-8" style={{ color: org.color }} />
                    </div>
                    <div>
                      <CardTitle className="text-white text-xl font-serif group-hover:text-amber-300 transition-colors">
                        {org.name}
                      </CardTitle>
                      <div className="flex items-center space-x-2 mt-2">
                        <Badge variant="outline" className="text-xs">
                          {org.type}
                        </Badge>
                        <Badge
                          variant="outline"
                          className={`text-xs ${
                            org.status === "Ativa"
                              ? "text-green-400 border-green-400"
                              : org.status === "Inativa"
                                ? "text-yellow-400 border-yellow-400"
                                : "text-red-400 border-red-400"
                          }`}
                        >
                          {org.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-1">
                    <Button size="sm" variant="ghost" className="text-slate-400 hover:text-amber-500">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-slate-400 hover:text-red-500"
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteOrganization(org.id)
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <CardDescription className="text-slate-300 line-clamp-3 leading-relaxed">
                  {org.description}
                </CardDescription>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2 text-slate-400">
                      <Users className="w-4 h-4" />
                      <span>{org.memberCount} membros</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-400">
                      <Crown className="w-4 h-4" />
                      <span className="truncate">{org.founder}</span>
                    </div>
                  </div>

                  {org.location && (
                    <div className="flex items-center space-x-2 text-slate-400 text-sm">
                      <MapPin className="w-4 h-4" />
                      <span className="truncate">{org.location}</span>
                    </div>
                  )}

                  {org.relationships.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {org.relationships.slice(0, 3).map((rel, index) => {
                        const relType = relationshipTypes.find((r) => r.value === rel.type)
                        return (
                          <Badge key={index} variant="outline" className={`text-xs ${relType?.color}`}>
                            <relType.icon className="w-3 h-3 mr-1" />
                            {relType?.label}
                          </Badge>
                        )
                      })}
                      {org.relationships.length > 3 && (
                        <Badge variant="outline" className="text-xs text-slate-400">
                          +{org.relationships.length - 3}
                        </Badge>
                      )}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredOrganizations.length === 0 && (
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="text-center py-16">
              <Shield className="w-20 h-20 text-slate-400 mx-auto mb-6 opacity-50" />
              <h3 className="text-2xl font-semibold text-white mb-4 font-serif">
                {searchTerm || filterType !== "all" || filterStatus !== "all"
                  ? "Nenhuma organização encontrada"
                  : "Nenhuma organização criada ainda"}
              </h3>
              <p className="text-slate-400 mb-8 text-lg max-w-md mx-auto">
                {searchTerm || filterType !== "all" || filterStatus !== "all"
                  ? "Tente ajustar seus filtros de busca para encontrar organizações"
                  : "Crie sua primeira organização para começar a estruturar o poder político do seu mundo"}
              </p>
              {!searchTerm && filterType === "all" && filterStatus === "all" && (
                <Button
                  onClick={() => setIsCreateModalOpen(true)}
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold px-8 py-4 text-lg"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Criar Primeira Organização
                </Button>
              )}
            </CardContent>
          </Card>
        )}

        {/* Organization Detail Modal */}
        {selectedOrg && (
          <Dialog open={!!selectedOrg} onOpenChange={() => setSelectedOrg(null)}>
            <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-600/50 rounded-xl shadow-2xl">
              <DialogHeader>
                <div className="flex items-center space-x-4">
                  <div
                    className="w-20 h-20 rounded-xl flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: selectedOrg.color + "20", border: `3px solid ${selectedOrg.color}` }}
                  >
                    <Flag className="w-10 h-10" style={{ color: selectedOrg.color }} />
                  </div>
                  <div>
                    <DialogTitle className="text-amber-400 text-3xl font-serif">{selectedOrg.name}</DialogTitle>
                    <DialogDescription className="text-amber-200/80 text-lg">
                      {selectedOrg.type} • {selectedOrg.memberCount} membros • {selectedOrg.status}
                    </DialogDescription>
                    <p className="text-slate-400 text-sm mt-1">
                      Fundada em {new Date(selectedOrg.createdAt).toLocaleDateString("pt-BR")}
                    </p>
                  </div>
                </div>
              </DialogHeader>

              <Tabs defaultValue="overview" className="space-y-6">
                <TabsList className="grid w-full grid-cols-4 bg-slate-700/50">
                  <TabsTrigger
                    value="overview"
                    className="data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900"
                  >
                    Visão Geral
                  </TabsTrigger>
                  <TabsTrigger
                    value="hierarchy"
                    className="data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900"
                  >
                    Hierarquia
                  </TabsTrigger>
                  <TabsTrigger
                    value="members"
                    className="data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900"
                  >
                    Membros
                  </TabsTrigger>
                  <TabsTrigger
                    value="relations"
                    className="data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900"
                  >
                    Relações
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card className="bg-slate-700/30 border-slate-600">
                      <CardHeader>
                        <CardTitle className="text-white text-lg">Informações Gerais</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label className="text-amber-400 font-medium">Descrição</Label>
                          <p className="text-slate-300 mt-1 leading-relaxed">{selectedOrg.description}</p>
                        </div>
                        <div>
                          <Label className="text-amber-400 font-medium">Fundador</Label>
                          <p className="text-slate-300 mt-1">{selectedOrg.founder}</p>
                        </div>
                        <div>
                          <Label className="text-amber-400 font-medium">Status</Label>
                          <Badge
                            className={`mt-1 ${
                              selectedOrg.status === "Ativa"
                                ? "bg-green-500/20 text-green-400"
                                : selectedOrg.status === "Inativa"
                                  ? "bg-yellow-500/20 text-yellow-400"
                                  : "bg-red-500/20 text-red-400"
                            }`}
                          >
                            {selectedOrg.status}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-slate-700/30 border-slate-600">
                      <CardHeader>
                        <CardTitle className="text-white text-lg">Localização & Estatísticas</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label className="text-amber-400 font-medium">Localização Principal</Label>
                          <p className="text-slate-300 mt-1 flex items-center">
                            <MapPin className="w-4 h-4 mr-2" />
                            {selectedOrg.location}
                          </p>
                        </div>
                        <div>
                          <Label className="text-amber-400 font-medium">Total de Membros</Label>
                          <p className="text-slate-300 mt-1 flex items-center">
                            <Users className="w-4 h-4 mr-2" />
                            {selectedOrg.memberCount} membros ativos
                          </p>
                        </div>
                        <div>
                          <Label className="text-amber-400 font-medium">Relacionamentos</Label>
                          <p className="text-slate-300 mt-1 flex items-center">
                            <Handshake className="w-4 h-4 mr-2" />
                            {selectedOrg.relationships.length} organizações relacionadas
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="hierarchy" className="space-y-4">
                  <div className="space-y-4">
                    {selectedOrg.hierarchy.map((rank, index) => (
                      <Card key={index} className="bg-slate-700/30 border-slate-600">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="p-3 bg-amber-500/20 rounded-lg border border-amber-500/30">
                                <Shield className="w-6 h-6 text-amber-400" />
                              </div>
                              <div>
                                <h4 className="text-white font-bold text-lg">{rank.rank}</h4>
                                <p className="text-slate-400">{rank.members.length} membros</p>
                                <div className="flex flex-wrap gap-1 mt-2">
                                  {rank.permissions.map((permission, permIndex) => (
                                    <Badge
                                      key={permIndex}
                                      variant="outline"
                                      className="text-xs text-amber-300 border-amber-300/50"
                                    >
                                      {permission}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {rank.members.map((member, memberIndex) => (
                                <Badge key={memberIndex} className="bg-slate-600 text-slate-200">
                                  {member}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="members" className="space-y-4">
                  <Card className="bg-slate-700/30 border-slate-600">
                    <CardContent className="text-center py-12">
                      <Users className="w-16 h-16 mx-auto mb-4 text-slate-400 opacity-50" />
                      <h3 className="text-lg font-semibold text-white mb-2">Sistema de Membros</h3>
                      <p className="text-slate-400">
                        A lista detalhada de membros será implementada quando o sistema de personagens estiver ativo.
                      </p>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="relations" className="space-y-4">
                  <div className="space-y-4">
                    {selectedOrg.relationships.map((rel, index) => {
                      const relType = relationshipTypes.find((r) => r.value === rel.type)
                      return (
                        <Card key={index} className="bg-slate-700/30 border-slate-600">
                          <CardContent className="p-6">
                            <div className="flex items-center space-x-4">
                              <div
                                className={`p-3 rounded-lg border ${
                                  rel.type === "ally"
                                    ? "bg-green-500/20 border-green-500/30"
                                    : rel.type === "friend"
                                      ? "bg-blue-500/20 border-blue-500/30"
                                      : rel.type === "neutral"
                                        ? "bg-gray-500/20 border-gray-500/30"
                                        : rel.type === "rival"
                                          ? "bg-yellow-500/20 border-yellow-500/30"
                                          : "bg-red-500/20 border-red-500/30"
                                }`}
                              >
                                <relType.icon className={`w-6 h-6 ${relType?.color}`} />
                              </div>
                              <div className="flex-1">
                                <h4 className="text-white font-bold text-lg">{rel.name}</h4>
                                <p className={`text-sm font-medium ${relType?.color}`}>{relType?.label}</p>
                                {rel.description && <p className="text-slate-400 text-sm mt-1">{rel.description}</p>}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                    {selectedOrg.relationships.length === 0 && (
                      <Card className="bg-slate-700/30 border-slate-600">
                        <CardContent className="text-center py-12">
                          <Handshake className="w-16 h-16 mx-auto mb-4 text-slate-400 opacity-50" />
                          <h3 className="text-lg font-semibold text-white mb-2">Nenhuma relação estabelecida</h3>
                          <p className="text-slate-400">
                            Esta organização ainda não possui relacionamentos diplomáticos com outras facções.
                          </p>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  )
}

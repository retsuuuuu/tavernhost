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
} from "lucide-react"

const organizationTypes = [
  "Tripulação Pirata",
  "Guilda de Mercadores",
  "Clã Ninja",
  "Facção Revolucionária",
  "Exército Imperial",
  "Governo Local",
  "Ordem Religiosa",
  "Sociedade Secreta",
]

const relationshipTypes = [
  { value: "ally", label: "Aliança", icon: Handshake, color: "text-green-500" },
  { value: "friend", label: "Amizade", icon: Heart, color: "text-blue-500" },
  { value: "rival", label: "Rivalidade", icon: Zap, color: "text-yellow-500" },
  { value: "enemy", label: "Guerra", icon: Sword, color: "text-red-500" },
]

const mockOrganizations = [
  {
    id: 1,
    name: "Piratas do Chapéu de Palha",
    type: "Tripulação Pirata",
    emblem: "/placeholder.svg?height=60&width=60",
    color: "#DC2626",
    description: "Uma tripulação pirata lendária em busca do One Piece, conhecida por sua lealdade e determinação.",
    location: "Thousand Sunny",
    founder: "Monkey D. Luffy",
    memberCount: 10,
    hierarchy: [
      { rank: "Capitão", members: ["Monkey D. Luffy"] },
      { rank: "Imediato", members: ["Roronoa Zoro"] },
      { rank: "Navegadora", members: ["Nami"] },
      { rank: "Atirador", members: ["Usopp"] },
      { rank: "Cozinheiro", members: ["Sanji"] },
    ],
    relationships: [
      { orgId: 2, type: "ally", name: "Aliança Heart" },
      { orgId: 3, type: "enemy", name: "Marinha" },
    ],
  },
  {
    id: 2,
    name: "Aliança Heart",
    type: "Tripulação Pirata",
    emblem: "/placeholder.svg?height=60&width=60",
    color: "#F59E0B",
    description: "Tripulação médica liderada por Trafalgar Law, especializada em operações cirúrgicas.",
    location: "Polar Tang",
    founder: "Trafalgar D. Water Law",
    memberCount: 20,
    hierarchy: [
      { rank: "Capitão", members: ["Trafalgar Law"] },
      { rank: "Navegador", members: ["Bepo"] },
    ],
    relationships: [{ orgId: 1, type: "ally", name: "Piratas do Chapéu de Palha" }],
  },
]

export function OrganizationsModule() {
  const [organizations, setOrganizations] = useState(mockOrganizations)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [selectedOrg, setSelectedOrg] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")

  const [formData, setFormData] = useState({
    name: "",
    type: "",
    description: "",
    location: "",
    founder: "",
    color: "#DC2626",
    hierarchy: [{ rank: "Líder", members: [] }],
  })

  const filteredOrganizations = organizations.filter((org) => {
    const matchesSearch =
      org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      org.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || org.type === filterType
    return matchesSearch && matchesType
  })

  const handleCreateOrganization = () => {
    const newOrg = {
      id: Date.now(),
      ...formData,
      emblem: "/placeholder.svg?height=60&width=60",
      memberCount: 1,
      relationships: [],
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
      hierarchy: [{ rank: "Líder", members: [] }],
    })
  }

  const addHierarchyRank = () => {
    setFormData({
      ...formData,
      hierarchy: [...formData.hierarchy, { rank: "", members: [] }],
    })
  }

  const updateHierarchyRank = (index: number, rank: string) => {
    const newHierarchy = [...formData.hierarchy]
    newHierarchy[index].rank = rank
    setFormData({ ...formData, hierarchy: newHierarchy })
  }

  const removeHierarchyRank = (index: number) => {
    const newHierarchy = formData.hierarchy.filter((_, i) => i !== index)
    setFormData({ ...formData, hierarchy: newHierarchy })
  }

  return (
    <div className="space-y-6">
      {/* Header with Search and Create Button */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-amber-400 mb-2 font-serif flex items-center">
            <Shield className="w-8 h-8 mr-3 text-amber-400" />
            Organizações & Facções
          </h2>
          <p className="text-amber-200/80 text-lg">Gerencie tripulações, guildas, facções e hierarquias do seu mundo</p>
        </div>

        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all">
              <Plus className="w-5 h-5 mr-2" />
              Criar Nova Organização
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-600/50 rounded-xl shadow-2xl">
            <DialogHeader>
              <DialogTitle className="text-amber-400 text-2xl font-serif">Criar Nova Organização</DialogTitle>
              <DialogDescription className="text-amber-200/80 text-lg">
                Configure uma nova organização para seu mundo épico
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-white">Nome da Organização *</Label>
                  <Input
                    placeholder="Ex: Piratas do Chapéu de Palha"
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
                      {organizationTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-white">Descrição</Label>
                <Textarea
                  placeholder="Descreva a organização, seus objetivos e características..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white min-h-24"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-white">Localização Principal</Label>
                  <Input
                    placeholder="Ex: Thousand Sunny, Marineford"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white">Fundador</Label>
                  <Input
                    placeholder="Nome do fundador"
                    value={formData.founder}
                    onChange={(e) => setFormData({ ...formData, founder: e.target.value })}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-white">Cor do Emblema</Label>
                <div className="flex items-center space-x-2">
                  <input
                    type="color"
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                    className="w-12 h-10 rounded border-slate-600"
                  />
                  <Input
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-white">Hierarquia</Label>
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

                <div className="space-y-3">
                  {formData.hierarchy.map((rank, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Input
                        placeholder="Nome do cargo"
                        value={rank.rank}
                        onChange={(e) => updateHierarchyRank(index, e.target.value)}
                        className="bg-slate-700 border-slate-600 text-white"
                      />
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
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-white">Emblema/Logo</Label>
                <div className="border-2 border-dashed border-slate-600 rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-slate-400 text-sm">Clique para fazer upload do emblema</p>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="mt-2 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-slate-900 bg-transparent"
                  >
                    Escolher Arquivo
                  </Button>
                </div>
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
                  onClick={handleCreateOrganization}
                  disabled={!formData.name || !formData.type}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  Criar Organização
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <Input
            placeholder="Buscar organizações..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-slate-700 border-slate-600 text-white"
          />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-48 bg-slate-700 border-slate-600 text-white">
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
      </div>

      {/* Organizations Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredOrganizations.map((org) => (
          <Card
            key={org.id}
            className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-2 border-amber-600/30 hover:border-amber-400/60 transition-all cursor-pointer shadow-xl hover:shadow-2xl backdrop-blur-sm"
            onClick={() => setSelectedOrg(org)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: org.color + "20", border: `2px solid ${org.color}` }}
                  >
                    <Flag className="w-6 h-6" style={{ color: org.color }} />
                  </div>
                  <div>
                    <CardTitle className="text-white text-lg">{org.name}</CardTitle>
                    <Badge variant="outline" className="text-xs mt-1">
                      {org.type}
                    </Badge>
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
              <CardDescription className="text-slate-300 line-clamp-2">{org.description}</CardDescription>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2 text-slate-400">
                  <Users className="w-4 h-4" />
                  <span>{org.memberCount} membros</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-400">
                  <MapPin className="w-4 h-4" />
                  <span className="truncate">{org.location}</span>
                </div>
              </div>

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
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredOrganizations.length === 0 && (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="text-center py-12">
            <Crown className="w-16 h-16 text-slate-400 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold text-white mb-2">
              {searchTerm || filterType !== "all" ? "Nenhuma organização encontrada" : "Nenhuma organização criada"}
            </h3>
            <p className="text-slate-400 mb-4">
              {searchTerm || filterType !== "all"
                ? "Tente ajustar seus filtros de busca"
                : "Crie sua primeira organização para começar a estruturar seu mundo"}
            </p>
            {!searchTerm && filterType === "all" && (
              <Button onClick={() => setIsCreateModalOpen(true)} className="bg-red-600 hover:bg-red-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Criar Primeira Organização
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Organization Detail Modal */}
      {selectedOrg && (
        <Dialog open={!!selectedOrg} onOpenChange={() => setSelectedOrg(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-800 border-slate-700">
            <DialogHeader>
              <div className="flex items-center space-x-3">
                <div
                  className="w-16 h-16 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: selectedOrg.color + "20", border: `2px solid ${selectedOrg.color}` }}
                >
                  <Flag className="w-8 h-8" style={{ color: selectedOrg.color }} />
                </div>
                <div>
                  <DialogTitle className="text-white text-2xl">{selectedOrg.name}</DialogTitle>
                  <DialogDescription className="text-slate-400">
                    {selectedOrg.type} • {selectedOrg.memberCount} membros
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>

            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList className="grid w-full grid-cols-4 bg-slate-700">
                <TabsTrigger value="overview">Visão Geral</TabsTrigger>
                <TabsTrigger value="hierarchy">Hierarquia</TabsTrigger>
                <TabsTrigger value="members">Membros</TabsTrigger>
                <TabsTrigger value="relations">Relações</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-white font-medium">Descrição</Label>
                      <p className="text-slate-300 mt-1">{selectedOrg.description}</p>
                    </div>
                    <div>
                      <Label className="text-white font-medium">Fundador</Label>
                      <p className="text-slate-300 mt-1">{selectedOrg.founder}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-white font-medium">Localização Principal</Label>
                      <p className="text-slate-300 mt-1 flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {selectedOrg.location}
                      </p>
                    </div>
                    <div>
                      <Label className="text-white font-medium">Total de Membros</Label>
                      <p className="text-slate-300 mt-1 flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        {selectedOrg.memberCount} membros ativos
                      </p>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="hierarchy" className="space-y-4">
                <div className="space-y-3">
                  {selectedOrg.hierarchy.map((rank, index) => (
                    <Card key={index} className="bg-slate-700/50 border-slate-600">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Shield className="w-5 h-5 text-amber-500" />
                            <div>
                              <h4 className="text-white font-medium">{rank.rank}</h4>
                              <p className="text-slate-400 text-sm">{rank.members.length} membros</p>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {rank.members.map((member, memberIndex) => (
                              <Badge key={memberIndex} variant="outline" className="text-slate-300">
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
                <div className="text-center py-8 text-slate-400">
                  <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Lista de membros será implementada quando o sistema de personagens estiver ativo</p>
                </div>
              </TabsContent>

              <TabsContent value="relations" className="space-y-4">
                <div className="space-y-3">
                  {selectedOrg.relationships.map((rel, index) => {
                    const relType = relationshipTypes.find((r) => r.value === rel.type)
                    return (
                      <Card key={index} className="bg-slate-700/50 border-slate-600">
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-3">
                            <relType.icon className={`w-5 h-5 ${relType?.color}`} />
                            <div>
                              <h4 className="text-white font-medium">{rel.name}</h4>
                              <p className={`text-sm ${relType?.color}`}>{relType?.label}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                  {selectedOrg.relationships.length === 0 && (
                    <div className="text-center py-8 text-slate-400">
                      <Handshake className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>Nenhuma relação estabelecida ainda</p>
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}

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
  Globe,
  Plus,
  Edit,
  Trash2,
  MapPin,
  Clock,
  Mountain,
  Waves,
  TreePine,
  Building,
  Crown,
  Upload,
  Search,
  Map,
} from "lucide-react"

const locationTypes = [
  { value: "island", label: "Ilha", icon: Waves },
  { value: "continent", label: "Continente", icon: Mountain },
  { value: "city", label: "Cidade", icon: Building },
  { value: "kingdom", label: "Reino", icon: Crown },
  { value: "forest", label: "Floresta", icon: TreePine },
  { value: "ocean", label: "Oceano", icon: Waves },
  { value: "mountain", label: "Montanha", icon: Mountain },
  { value: "desert", label: "Deserto", icon: Mountain },
]

const timezones = [
  "UTC-12",
  "UTC-11",
  "UTC-10",
  "UTC-9",
  "UTC-8",
  "UTC-7",
  "UTC-6",
  "UTC-5",
  "UTC-4",
  "UTC-3",
  "UTC-2",
  "UTC-1",
  "UTC+0",
  "UTC+1",
  "UTC+2",
  "UTC+3",
  "UTC+4",
  "UTC+5",
  "UTC+6",
  "UTC+7",
  "UTC+8",
  "UTC+9",
  "UTC+10",
  "UTC+11",
  "UTC+12",
]

const mockWorlds = [
  {
    id: 1,
    name: "Grande Linha",
    description: "O oceano mais perigoso do mundo, onde se encontram as ilhas mais misteriosas e poderosas.",
    timezone: "UTC+0",
    mapImage: "/placeholder.svg?height=200&width=300",
    locations: [
      {
        id: 1,
        name: "Alabasta",
        type: "kingdom",
        description: "Reino do deserto governado pela família Nefertari",
        coordinates: { x: 45, y: 60 },
        npcs: 15,
        organizations: 3,
        events: 2,
      },
      {
        id: 2,
        name: "Water 7",
        type: "city",
        description: "Cidade dos construtores navais, famosa pelos melhores navios do mundo",
        coordinates: { x: 70, y: 40 },
        npcs: 25,
        organizations: 5,
        events: 1,
      },
      {
        id: 3,
        name: "Enies Lobby",
        type: "island",
        description: "Ilha judicial do Governo Mundial, onde nunca anoitece",
        coordinates: { x: 80, y: 45 },
        npcs: 30,
        organizations: 1,
        events: 3,
      },
    ],
    totalLocations: 3,
    totalNPCs: 70,
    totalOrganizations: 9,
  },
]

export function WorldsModule() {
  const [worlds, setWorlds] = useState(mockWorlds)
  const [selectedWorld, setSelectedWorld] = useState<any>(null)
  const [isCreateWorldOpen, setIsCreateWorldOpen] = useState(false)
  const [isCreateLocationOpen, setIsCreateLocationOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")

  const [worldFormData, setWorldFormData] = useState({
    name: "",
    description: "",
    timezone: "UTC+0",
  })

  const [locationFormData, setLocationFormData] = useState({
    name: "",
    type: "",
    description: "",
    coordinates: { x: 50, y: 50 },
  })

  const handleCreateWorld = () => {
    const newWorld = {
      id: Date.now(),
      ...worldFormData,
      mapImage: "/placeholder.svg?height=200&width=300",
      locations: [],
      totalLocations: 0,
      totalNPCs: 0,
      totalOrganizations: 0,
    }
    setWorlds([...worlds, newWorld])
    setIsCreateWorldOpen(false)
    setWorldFormData({ name: "", description: "", timezone: "UTC+0" })
  }

  const handleCreateLocation = () => {
    if (!selectedWorld) return

    const newLocation = {
      id: Date.now(),
      ...locationFormData,
      npcs: 0,
      organizations: 0,
      events: 0,
    }

    const updatedWorld = {
      ...selectedWorld,
      locations: [...selectedWorld.locations, newLocation],
      totalLocations: selectedWorld.totalLocations + 1,
    }

    setWorlds(worlds.map((w) => (w.id === selectedWorld.id ? updatedWorld : w)))
    setSelectedWorld(updatedWorld)
    setIsCreateLocationOpen(false)
    setLocationFormData({
      name: "",
      type: "",
      description: "",
      coordinates: { x: 50, y: 50 },
    })
  }

  const filteredLocations =
    selectedWorld?.locations.filter((location: any) => {
      const matchesSearch =
        location.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        location.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesType = filterType === "all" || location.type === filterType
      return matchesSearch && matchesType
    }) || []

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-amber-400 mb-2 font-serif flex items-center">
            <Map className="w-8 h-8 mr-3 text-amber-400" />
            Mundos Expansivos
          </h2>
          <p className="text-amber-200/80 text-lg">Crie e gerencie continentes, ilhas, regiões e localizações épicas</p>
        </div>

        <Dialog open={isCreateWorldOpen} onOpenChange={setIsCreateWorldOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all">
              <Plus className="w-5 h-5 mr-2" />
              Criar Novo Mundo
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-600/50 rounded-xl shadow-2xl">
            <DialogHeader>
              <DialogTitle className="text-amber-400 text-2xl font-serif">Criar Novo Mundo</DialogTitle>
              <DialogDescription className="text-amber-200/80 text-lg">
                Configure um novo mundo para suas aventuras épicas
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-white">Nome do Mundo *</Label>
                <Input
                  placeholder="Ex: Grande Linha, Novo Mundo"
                  value={worldFormData.name}
                  onChange={(e) => setWorldFormData({ ...worldFormData, name: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-white">Descrição</Label>
                <Textarea
                  placeholder="Descreva o mundo, sua geografia, clima e características únicas..."
                  value={worldFormData.description}
                  onChange={(e) => setWorldFormData({ ...worldFormData, description: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white min-h-24"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-white">Fuso Horário</Label>
                <Select
                  value={worldFormData.timezone}
                  onValueChange={(value) => setWorldFormData({ ...worldFormData, timezone: value })}
                >
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {timezones.map((tz) => (
                      <SelectItem key={tz} value={tz}>
                        {tz}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-white">Mapa do Mundo</Label>
                <div className="border-2 border-dashed border-slate-600 rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-slate-400 text-sm">Faça upload de uma imagem do mapa</p>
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
                  onClick={() => setIsCreateWorldOpen(false)}
                  className="border-slate-600 text-slate-300 hover:bg-slate-700"
                >
                  Cancelar
                </Button>
                <Button
                  type="button"
                  onClick={handleCreateWorld}
                  disabled={!worldFormData.name}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  Criar Mundo
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Worlds Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {worlds.map((world) => (
          <Card
            key={world.id}
            className="bg-slate-800/50 border-slate-700 hover:border-amber-500/50 transition-all cursor-pointer"
            onClick={() => setSelectedWorld(world)}
          >
            <div className="relative">
              <img
                src={world.mapImage || "/placeholder.svg"}
                alt={world.name}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              <div className="absolute top-2 right-2 flex space-x-1">
                <Button size="sm" variant="ghost" className="text-white/80 hover:text-amber-500 bg-black/50">
                  <Edit className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="ghost" className="text-white/80 hover:text-red-500 bg-black/50">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                {world.name}
                <Badge variant="outline" className="text-amber-500 border-amber-500">
                  <Clock className="w-3 h-3 mr-1" />
                  {world.timezone}
                </Badge>
              </CardTitle>
              <CardDescription className="text-slate-300 line-clamp-2">{world.description}</CardDescription>
            </CardHeader>

            <CardContent>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-amber-500">{world.totalLocations}</p>
                  <p className="text-xs text-slate-400">Locais</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-500">{world.totalNPCs}</p>
                  <p className="text-xs text-slate-400">NPCs</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-500">{world.totalOrganizations}</p>
                  <p className="text-xs text-slate-400">Orgs</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {worlds.length === 0 && (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="text-center py-12">
            <Globe className="w-16 h-16 text-slate-400 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold text-white mb-2">Nenhum mundo criado</h3>
            <p className="text-slate-400 mb-4">Crie seu primeiro mundo para começar a construir suas aventuras</p>
            <Button onClick={() => setIsCreateWorldOpen(true)} className="bg-red-600 hover:bg-red-700 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Criar Primeiro Mundo
            </Button>
          </CardContent>
        </Card>
      )}

      {/* World Detail Modal */}
      {selectedWorld && (
        <Dialog open={!!selectedWorld} onOpenChange={() => setSelectedWorld(null)}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-slate-800 border-slate-700">
            <DialogHeader>
              <div className="flex items-center justify-between">
                <div>
                  <DialogTitle className="text-white text-2xl flex items-center">
                    <Globe className="w-6 h-6 mr-2 text-amber-500" />
                    {selectedWorld.name}
                  </DialogTitle>
                  <DialogDescription className="text-slate-400">
                    {selectedWorld.totalLocations} localizações • Fuso: {selectedWorld.timezone}
                  </DialogDescription>
                </div>

                <Dialog open={isCreateLocationOpen} onOpenChange={setIsCreateLocationOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-red-600 hover:bg-red-700 text-white">
                      <Plus className="w-4 h-4 mr-2" />
                      Nova Localização
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl bg-slate-800 border-slate-700">
                    <DialogHeader>
                      <DialogTitle className="text-white">Criar Nova Localização</DialogTitle>
                      <DialogDescription className="text-slate-400">
                        Adicione uma nova localização ao mundo {selectedWorld.name}
                      </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-white">Nome da Localização *</Label>
                          <Input
                            placeholder="Ex: Alabasta, Water 7"
                            value={locationFormData.name}
                            onChange={(e) => setLocationFormData({ ...locationFormData, name: e.target.value })}
                            className="bg-slate-700 border-slate-600 text-white"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label className="text-white">Tipo *</Label>
                          <Select
                            value={locationFormData.type}
                            onValueChange={(value) => setLocationFormData({ ...locationFormData, type: value })}
                          >
                            <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                              <SelectValue placeholder="Selecione o tipo" />
                            </SelectTrigger>
                            <SelectContent>
                              {locationTypes.map((type) => (
                                <SelectItem key={type.value} value={type.value}>
                                  <div className="flex items-center">
                                    <type.icon className="w-4 h-4 mr-2" />
                                    {type.label}
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-white">Descrição</Label>
                        <Textarea
                          placeholder="Descreva a localização, sua importância e características..."
                          value={locationFormData.description}
                          onChange={(e) => setLocationFormData({ ...locationFormData, description: e.target.value })}
                          className="bg-slate-700 border-slate-600 text-white min-h-24"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-white">Posição no Mapa</Label>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label className="text-slate-400 text-sm">Coordenada X (%)</Label>
                            <Input
                              type="number"
                              min="0"
                              max="100"
                              value={locationFormData.coordinates.x}
                              onChange={(e) =>
                                setLocationFormData({
                                  ...locationFormData,
                                  coordinates: { ...locationFormData.coordinates, x: Number(e.target.value) },
                                })
                              }
                              className="bg-slate-700 border-slate-600 text-white"
                            />
                          </div>
                          <div>
                            <Label className="text-slate-400 text-sm">Coordenada Y (%)</Label>
                            <Input
                              type="number"
                              min="0"
                              max="100"
                              value={locationFormData.coordinates.y}
                              onChange={(e) =>
                                setLocationFormData({
                                  ...locationFormData,
                                  coordinates: { ...locationFormData.coordinates, y: Number(e.target.value) },
                                })
                              }
                              className="bg-slate-700 border-slate-600 text-white"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end space-x-4">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setIsCreateLocationOpen(false)}
                          className="border-slate-600 text-slate-300 hover:bg-slate-700"
                        >
                          Cancelar
                        </Button>
                        <Button
                          type="button"
                          onClick={handleCreateLocation}
                          disabled={!locationFormData.name || !locationFormData.type}
                          className="bg-red-600 hover:bg-red-700 text-white"
                        >
                          Criar Localização
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </DialogHeader>

            <Tabs defaultValue="map" className="space-y-4">
              <TabsList className="grid w-full grid-cols-3 bg-slate-700">
                <TabsTrigger value="map">Mapa Interativo</TabsTrigger>
                <TabsTrigger value="locations">Localizações</TabsTrigger>
                <TabsTrigger value="overview">Visão Geral</TabsTrigger>
              </TabsList>

              <TabsContent value="map" className="space-y-4">
                <div className="relative">
                  <img
                    src={selectedWorld.mapImage || "/placeholder.svg"}
                    alt={selectedWorld.name}
                    className="w-full h-96 object-cover rounded-lg border border-slate-600"
                  />
                  {selectedWorld.locations.map((location: any) => (
                    <div
                      key={location.id}
                      className="absolute w-4 h-4 bg-red-500 rounded-full border-2 border-white cursor-pointer hover:scale-125 transition-transform"
                      style={{
                        left: `${location.coordinates.x}%`,
                        top: `${location.coordinates.y}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                      title={location.name}
                    />
                  ))}
                </div>
                <p className="text-slate-400 text-sm text-center">
                  Clique nos pontos vermelhos para ver detalhes das localizações
                </p>
              </TabsContent>

              <TabsContent value="locations" className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <Input
                      placeholder="Buscar localizações..."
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
                      {locationTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {filteredLocations.map((location: any) => {
                    const locationType = locationTypes.find((t) => t.value === location.type)
                    return (
                      <Card key={location.id} className="bg-slate-700/50 border-slate-600">
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <div className="flex items-center space-x-3">
                              {locationType && <locationType.icon className="w-5 h-5 text-amber-500" />}
                              <div>
                                <CardTitle className="text-white text-lg">{location.name}</CardTitle>
                                <Badge variant="outline" className="text-xs mt-1">
                                  {locationType?.label}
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
                          <CardDescription className="text-slate-300 line-clamp-2">
                            {location.description}
                          </CardDescription>

                          <div className="grid grid-cols-3 gap-2 text-center">
                            <div>
                              <p className="text-lg font-bold text-blue-500">{location.npcs}</p>
                              <p className="text-xs text-slate-400">NPCs</p>
                            </div>
                            <div>
                              <p className="text-lg font-bold text-green-500">{location.organizations}</p>
                              <p className="text-xs text-slate-400">Orgs</p>
                            </div>
                            <div>
                              <p className="text-lg font-bold text-purple-500">{location.events}</p>
                              <p className="text-xs text-slate-400">Eventos</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>

                {filteredLocations.length === 0 && (
                  <div className="text-center py-8 text-slate-400">
                    <MapPin className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>
                      {searchTerm || filterType !== "all"
                        ? "Nenhuma localização encontrada com os filtros aplicados"
                        : "Nenhuma localização criada ainda"}
                    </p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-white font-medium">Descrição do Mundo</Label>
                      <p className="text-slate-300 mt-1">{selectedWorld.description}</p>
                    </div>
                    <div>
                      <Label className="text-white font-medium">Fuso Horário</Label>
                      <p className="text-slate-300 mt-1 flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {selectedWorld.timezone}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <Card className="bg-slate-700/50 border-slate-600 text-center p-4">
                        <p className="text-2xl font-bold text-amber-500">{selectedWorld.totalLocations}</p>
                        <p className="text-slate-400 text-sm">Localizações</p>
                      </Card>
                      <Card className="bg-slate-700/50 border-slate-600 text-center p-4">
                        <p className="text-2xl font-bold text-blue-500">{selectedWorld.totalNPCs}</p>
                        <p className="text-slate-400 text-sm">NPCs Residentes</p>
                      </Card>
                    </div>
                    <Card className="bg-slate-700/50 border-slate-600 text-center p-4">
                      <p className="text-2xl font-bold text-green-500">{selectedWorld.totalOrganizations}</p>
                      <p className="text-slate-400 text-sm">Organizações Atuantes</p>
                    </Card>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}

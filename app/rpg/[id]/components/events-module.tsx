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
  CalendarIcon,
  Plus,
  Edit,
  Trash2,
  Clock,
  MapPin,
  Users,
  Crown,
  Sword,
  Shield,
  Zap,
  Upload,
  Search,
  Bell,
  Eye,
  Lock,
  Globe,
  Scroll,
} from "lucide-react"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"

const eventTypes = [
  { value: "battle", label: "Batalha", icon: Sword, color: "text-red-500" },
  { value: "war", label: "Guerra", icon: Shield, color: "text-red-600" },
  { value: "political", label: "Político", icon: Crown, color: "text-purple-500" },
  { value: "social", label: "Social", icon: Users, color: "text-blue-500" },
  { value: "natural", label: "Natural", icon: Zap, color: "text-yellow-500" },
  { value: "mystery", label: "Mistério", icon: Eye, color: "text-indigo-500" },
]

const eventStatus = [
  { value: "planned", label: "Planejado", color: "bg-blue-500" },
  { value: "ongoing", label: "Em Andamento", color: "bg-green-500" },
  { value: "completed", label: "Concluído", color: "bg-gray-500" },
  { value: "cancelled", label: "Cancelado", color: "bg-red-500" },
]

const visibilityOptions = [
  { value: "public", label: "Público", icon: Globe },
  { value: "private", label: "Privado", icon: Lock },
  { value: "invite", label: "Por Convite", icon: Eye },
]

const mockEvents = [
  {
    id: 1,
    name: "Batalha de Marineford",
    description: "A grande guerra entre a Marinha e os Piratas do Barba Branca para salvar Portgas D. Ace.",
    type: "war",
    status: "planned",
    date: new Date("2024-02-15T14:00:00"),
    location: "Marineford",
    visibility: "public",
    banner: "/placeholder.svg?height=200&width=400",
    participants: ["Barba Branca", "Sengoku", "Akainu", "Ace"],
    organizations: ["Piratas do Barba Branca", "Marinha"],
    notifications: true,
    createdBy: "Monkey D. Luffy",
  },
  {
    id: 2,
    name: "Festival de Water 7",
    description: "Celebração anual da cidade dos construtores navais com competições e festividades.",
    type: "social",
    status: "ongoing",
    date: new Date("2024-01-20T18:00:00"),
    location: "Water 7",
    visibility: "public",
    banner: "/placeholder.svg?height=200&width=400",
    participants: ["Iceburg", "Franky", "Paulie"],
    organizations: ["Galley-La Company"],
    notifications: false,
    createdBy: "Iceburg",
  },
]

export function EventsModule() {
  const [events, setEvents] = useState(mockEvents)
  const [selectedEvent, setSelectedEvent] = useState<any>(null)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterType, setFilterType] = useState("all")
  const [selectedDate, setSelectedDate] = useState<Date>()

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    type: "",
    date: new Date(),
    time: "12:00",
    location: "",
    visibility: "public",
    participants: "",
    organizations: "",
    notifications: true,
  })

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || event.status === filterStatus
    const matchesType = filterType === "all" || event.type === filterType
    return matchesSearch && matchesStatus && matchesType
  })

  const handleCreateEvent = () => {
    const eventDateTime = new Date(formData.date)
    const [hours, minutes] = formData.time.split(":")
    eventDateTime.setHours(Number.parseInt(hours), Number.parseInt(minutes))

    const newEvent = {
      id: Date.now(),
      ...formData,
      date: eventDateTime,
      status: "planned",
      banner: "/placeholder.svg?height=200&width=400",
      participants: formData.participants
        .split(",")
        .map((p) => p.trim())
        .filter((p) => p),
      organizations: formData.organizations
        .split(",")
        .map((o) => o.trim())
        .filter((o) => o),
      createdBy: "Usuário Atual",
    }

    setEvents([...events, newEvent])
    setIsCreateModalOpen(false)
    setFormData({
      name: "",
      description: "",
      type: "",
      date: new Date(),
      time: "12:00",
      location: "",
      visibility: "public",
      participants: "",
      organizations: "",
      notifications: true,
    })
  }

  const getEventTypeInfo = (type: string) => {
    return eventTypes.find((t) => t.value === type) || eventTypes[0]
  }

  const getEventStatusInfo = (status: string) => {
    return eventStatus.find((s) => s.value === status) || eventStatus[0]
  }

  const getVisibilityInfo = (visibility: string) => {
    return visibilityOptions.find((v) => v.value === visibility) || visibilityOptions[0]
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-amber-400 mb-2 font-serif flex items-center">
            <Scroll className="w-8 h-8 mr-3 text-amber-400" />
            Eventos Globais
          </h2>
          <p className="text-amber-200/80 text-lg">Organize guerras, festivais e eventos que afetam todo o mundo</p>
        </div>

        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all">
              <Plus className="w-5 h-5 mr-2" />
              Criar Novo Evento
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-600/50 rounded-xl shadow-2xl">
            <DialogHeader>
              <DialogTitle className="text-amber-400 text-2xl font-serif">Criar Novo Evento</DialogTitle>
              <DialogDescription className="text-amber-200/80 text-lg">
                Configure um evento épico que impactará seu mundo RPG
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-white">Nome do Evento *</Label>
                  <Input
                    placeholder="Ex: Batalha de Marineford"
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
                      {eventTypes.map((type) => (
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

              <div className="space-y-2">
                <Label className="text-white">Descrição Narrativa</Label>
                <Textarea
                  placeholder="Descreva o evento, sua importância e impacto no mundo..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white min-h-24"
                />
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-white">Data *</Label>
                  <Input
                    type="date"
                    value={format(formData.date, "yyyy-MM-dd")}
                    onChange={(e) => setFormData({ ...formData, date: new Date(e.target.value) })}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white">Horário *</Label>
                  <Input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white">Visibilidade</Label>
                  <Select
                    value={formData.visibility}
                    onValueChange={(value) => setFormData({ ...formData, visibility: value })}
                  >
                    <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {visibilityOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          <div className="flex items-center">
                            <option.icon className="w-4 h-4 mr-2" />
                            {option.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-white">Localização</Label>
                <Input
                  placeholder="Ex: Marineford, Water 7"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-white">Participantes</Label>
                  <Input
                    placeholder="Separados por vírgula"
                    value={formData.participants}
                    onChange={(e) => setFormData({ ...formData, participants: e.target.value })}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white">Organizações Envolvidas</Label>
                  <Input
                    placeholder="Separadas por vírgula"
                    value={formData.organizations}
                    onChange={(e) => setFormData({ ...formData, organizations: e.target.value })}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-white">Banner do Evento</Label>
                <div className="border-2 border-dashed border-slate-600 rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-slate-400 text-sm">Faça upload de uma imagem para o evento</p>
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

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="notifications"
                  checked={formData.notifications}
                  onChange={(e) => setFormData({ ...formData, notifications: e.target.checked })}
                  className="rounded border-slate-600"
                />
                <Label htmlFor="notifications" className="text-white">
                  Enviar notificações automáticas para jogadores inscritos
                </Label>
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
                  onClick={handleCreateEvent}
                  disabled={!formData.name || !formData.type}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  Criar Evento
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
            placeholder="Buscar eventos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-slate-700 border-slate-600 text-white"
          />
        </div>

        <div className="flex gap-4">
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-40 bg-slate-700 border-slate-600 text-white">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos Status</SelectItem>
              {eventStatus.map((status) => (
                <SelectItem key={status.value} value={status.value}>
                  {status.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-40 bg-slate-700 border-slate-600 text-white">
              <SelectValue placeholder="Tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos Tipos</SelectItem>
              {eventTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((event) => {
          const typeInfo = getEventTypeInfo(event.type)
          const statusInfo = getEventStatusInfo(event.status)
          const visibilityInfo = getVisibilityInfo(event.visibility)

          return (
            <Card
              key={event.id}
              className="bg-slate-800/50 border-slate-700 hover:border-amber-500/50 transition-all cursor-pointer"
              onClick={() => setSelectedEvent(event)}
            >
              <div className="relative">
                <img
                  src={event.banner || "/placeholder.svg"}
                  alt={event.name}
                  className="w-full h-32 object-cover rounded-t-lg"
                />
                <div className="absolute top-2 right-2 flex gap-2">
                  <Badge className={`${statusInfo.color} text-white`}>{statusInfo.label}</Badge>
                  <Badge variant="outline" className="bg-slate-900/80 text-white border-slate-600">
                    <visibilityInfo.icon className="w-3 h-3 mr-1" />
                    {visibilityInfo.label}
                  </Badge>
                </div>
                <div className="absolute top-2 left-2">
                  <Badge className="bg-slate-900/80 text-white border-slate-600">
                    <typeInfo.icon className={`w-3 h-3 mr-1 ${typeInfo.color}`} />
                    {typeInfo.label}
                  </Badge>
                </div>
              </div>

              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-white text-lg">{event.name}</CardTitle>
                  <div className="flex space-x-1">
                    <Button size="sm" variant="ghost" className="text-slate-400 hover:text-amber-500">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-slate-400 hover:text-red-500">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <CardDescription className="text-slate-300 line-clamp-2">{event.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2 text-slate-400">
                    <CalendarIcon className="w-4 h-4" />
                    <span>{format(event.date, "dd/MM/yyyy", { locale: ptBR })}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-400">
                    <Clock className="w-4 h-4" />
                    <span>{format(event.date, "HH:mm")}</span>
                  </div>
                </div>

                {event.location && (
                  <div className="flex items-center space-x-2 text-slate-400 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span className="truncate">{event.location}</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2 text-slate-400">
                    <Users className="w-4 h-4" />
                    <span>{event.participants.length} participantes</span>
                  </div>
                  {event.notifications && (
                    <div className="flex items-center space-x-1 text-amber-500">
                      <Bell className="w-4 h-4" />
                      <span className="text-xs">Notificações</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Empty State */}
      {filteredEvents.length === 0 && (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="text-center py-12">
            <CalendarIcon className="w-16 h-16 text-slate-400 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold text-white mb-2">
              {searchTerm || filterStatus !== "all" || filterType !== "all"
                ? "Nenhum evento encontrado"
                : "Nenhum evento criado"}
            </h3>
            <p className="text-slate-400 mb-4">
              {searchTerm || filterStatus !== "all" || filterType !== "all"
                ? "Tente ajustar seus filtros de busca"
                : "Crie seu primeiro evento épico para movimentar o mundo"}
            </p>
            {!searchTerm && filterStatus === "all" && filterType === "all" && (
              <Button onClick={() => setIsCreateModalOpen(true)} className="bg-red-600 hover:bg-red-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Criar Primeiro Evento
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Event Detail Modal */}
      {selectedEvent && (
        <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-800 border-slate-700">
            <DialogHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  {(() => {
                    const typeInfo = getEventTypeInfo(selectedEvent.type)
                    return <typeInfo.icon className={`w-8 h-8 ${typeInfo.color}`} />
                  })()}
                  <div>
                    <DialogTitle className="text-white text-2xl">{selectedEvent.name}</DialogTitle>
                    <DialogDescription className="text-slate-400">
                      {format(selectedEvent.date, "dd 'de' MMMM 'de' yyyy 'às' HH:mm", { locale: ptBR })}
                    </DialogDescription>
                  </div>
                </div>
                <div className="flex gap-2">
                  {(() => {
                    const statusInfo = getEventStatusInfo(selectedEvent.status)
                    return <Badge className={`${statusInfo.color} text-white`}>{statusInfo.label}</Badge>
                  })()}
                </div>
              </div>
            </DialogHeader>

            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList className="grid w-full grid-cols-4 bg-slate-700">
                <TabsTrigger value="overview">Visão Geral</TabsTrigger>
                <TabsTrigger value="participants">Participantes</TabsTrigger>
                <TabsTrigger value="timeline">Cronograma</TabsTrigger>
                <TabsTrigger value="notifications">Notificações</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-white font-medium">Descrição</Label>
                      <p className="text-slate-300 mt-1">{selectedEvent.description}</p>
                    </div>
                    <div>
                      <Label className="text-white font-medium">Localização</Label>
                      <p className="text-slate-300 mt-1 flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {selectedEvent.location}
                      </p>
                    </div>
                    <div>
                      <Label className="text-white font-medium">Criado por</Label>
                      <p className="text-slate-300 mt-1">{selectedEvent.createdBy}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <img
                      src={selectedEvent.banner || "/placeholder.svg"}
                      alt={selectedEvent.name}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="participants" className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-white font-medium mb-3 block">Participantes Individuais</Label>
                    <div className="space-y-2">
                      {selectedEvent.participants.map((participant: string, index: number) => (
                        <div key={index} className="flex items-center space-x-3 p-2 bg-slate-700/50 rounded">
                          <Users className="w-4 h-4 text-amber-500" />
                          <span className="text-slate-300">{participant}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label className="text-white font-medium mb-3 block">Organizações Envolvidas</Label>
                    <div className="space-y-2">
                      {selectedEvent.organizations.map((org: string, index: number) => (
                        <div key={index} className="flex items-center space-x-3 p-2 bg-slate-700/50 rounded">
                          <Crown className="w-4 h-4 text-amber-500" />
                          <span className="text-slate-300">{org}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="timeline" className="space-y-4">
                <div className="text-center py-8 text-slate-400">
                  <Clock className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Cronograma detalhado será implementado em versões futuras</p>
                </div>
              </TabsContent>

              <TabsContent value="notifications" className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Bell className="w-5 h-5 text-amber-500" />
                      <div>
                        <h4 className="text-white font-medium">Notificações Automáticas</h4>
                        <p className="text-slate-400 text-sm">
                          {selectedEvent.notifications
                            ? "Jogadores receberão notificações sobre este evento"
                            : "Notificações desabilitadas para este evento"}
                        </p>
                      </div>
                    </div>
                    <Badge variant={selectedEvent.notifications ? "default" : "outline"}>
                      {selectedEvent.notifications ? "Ativo" : "Inativo"}
                    </Badge>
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

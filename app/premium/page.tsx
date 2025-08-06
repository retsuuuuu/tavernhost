"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Crown, Anchor, Star, Zap, Shield, Upload, Users, Globe } from "lucide-react"
import Link from "next/link"

const plans = [
  {
    name: "Navegador",
    price: "Grátis",
    period: "para sempre",
    description: "Perfeito para começar sua jornada nos mares",
    features: ["1 RPG ativo", "Até 20 jogadores por RPG", "Módulos básicos", "Suporte por email", "Templates padrão"],
    limitations: ["Sem destaque na página principal", "Armazenamento limitado (100MB)", "Sem personalização avançada"],
    buttonText: "Começar Grátis",
    buttonVariant: "outline" as const,
    popular: false,
  },
  {
    name: "Capitão",
    price: "R$ 19,90",
    period: "/mês",
    description: "Para mestres que querem expandir seus horizontes",
    features: [
      "5 RPGs ativos",
      "Até 100 jogadores por RPG",
      "Todos os módulos",
      "Suporte prioritário",
      "Personalização avançada",
      "Destaque mensal na página principal",
      "Armazenamento de 1GB",
      "Importação em massa de fichas",
      "Backup automático",
    ],
    limitations: [],
    buttonText: "Assinar Capitão",
    buttonVariant: "default" as const,
    popular: true,
  },
  {
    name: "Lenda dos Mares",
    price: "R$ 39,90",
    period: "/mês",
    description: "Para os verdadeiros reis dos piratas",
    features: [
      "RPGs ilimitados",
      "Jogadores ilimitados",
      "Todos os módulos premium",
      "Suporte VIP 24/7",
      "Personalização completa",
      "Destaque permanente",
      "Armazenamento ilimitado",
      "API personalizada",
      "Moderação avançada",
      "Analytics detalhados",
      "White-label disponível",
    ],
    limitations: [],
    buttonText: "Tornar-se Lenda",
    buttonVariant: "default" as const,
    popular: false,
  },
]

const premiumFeatures = [
  {
    icon: Crown,
    title: "Destaque Premium",
    description: "Seus RPGs aparecem em destaque na página principal, atraindo mais jogadores",
  },
  {
    icon: Upload,
    title: "Importação em Massa",
    description: "Importe centenas de fichas, NPCs e dados via CSV com templates personalizados",
  },
  {
    icon: Zap,
    title: "Personalização Avançada",
    description: "Cores customizadas, logos, banners e temas únicos para cada RPG",
  },
  {
    icon: Shield,
    title: "Backup Automático",
    description: "Seus dados são salvos automaticamente na nuvem, sem risco de perda",
  },
  {
    icon: Users,
    title: "Moderação Avançada",
    description: "Ferramentas poderosas para gerenciar jogadores e manter a ordem",
  },
  {
    icon: Globe,
    title: "API Personalizada",
    description: "Integre com outras ferramentas e crie experiências únicas",
  },
]

export default function PremiumPage() {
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
              <Link href="/create" className="text-slate-200 hover:text-amber-500 transition-colors">
                Criar RPG
              </Link>
              <Link href="/rules" className="text-slate-200 hover:text-amber-500 transition-colors">
                Regras
              </Link>
              <Link href="/premium" className="text-amber-500 font-semibold">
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

      {/* Hero Section */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Crown className="w-16 h-16 text-amber-500 mx-auto mb-6" />
            <h1 className="text-5xl font-bold text-white mb-6">
              Torne-se um <span className="text-amber-500">Mestre Lendário</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8">
              Desbloqueie todo o potencial da plataforma RPG Seas com recursos premium que transformarão seus RPGs em
              experiências inesquecíveis.
            </p>
            <div className="flex items-center justify-center space-x-8 text-slate-300">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-amber-500" />
                <span>Mais de 10.000 mestres premium</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-amber-500" />
                <span>99.9% de uptime garantido</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Escolha Seu Plano</h2>
            <p className="text-xl text-slate-300">Encontre o plano perfeito para suas aventuras épicas</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative bg-slate-800/50 border-slate-700 ${
                  plan.popular ? "border-amber-500 scale-105" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-amber-500 text-slate-900 px-4 py-1">
                      <Crown className="w-4 h-4 mr-1" />
                      Mais Popular
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl text-white mb-2">{plan.name}</CardTitle>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-amber-500">{plan.price}</span>
                    <span className="text-slate-400">{plan.period}</span>
                  </div>
                  <CardDescription className="text-slate-300">{plan.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-slate-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {plan.limitations.length > 0 && (
                    <div className="space-y-3 pt-4 border-t border-slate-700">
                      <p className="text-slate-400 text-sm font-medium">Limitações:</p>
                      {plan.limitations.map((limitation, limitIndex) => (
                        <div key={limitIndex} className="flex items-center space-x-3">
                          <div className="w-5 h-5 flex-shrink-0 flex items-center justify-center">
                            <div className="w-1 h-1 bg-slate-500 rounded-full" />
                          </div>
                          <span className="text-slate-400 text-sm">{limitation}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <Button
                    className={`w-full ${
                      plan.buttonVariant === "default"
                        ? "bg-red-600 hover:bg-red-700 text-white"
                        : "border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-slate-900"
                    }`}
                    variant={plan.buttonVariant}
                    size="lg"
                  >
                    {plan.buttonText}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Features */}
      <section className="py-20 bg-slate-800/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Recursos Premium</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Descubra todas as funcionalidades exclusivas que farão seus RPGs se destacarem dos demais
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {premiumFeatures.map((feature, index) => (
              <Card
                key={index}
                className="bg-slate-800/50 border-slate-700 hover:border-amber-500/50 transition-colors"
              >
                <CardHeader>
                  <feature.icon className="w-12 h-12 text-amber-500 mb-4" />
                  <CardTitle className="text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-slate-300">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Perguntas Frequentes</h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: "Posso cancelar minha assinatura a qualquer momento?",
                answer:
                  "Sim! Você pode cancelar sua assinatura premium a qualquer momento. Seus RPGs continuarão ativos até o final do período pago.",
              },
              {
                question: "O que acontece com meus RPGs se eu cancelar o premium?",
                answer:
                  "Seus RPGs permanecerão ativos, mas algumas funcionalidades premium serão desabilitadas. Você não perderá nenhum dado.",
              },
              {
                question: "Posso fazer upgrade ou downgrade do meu plano?",
                answer:
                  "Claro! Você pode alterar seu plano a qualquer momento. As mudanças entram em vigor no próximo ciclo de cobrança.",
              },
              {
                question: "Há desconto para pagamento anual?",
                answer:
                  "Sim! Oferecemos 20% de desconto para assinaturas anuais. Entre em contato conosco para mais detalhes.",
              },
            ].map((faq, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-amber-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Pronto para Comandar os Mares?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Junte-se aos milhares de mestres que já descobriram o poder do RPG Seas Premium. Comece sua jornada lendária
            hoje mesmo!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white">
              <Crown className="w-5 h-5 mr-2" />
              Começar Teste Grátis
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-red-600 bg-transparent"
            >
              Ver Demonstração
            </Button>
          </div>
          <p className="text-white/80 text-sm mt-4">
            Teste grátis por 14 dias • Sem compromisso • Cancele quando quiser
          </p>
        </div>
      </section>
    </div>
  )
}

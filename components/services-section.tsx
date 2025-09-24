import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Code, Smartphone, TrendingUp, Database, Shield, Zap } from "lucide-react"

const services = [
  {
    icon: Code,
    title: "Desenvolvimento de Software",
    description: "Criamos aplicações web e mobile personalizadas usando as tecnologias mais modernas do mercado.",
    features: ["React & Next.js", "Node.js & Python", "APIs RESTful", "Arquitetura Escalável"],
  },
  {
    icon: Smartphone,
    title: "Aplicações Mobile",
    description: "Desenvolvemos apps nativos e híbridos para iOS e Android com foco na experiência do usuário.",
    features: ["React Native", "Flutter", "UI/UX Design", "App Store Deploy"],
  },
  {
    icon: TrendingUp,
    title: "Marketing Digital",
    description: "Estratégias completas de marketing digital para aumentar sua presença online e gerar resultados.",
    features: ["SEO & SEM", "Social Media", "Analytics", "Growth Hacking"],
  },
  {
    icon: Database,
    title: "Soluções em Nuvem",
    description: "Infraestrutura robusta e escalável na nuvem para garantir performance e disponibilidade.",
    features: ["AWS & Azure", "DevOps", "Monitoramento", "Backup Automático"],
  },
  {
    icon: Shield,
    title: "Segurança Digital",
    description: "Implementamos as melhores práticas de segurança para proteger seus dados e sistemas.",
    features: ["Criptografia", "Auditoria", "Compliance", "Testes de Segurança"],
  },
  {
    icon: Zap,
    title: "Consultoria Tech",
    description: "Consultoria especializada para otimizar processos e implementar novas tecnologias.",
    features: ["Análise Técnica", "Roadmap", "Treinamentos", "Suporte Contínuo"],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-4">Nossos Serviços</h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Oferecemos soluções completas em tecnologia para transformar e acelerar seu negócio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-red-accent/20"
            >
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-accent/20 transition-colors border border-transparent group-hover:border-red-accent/30">
                  <service.icon className="h-6 w-6 text-primary group-hover:text-red-accent transition-colors" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-base">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-red-accent rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

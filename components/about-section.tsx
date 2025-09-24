import { Card, CardContent } from "@/components/ui/card"
import { Users, Award, Clock, Target } from "lucide-react"

const stats = [
  {
    icon: Users,
    number: "50+",
    label: "Clientes Satisfeitos",
  },
  {
    icon: Award,
    number: "100+",
    label: "Projetos Entregues",
  },
  {
    icon: Clock,
    number: "5+",
    label: "Anos de Experiência",
  },
  {
    icon: Target,
    number: "98%",
    label: "Taxa de Sucesso",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-6">Sobre a CRIMS0MC0DE</h2>
            <p className="text-lg text-muted-foreground text-balance mb-6">
              Somos uma empresa especializada em desenvolvimento de software, serviços de tecnologia e marketing
              digital. Nossa missão é transformar ideias em soluções digitais inovadoras que impulsionam o crescimento
              dos nossos clientes.
            </p>
            <p className="text-lg text-muted-foreground text-balance mb-8">
              Com uma equipe experiente e apaixonada por tecnologia, utilizamos as melhores práticas e ferramentas mais
              modernas do mercado para entregar resultados excepcionais.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <stat.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="text-2xl font-bold text-primary mb-2">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl p-8">
              <img
                src="/modern-tech-team-working-on-computers-in-office.jpg"
                alt="Equipe CRIMS0MC0DE"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary rounded-2xl flex items-center justify-center">
              <Target className="h-12 w-12 text-primary-foreground" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

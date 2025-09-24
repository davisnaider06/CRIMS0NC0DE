import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "E-commerce Platform",
    description: "Plataforma completa de e-commerce com painel administrativo e integração de pagamentos.",
    image: "/modern-ecommerce-interface.png",
    technologies: ["Next.js", "Stripe", "PostgreSQL", "Tailwind CSS"],
    category: "Web Development",
    projectUrl: "https://neotek.netlify.app",
    githubUrl: "https://github.com/davisnaider06/neoTek_ecom",
  },
  {
    title: "Fatrek",
    description: "Aplicação web e mobile para administração de faculdades",
    image: "/fatrek.png",
    technologies: ["React Native", "Firebase", "Google Maps", "Node.js"],
    category: "Mobile App",
    projectUrl: "https://exemplo-delivery.com",
    githubUrl: "https://github.com/exemplo/delivery",
  },
  {
    title: "Landing Page WhatsBoost",
    description: "Landing page criada com foco em conversão e captação de leads para empresa de automação.",
    image: "/analytics-dashboard.png",
    technologies: ["React", "Tailwind CSS", "Javascript"],
    category: "Data Analytics",
    projectUrl: "https://Whatsboost.com.br",
  },
  {
    title: "NexaFlow CRM",
    description: "Sistema de gestão de relacionamento com clientes e gerenciamento de equipe com automação de marketing.",
    image: "/nexaflow.png",
    technologies: ["Node.js", "React", "Prisma", "TypeScript"],
    category: "Business Software",
    projectUrl: "https://exemplo-crm.com",
    githubUrl: "https://github.com/davisnaider06/nexaflow-crm",
  },
  {
    title: "Plataforma WantedBooks",
    description: "Plataforma educacional para backlog de livros",
    image: "/educational-platform-with-video-lessons.jpg",
    technologies: ["HTML/CSS", "JavaScript", "PostgreSQL", "AWS"],
    category: "Education",
    projectUrl: "https://exemplo-edtech.com",
    githubUrl: "https://github.com/exemplo/edtech",
  },
  {
    title: "Bitfy",
    description: "Aplicativo financeiro com carteira digital, investimentos e análise de gastos. (em produçao)",
    image: "/fintech-mobile-app-with-financial-charts.jpg",
    technologies: ["React Native", "MySQL", "Blockchain", "Docker"],
    category: "Fintech",
    projectUrl: "https://exemplo-fintech.com",
    githubUrl: "https://github.com/davisnaider06/bitfy",
  },
]

export function PortfolioSection() {
  return (
    <section id="portfolio" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance mb-4">Nosso Portfolio</h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Conheça alguns dos projetos que desenvolvemos para nossos clientes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="group overflow-hidden hover:shadow-lg transition-all duration-300">
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>
                <CardTitle className="text-xl">{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <a
                    href={project.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button size="sm" variant="outline" className="w-full bg-transparent">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Ver Projeto
                    </Button>
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" variant="ghost">
                      <Github className="h-4 w-4" />
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

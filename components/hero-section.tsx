import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] animate-grid"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-red-accent/10 text-red-accent border border-red-accent/20 rounded-full text-sm font-medium mb-4">
              Inovação em Tecnologia
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance mb-6">
            Transformamos suas <span className="text-red-accent">ideias</span> em soluções digitais
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
            Desenvolvimento de software, serviços de tecnologia e marketing digital para impulsionar seu negócio no
            mundo digital.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" asChild className="group bg-red-accent hover:bg-red-accent-dark text-white">
              <Link href="#contact">
                Começar Projeto
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="group bg-transparent border-red-accent text-red-accent hover:bg-red-accent hover:text-white"
            >
              <Link href="#portfolio">
                <Play className="mr-2 h-4 w-4" />
                Ver Portfolio
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-red-accent/10 rounded-full animate-float border border-red-accent/20"></div>
      <div
        className="absolute bottom-20 right-10 w-16 h-16 bg-red-accent/20 rounded-lg animate-float border border-red-accent/30"
        style={{ animationDelay: "2s" }}
      ></div>
      <div
        className="absolute top-1/2 left-20 w-12 h-12 bg-red-accent/15 rounded-full animate-float border border-red-accent/25"
        style={{ animationDelay: "4s" }}
      ></div>
    </section>
  )
}

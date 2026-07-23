import Image from 'next/image'
import Link from 'fumadocs-core/link'
import { Card, Cards } from 'fumadocs-ui/components/card'

const categories = [
  {
    icon: '🚀',
    title: 'Primeros pasos',
    description: 'Guías para comenzar con GitHub, Git, VS Code y Cursor.',
    href: '/docs/getting-started/github',
  },
  {
    icon: '🤖',
    title: 'Inteligencia Artificial',
    description: 'Acceso a modelos, prompts y configuración de OpenRouter.',
    href: '/docs/ai/openrouter',
  },
  {
    icon: '💻',
    title: 'Desarrollo',
    description: 'Entorno de desarrollo, API y Docker.',
    href: '/docs/development/node',
  },
  {
    icon: '📚',
    title: 'Recursos',
    description: 'Cheatsheets y enlaces útiles para el hackathon.',
    href: '/docs/resources/cheatsheets',
  },
]

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="relative flex flex-col items-center justify-center px-6 pt-28 pb-20 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-fd-primary/5 to-transparent pointer-events-none" />
        <div className="relative">
          <Image
            src="/images/logotipo+slogan.png"
            alt="Desarrollos NEA"
            width={320}
            height={100}
            className="mb-8 mx-auto"
            priority
          />
          <h1 className="mb-3 text-4xl font-bold tracking-tight text-fd-primary sm:text-5xl">
            Hackathon Documentation
          </h1>
          <p className="mb-8 max-w-2xl text-lg text-fd-muted-foreground">
            Toda la documentación necesaria para comenzar el hackathon.
          </p>
          <Link
            href="/docs/getting-started/github"
            className="inline-flex h-11 items-center justify-center rounded-lg bg-fd-primary px-8 text-sm font-medium text-fd-primary-foreground shadow-sm transition-colors hover:bg-fd-primary/90"
          >
            Comenzar
          </Link>
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl px-6 pb-16">
        <Cards>
          {categories.map((cat) => (
            <Card key={cat.title} title={cat.title} href={cat.href} icon={<span>{cat.icon}</span>}>
              {cat.description}
            </Card>
          ))}
        </Cards>
      </section>

      <section className="border-t px-6 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-2xl font-semibold text-fd-primary">
            ¿Por qué esta documentación?
          </h2>
          <p className="text-fd-muted-foreground">
            Aquí centralizamos todas las guías, herramientas y recursos necesarios para que
            puedas concentrarte en construir tu proyecto sin perder tiempo en configuraciones.
            Evita problemas técnicos durante el evento con instrucciones claras y
            actualizadas.
          </p>
        </div>
      </section>
    </main>
  )
}

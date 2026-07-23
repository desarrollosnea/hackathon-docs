import Image from 'next/image'
import Link from 'fumadocs-core/link'
import { Card, Cards } from 'fumadocs-ui/components/card'

const categories = [
  {
    icon: '🚀',
    title: 'Primeros pasos',
    description: 'Guías para comenzar con GitHub, Git, IDEs, CLIs.',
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
      <section className="relative flex flex-col items-center justify-center px-6 pt-08 pb-20 text-center overflow-hidden">
        <Image
          src="/images/Fondo.jpg"
          alt=""
          fill
          className="object-cover opacity-[0.03] dark:opacity-[0.06] pointer-events-none"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-fd-background via-transparent to-fd-background pointer-events-none" />
        <div className="relative">
          <div className="relative mb-8 mx-auto w-[520px] h-[300px]">
            <Image
              src="/images/DN-Header-light.png"
              alt="Desarrollos NEA"
              fill
              className="object-contain dark:hidden"
              priority
            />
            <Image
              src="/images/DN-Header-dark.png"
              alt="Desarrollos NEA"
              fill
              className="object-contain hidden dark:block"
              priority
            />
          </div>
          <h1 className="mb-3 text-4xl font-bold tracking-tight text-fd-foreground sm:text-5xl">
            Documentación de la Hackatón
          </h1>
          <p className="mb-8 max-w-2xl text-lg text-fd-muted-foreground">
            Toda la documentación necesaria para comenzar la Hackatón.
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
          <h2 className="mb-4 text-2xl font-semibold text-fd-foreground">
            ¿Por qué esta documentación?
          </h2>
          <p className="text-fd-muted-foreground">
            Aquí centralizamos todas las guías, herramientas y recursos que fuimos brindando para que
            puedas concentrarte en construir tu proyecto lo más rápido posible.
          </p>
          <p className="text-fd-muted-foreground">
            Evita problemas técnicos durante el evento con instrucciones claras y
            actualizadas.
          </p>
          <p className="text-fd-muted-foreground">
            Ante cualquier duda, los mentores están para ayudarte.
          </p>
          <div className="mt-8 flex items-center justify-center gap-6 text-sm text-fd-muted-foreground">
            <span>Somos Sponsor de la Hackatón</span>
            <div className="relative w-[100px] h-[24px]">
              <Image
                src="/images/logotipo abreviado.png"
                alt="Desarrollos NEA"
                fill
                className="object-contain opacity-60 dark:hidden"
              />
              <Image
                src="/images/logo-desnea-155x38px.png"
                alt="Desarrollos NEA"
                fill
                className="object-contain opacity-60 hidden dark:block"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

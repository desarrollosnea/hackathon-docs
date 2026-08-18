import type { ReactNode } from 'react'
import Image from 'next/image'
import { DocsLayout } from 'fumadocs-ui/layouts/docs'
import { source } from '@/lib/source'
import { asset } from '@/lib/metadata'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      nav={{
        title: (
          <div className="flex items-center gap-2">
            <div className="relative w-[100px] h-[24px]">
              <Image
                src={asset('/images/logotipo abreviado.png')}
                alt="Desarrollos NEA"
                fill
                className="object-contain dark:hidden"
              />
              <Image
                src={asset('/images/logo-desnea-155x38px.png')}
                alt="Desarrollos NEA"
                fill
                className="object-contain hidden dark:block"
              />
            </div>
            <span className="text-sm font-medium text-fd-muted-foreground hidden sm:inline">
              Docs
            </span>
          </div>
        ),
      }}
      sidebar={{
        defaultOpenLevel: 0,
      }}
      githubUrl="https://github.com/desarrollosnea/hackathon-docs"
    >
      {children}
    </DocsLayout>
  )
}

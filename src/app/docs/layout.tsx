import type { ReactNode } from 'react'
import Image from 'next/image'
import { DocsLayout } from 'fumadocs-ui/layouts/docs'
import { source } from '@/lib/source'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      nav={{
        title: (
          <div className="flex items-center gap-2">
            <Image
              src="/images/logo-desnea-155x38px.png"
              alt="Desarrollos NEA"
              width={100}
              height={24}
              className="object-contain"
            />
            <span className="text-sm font-medium text-fd-muted-foreground hidden sm:inline">
              Docs
            </span>
          </div>
        ),
      }}
      sidebar={{
        defaultOpenLevel: 0,
      }}
      githubUrl="https://github.com/example/hackathon-docs"
    >
      {children}
    </DocsLayout>
  )
}

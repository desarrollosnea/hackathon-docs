import type { ReactNode } from 'react'
import { DocsLayout } from 'fumadocs-ui/layouts/docs'
import { source } from '@/lib/source'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      nav={{
        title: 'Hackathon Docs',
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

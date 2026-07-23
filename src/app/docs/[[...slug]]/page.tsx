import { source } from '@/lib/source'
import { createMetadata } from '@/lib/metadata'
import {
  DocsPage,
  DocsBody,
  DocsTitle,
  DocsDescription,
  PageFooter,
  EditOnGitHub,
} from 'fumadocs-ui/layouts/docs/page'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getMDXComponents } from '@/components/mdx'
import { findSiblings, type Node } from 'fumadocs-core/page-tree'

interface PageProps {
  params: Promise<{ slug?: string[] }>
}

function toItem(node: Node): { name: string; description?: string; url: string } | undefined {
  if (node.type === 'separator') return
  if (node.type === 'folder') {
    if (!node.index) return
    return { name: String(node.index.name), description: node.index.description ? String(node.index.description) : undefined, url: node.index.url }
  }
  if (node.type === 'page') {
    return { name: String(node.name), description: node.description ? String(node.description) : undefined, url: node.url }
  }
}

export default async function Page(props: PageProps) {
  const params = await props.params
  const page = source.getPage(params.slug)
  if (!page) notFound()

  const { body: Mdx, toc } = page.data
  const [prev, next] = findSiblings(source.getPageTree(), page.url)

  return (
    <DocsPage toc={toc}>
      <DocsTitle>{page.data.title}</DocsTitle>
      {page.data.description && (
        <DocsDescription>{page.data.description}</DocsDescription>
      )}
      <DocsBody>
        <Mdx components={getMDXComponents()} />
      </DocsBody>
      <PageFooter items={{ previous: prev ? toItem(prev) : undefined, next: next ? toItem(next) : undefined }} />
      <EditOnGitHub href={`https://github.com/desarrollosnea/hackathon-docs/edit/main/content/${page.path}`}>
        Editar esta página en GitHub
      </EditOnGitHub>
    </DocsPage>
  )
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params
  const page = source.getPage(params.slug)
  if (!page) notFound()

  return createMetadata({
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      url: page.url,
    },
  })
}

export function generateStaticParams() {
  return source.generateParams()
}

export const dynamicParams = false

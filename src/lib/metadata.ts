import type { Metadata } from 'next'

export const baseUrl =
  process.env.NEXT_PUBLIC_BASE_URL || 'https://desarrollosnea.github.io/hackathon-docs'

export function createMetadata(override: Partial<Metadata>): Metadata {
  return {
    ...override,
    metadataBase: new URL(baseUrl),
    openGraph: {
      title: override.title as string,
      description: override.description ?? '',
      url: '/',
      siteName: 'Documentación de la Hackatón',
      ...override.openGraph,
    },
    twitter: {
      card: 'summary_large_image',
      title: override.title as string,
      description: override.description ?? '',
      ...override.twitter,
    },
  }
}

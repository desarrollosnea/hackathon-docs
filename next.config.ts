import { createMDX } from 'fumadocs-mdx/next'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
  basePath: process.env.NEXT_BASE_PATH || '',
  assetPrefix: process.env.NEXT_BASE_PATH || '',
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,

}

const withMDX = createMDX()

export default withMDX(nextConfig)

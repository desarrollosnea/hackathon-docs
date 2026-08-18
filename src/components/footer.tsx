import Image from 'next/image'
import packageJson from '../../package.json'
import { asset } from '@/lib/metadata'

const version = packageJson.version ?? '0.0.0'

export function Footer() {
  return (
    <footer className="border-t bg-fd-background px-6 py-6 mt-auto">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <a
          href="https://www.desarrollosnea.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 transition-opacity hover:opacity-80"
        >
          <div className="relative w-[100px] h-[24px] shrink-0">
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
          <span className="text-sm text-fd-muted-foreground">
            Somos sponsor de la Hackatón
          </span>
        </a>
        <p className="text-xs text-fd-muted-foreground">
          v{version}
        </p>
      </div>
    </footer>
  )
}

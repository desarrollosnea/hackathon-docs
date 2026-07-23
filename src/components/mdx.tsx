import type { ComponentProps, FC } from 'react'
import { Callout } from 'fumadocs-ui/components/callout'
import { Card, Cards } from 'fumadocs-ui/components/card'
import { Step, Steps } from 'fumadocs-ui/components/steps'

function Info(props: Omit<ComponentProps<typeof Callout>, 'type'>) {
  return <Callout type="info" {...props} />
}

function Tip(props: Omit<ComponentProps<typeof Callout>, 'type'>) {
  return <Callout type="success" {...props} />
}

function Warning(props: Omit<ComponentProps<typeof Callout>, 'type'>) {
  return <Callout type="warn" {...props} />
}

function Success(props: Omit<ComponentProps<typeof Callout>, 'type'>) {
  return <Callout type="success" {...props} />
}

export function getMDXComponents() {
  return {
    Info,
    Tip,
    Warning,
    Success,
    Card,
    Cards,
    Step,
    Steps,
    blockquote: Callout as unknown as FC<ComponentProps<'blockquote'>>,
  }
}

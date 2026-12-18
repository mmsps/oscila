import type { ReactNode } from 'react'

type Props = {
  titulo: string
  children: ReactNode
}

export default function Aviso({ titulo, children }: Props) {
  return (
    <aside className="aviso" role="note">
      <strong>{titulo}</strong>
      {children}
    </aside>
  )
}

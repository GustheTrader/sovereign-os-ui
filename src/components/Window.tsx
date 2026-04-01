import { ReactNode } from 'react'

interface Props {
  title: string
  children: ReactNode
  className?: string
}

export default function Window({ title, children, className = '' }: Props) {
  return (
    <div className={`window ${className}`}>
      <div className="window-title flex justify-between items-center">
        <span>{title}</span>
        <div className="flex gap-1">
          <div className="w-2 h-2 bg-sovereign-bg/50" />
          <div className="w-2 h-2 bg-sovereign-bg/50" />
          <div className="w-2 h-2 bg-sovereign-bg/50" />
        </div>
      </div>
      <div className="p-4">
        {children}
      </div>
    </div>
  )
}

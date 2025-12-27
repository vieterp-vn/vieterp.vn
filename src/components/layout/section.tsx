import { cn } from '@/lib/utils'

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'default' | 'gray'
}

export function Section({ className, variant = 'default', children, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        'py-16 md:py-24',
        variant === 'gray' && 'bg-gray-50',
        className
      )}
      {...props}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  )
}

export function SectionHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('text-center mb-12', className)} {...props} />
}

export function SectionLabel({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn('text-ocean-500 text-sm font-semibold uppercase tracking-wide', className)}
      {...props}
    />
  )
}

export function SectionTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      className={cn('text-3xl md:text-4xl font-bold text-navy-900 mt-2', className)}
      {...props}
    />
  )
}

export function SectionDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn('text-gray-600 text-lg mt-4 max-w-2xl mx-auto', className)}
      {...props}
    />
  )
}

// Adapted from the shadcn/ui New York registry and the Magic UI Bento Grid.
import { Slot } from '@radix-ui/react-slot'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import * as TabsPrimitive from '@radix-ui/react-tabs'
import { cva } from 'class-variance-authority'
import { X } from 'lucide-react'

const buttonVariants = cva('button', {
  variants: { variant: { default: 'button-primary', outline: 'button-outline', ghost: 'button-ghost' } },
  defaultVariants: { variant: 'default' },
})

export function Button({ className, variant, asChild, ...props }) {
  const Component = asChild ? Slot : 'button'
  return <Component className={buttonVariants({ variant, className })} {...props} />
}

export function Badge({ className = '', ...props }) {
  return <span data-slot="badge" className={`badge ${className}`} {...props} />
}

export const Tabs = TabsPrimitive.Root
export const TabsContent = TabsPrimitive.Content

export function TabsList({ className = '', ...props }) {
  return <TabsPrimitive.List className={`tabs-list ${className}`} {...props} />
}

export function TabsTrigger(props) {
  return <TabsPrimitive.Trigger className="tab" {...props} />
}

export const Dialog = DialogPrimitive.Root
export const DialogTrigger = DialogPrimitive.Trigger
export const DialogTitle = DialogPrimitive.Title
export const DialogDescription = DialogPrimitive.Description

export function DialogContent({ className = '', children }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="dialog-overlay" />
      <DialogPrimitive.Content className={`dialog ${className}`}>
        {children}
        <DialogPrimitive.Close asChild>
          <Button variant="ghost" className="icon-button dialog-close" aria-label="Закрыть">
            <X />
          </Button>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}

export function BentoGrid({ children }) {
  return <div className="bento-grid">{children}</div>
}

export function BentoCard({ name, description, background, icon: Icon, category, className, children }) {
  return (
    <article className={`bento-card ${className}`}>
      {background && <div className="card-visual">{background}</div>}
      <div className="card-body">
        <div className="card-category">{Icon && <Icon aria-hidden="true" />}{category}</div>
        <h3>{name}</h3>
        <p>{description}</p>
        {children}
      </div>
    </article>
  )
}

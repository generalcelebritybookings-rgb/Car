import { Award, BadgeCheck, Lock, Scale } from 'lucide-react'

const trustElements = [
  {
    icon: BadgeCheck,
    title: "BBB Accredited",
    description: "A+ Rating with the Better Business Bureau",
  },
  {
    icon: Lock,
    title: "Secure & Confidential",
    description: "Bank-level encryption protects your data",
  },
  {
    icon: Scale,
    title: "Legal Compliance",
    description: "Fully compliant with all consumer protection laws",
  },
  {
    icon: Award,
    title: "Industry Recognized",
    description: "Award-winning recovery specialists",
  },
]

export function Trust() {
  return (
    <section className="border-y border-border bg-primary/5 py-16" aria-labelledby="trust-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="trust-heading" className="sr-only">Why trust us</h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {trustElements.map((element) => (
            <div key={element.title} className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <element.icon className="h-6 w-6 text-primary" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{element.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{element.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

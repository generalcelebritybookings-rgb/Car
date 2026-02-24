import { FileSearch, MessageSquare, Scale, Wallet } from "lucide-react"

const steps = [
  {
    number: "1",
    icon: MessageSquare,
    title: "Free Consultation",
    description:
      "Share your case details with our specialists. We'll evaluate your situation and determine the best recovery strategy.",
  },
  {
    number: "2",
    icon: FileSearch,
    title: "Case Investigation",
    description:
      "Our team conducts a thorough investigation, gathering evidence and identifying all responsible parties.",
  },
  {
    number: "3",
    icon: Scale,
    title: "Recovery Action",
    description:
      "We pursue your claim through proper channels, negotiating with institutions and leveraging consumer protection laws.",
  },
  {
    number: "4",
    icon: Wallet,
    title: "Fund Recovery",
    description:
      "Upon successful resolution, your recovered funds are returned to you directly. You only pay if we succeed.",
  },
]

export function Process() {
  return (
    <section id="process" className="bg-secondary py-20 sm:py-28" aria-labelledby="process-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="process-heading"
            className="font-serif text-3xl font-bold tracking-tight text-secondary-foreground sm:text-4xl"
          >
            How It Works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Our streamlined process makes fund recovery straightforward and stress-free.
          </p>
        </div>

        <div className="mt-16">
          <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-6">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <step.icon className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <span
                      className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground"
                      aria-hidden="true"
                    >
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-secondary-foreground">{step.title}</h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className="absolute left-1/2 top-8 hidden h-0.5 w-full -translate-x-1/2 bg-border lg:block"
                    aria-hidden="true"
                  />
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

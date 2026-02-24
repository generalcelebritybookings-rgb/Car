import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CreditCard, FileWarning, Landmark, ShieldAlert, UserX, Wallet } from "lucide-react"

const services = [
  {
    icon: ShieldAlert,
    title: "Fraud Recovery",
    description:
      "Comprehensive assistance in recovering funds lost to online scams, phishing attacks, and fraudulent schemes.",
  },
  {
    icon: CreditCard,
    title: "Unauthorized Charges",
    description: "Dispute resolution for unauthorized credit card charges, hidden fees, and billing errors.",
  },
  {
    icon: Landmark,
    title: "Bank Disputes",
    description: "Expert navigation of bank disputes, wire transfer recovery, and financial institution claims.",
  },
  {
    icon: FileWarning,
    title: "Investment Recovery",
    description: "Recovery assistance for victims of investment fraud, Ponzi schemes, and securities violations.",
  },
  {
    icon: UserX,
    title: "Identity Theft Recovery",
    description: "Complete support for identity theft victims, including credit restoration and fraud cleanup.",
  },
  {
    icon: Wallet,
    title: "Consumer Refunds",
    description: "Assistance with merchant disputes, failed deliveries, and consumer protection claims.",
  },
]

export function Services() {
  return (
    <section id="services" className="bg-background py-20 sm:py-28" aria-labelledby="services-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="services-heading"
            className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Our Recovery Services
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            We specialize in a wide range of fund recovery services, tailored to meet your specific situation and needs.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="border-border bg-card transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <service.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <CardTitle className="text-xl text-card-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle } from "lucide-react"

const benefits = [
  "No upfront fees",
  "Free case evaluation",
  "Experienced recovery specialists",
  "Confidential & secure",
]

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 sm:py-28 lg:py-36" aria-labelledby="hero-heading">
      <div
        className="absolute inset-0 opacity-[0.07]"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      <div
        className="absolute inset-0 bg-[url('/professional-business-financial-abstract-blue-tech.jpg')] bg-cover bg-center opacity-10 mix-blend-overlay"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-5 py-2.5 text-sm font-medium text-primary-foreground">
            <span className="flex h-2 w-2">
              <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-primary-foreground opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-foreground" />
            </span>
            Trusted by 2,800,000+ Consumers Nationwide
          </p>
          <h1
            id="hero-heading"
            className="font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl text-balance"
          >
            Recover What&apos;s Rightfully Yours
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-primary-foreground/85 sm:text-xl text-pretty max-w-2xl mx-auto">
            Lost funds to fraud, scams, or unauthorized charges? Our expert team has helped consumers recover over{" "}
            <strong className="text-primary-foreground">$30 billion</strong>. Let us fight for your money.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" variant="secondary" asChild className="text-base w-full sm:w-auto">
              <Link href="#contact">
                Start Your Free Case Review
                <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <CheckCircle className="h-5 w-5 text-primary-foreground" aria-hidden="true" />
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path d="M0 100V60C240 20 480 0 720 20C960 40 1200 80 1440 60V100H0Z" className="fill-background" />
        </svg>
      </div>
    </section>
  )
}

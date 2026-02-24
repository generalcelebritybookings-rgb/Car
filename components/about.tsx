import { Award, Users, TrendingUp, Shield } from "lucide-react"

const stats = [
  { label: "Years of Experience", value: "15+", icon: Award },
  { label: "Cases Handled", value: "350,000+", icon: Users },
  { label: "Recovery Rate", value: "99.8%", icon: TrendingUp },
  { label: "Licensed Professionals", value: "100+", icon: Shield },
]

export function About() {
  return (
    <section id="about" className="bg-secondary/50 py-20 sm:py-28" aria-labelledby="about-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <h2 id="about-heading" className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              About Consumer Recovery Agency
            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Consumer Recovery Agency is a leading financial recovery firm dedicated to helping individuals and
                families reclaim funds lost to fraud, scams, unauthorized charges, and financial disputes.
              </p>
              <p>
                Founded by financial industry veterans and consumer protection advocates, our mission is simple:
                <strong className="text-foreground"> to recover what&apos;s rightfully yours</strong>. We understand the
                emotional and financial toll that losing money can take, which is why we approach every case with
                empathy, expertise, and determination.
              </p>
              <p>
                Our team of licensed professionals includes former banking executives, fraud investigators, and legal
                experts who know how to navigate complex financial systems and fight for our clients&apos; rights.
              </p>
            </div>

            {/* Mission Statement */}
            <div className="mt-8 rounded-lg border-l-4 border-primary bg-card p-6 shadow-sm">
              <p className="font-serif text-lg italic text-foreground">
                &ldquo;We believe every consumer deserves a fair chance at recovering their hard-earned money. Our
                success is measured not just in dollars recovered, but in the peace of mind we restore.&rdquo;
              </p>
              <p className="mt-3 text-sm font-medium text-muted-foreground">
                — Consumer Recovery Agency Leadership Team
              </p>
            </div>
          </div>

          {/* Image and Stats */}
          <div className="space-y-8">
            <div className="overflow-hidden rounded-xl shadow-lg">
              <img
                src="/professional-team-meeting-office-financial-advisor.jpg"
                alt="Consumer Recovery Agency professional team in a meeting"
                className="h-64 w-full object-cover lg:h-80"
              />
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-lg bg-card p-5 text-center shadow-sm border border-border">
                  <stat.icon className="mx-auto h-6 w-6 text-primary mb-2" aria-hidden="true" />
                  <p className="text-2xl font-bold text-primary">{stat.value}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

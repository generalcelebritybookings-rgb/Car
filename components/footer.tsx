import Link from "next/link"
import { Logo } from "@/components/logo"
import { Mail, Shield, Lock, Settings } from "lucide-react"

const EMAIL = "consumer.recovery@outlook.com"

const footerLinks = {
  services: [
    { name: "Fraud Recovery", href: "#services" },
    { name: "Unauthorized Charges", href: "#services" },
    { name: "Bank Disputes", href: "#services" },
    { name: "Investment Recovery", href: "#services" },
    { name: "Identity Theft", href: "#services" },
  ],
  company: [
    { name: "About Us", href: "#about" },
    { name: "How It Works", href: "#process" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ],
  legal: [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Disclaimer", href: "#" },
    { name: "Accessibility", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Logo variant="white" />
            <p className="mt-4 max-w-xs text-sm text-primary-foreground/70 leading-relaxed">
              Dedicated to helping consumers recover their rightful funds. No upfront fees, transparent process, proven
              results.
            </p>

            {/* Contact Info - Email only */}
            <div className="mt-6 space-y-3">
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {EMAIL}
              </a>
            </div>

            {/* Trust badges */}
            <div className="mt-6 flex items-center gap-4">
              <div className="flex items-center gap-1.5 rounded bg-primary-foreground/10 px-3 py-1.5 text-xs">
                <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                BBB Accredited
              </div>
              <div className="flex items-center gap-1.5 rounded bg-primary-foreground/10 px-3 py-1.5 text-xs">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                Secure & Encrypted
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Services</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Company</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Legal</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-primary-foreground/70">
              © {new Date().getFullYear()} Consumer Recovery Agency. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="/admin/login"
                className="flex items-center gap-1.5 text-xs text-primary-foreground/50 hover:text-primary-foreground/70 transition-colors"
              >
                <Settings className="h-3 w-3" aria-hidden="true" />
                Admin
              </Link>
              <a href={`mailto:${EMAIL}`} className="text-sm text-primary-foreground/70 hover:text-primary-foreground">
                {EMAIL}
              </a>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-primary-foreground/50 max-w-3xl mx-auto">
            Disclaimer: Consumer Recovery Agency provides fund recovery assistance services. Results may vary based on
            individual circumstances. We do not guarantee recovery of lost funds. All consultations are confidential and
            subject to our privacy policy.
          </p>
        </div>
      </div>
    </footer>
  )
}

"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Mail, LogIn } from "lucide-react"
import { Logo } from "@/components/logo"

const navigation = [
  { name: "Home", href: "/" },
  { name: "Services", href: "#services" },
  { name: "About Us", href: "#about" },
  { name: "How It Works", href: "#process" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
]

const EMAIL = "consumer.recovery@outlook.com"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-sm sm:px-6 lg:px-8">
          <a
            href={`mailto:${EMAIL}`}
            className="flex items-center gap-2 transition-opacity hover:opacity-80"
            aria-label={`Email us at ${EMAIL}`}
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{EMAIL}</span>
          </a>
          <Link
            href="/auth/login"
            className="flex items-center gap-2 transition-opacity hover:opacity-80"
            aria-label="User login"
          >
            <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">User Login</span>
          </Link>
        </div>
      </div>

      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Link href="/" aria-label="Consumer Recovery Agency Home">
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-sm"
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild variant="outline">
            <Link href="/auth/login" className="flex items-center gap-2">
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Login
            </Link>
          </Button>
          <Button asChild size="lg">
            <Link href="#contact">Free Consultation</Link>
          </Button>
        </div>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon" aria-label="Open menu">
              <Menu className="h-6 w-6" aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] bg-card">
            <div className="flex flex-col gap-6 pt-8">
              <Logo />
              <hr className="border-border" />
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-foreground hover:text-primary"
                >
                  {item.name}
                </Link>
              ))}
              <hr className="border-border" />
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 text-base font-medium text-foreground">
                <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
                {EMAIL}
              </a>
              <Button asChild className="w-full bg-transparent" variant="outline">
                <Link href="/auth/login" onClick={() => setIsOpen(false)} className="flex items-center gap-2">
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  User Login
                </Link>
              </Button>
              <Button asChild className="w-full" size="lg">
                <Link href="#contact" onClick={() => setIsOpen(false)}>
                  Free Consultation
                </Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  )
}

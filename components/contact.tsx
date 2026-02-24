"use client"

import type React from "react"
import { useRouter } from "next/navigation"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, MapPin, Clock, Shield, CheckCircle } from "lucide-react"
import { addComplaint } from "@/lib/store"

const caseTypes = [
  "Fraud / Scam",
  "Unauthorized Bank Charges",
  "Investment Fraud",
  "Identity Theft",
  "Merchant Dispute",
  "Cryptocurrency Fraud",
  "Romance Scam",
  "Other",
]

const EMAIL = "consumer.recovery@outlook.com"

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    description: "We respond within 24 hours",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon-Fri: 8AM-8PM EST",
    href: null,
    description: "Sat: 9AM-5PM EST",
  },
  {
    icon: MapPin,
    label: "Service Area",
    value: "Nationwide Coverage",
    href: null,
    description: "Serving all 50 states",
  },
]

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)

    addComplaint({
      firstName: formData.get("firstName") as string,
      lastName: formData.get("lastName") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      caseType: formData.get("caseType") as string,
      estimatedLoss: formData.get("estimatedLoss") as string,
      message: formData.get("message") as string,
    })

    await new Promise((resolve) => setTimeout(resolve, 500))
    setIsSubmitting(false)
    setIsSubmitted(true)

    setTimeout(() => {
      router.push("/auth/sign-up")
    }, 2000)
  }

  return (
    <section id="contact" className="bg-background py-20 sm:py-28" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="contact-heading" className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Start Your Free Case Review
          </h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Tell us about your situation. A recovery specialist will contact you within 24 hours.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <Card className="border-border bg-card shadow-lg">
            <CardHeader>
              <CardTitle className="text-card-foreground">Request a Free Consultation</CardTitle>
              <CardDescription>
                Fill out the form below and we&apos;ll get back to you promptly. All information is kept strictly
                confidential.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isSubmitted ? (
                <div className="py-8 text-center" role="alert">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <CheckCircle className="h-8 w-8 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground">Thank You!</h3>
                  <p className="mt-2 text-muted-foreground">
                    Your request has been received. A specialist will contact you within 24 hours.
                  </p>
                  <p className="mt-4 text-sm text-muted-foreground">
                    Redirecting to create your account to access your recovery dashboard...
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input id="firstName" name="firstName" required className="bg-background" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input id="lastName" name="lastName" required className="bg-background" />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input id="email" name="email" type="email" required className="bg-background" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone *</Label>
                      <Input id="phone" name="phone" type="tel" required className="bg-background" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="caseType">Type of Case *</Label>
                    <Select name="caseType" required>
                      <SelectTrigger id="caseType" className="bg-background">
                        <SelectValue placeholder="Select case type" />
                      </SelectTrigger>
                      <SelectContent>
                        {caseTypes.map((type) => (
                          <SelectItem key={type} value={type.toLowerCase().replace(/\s+/g, "-")}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="estimatedLoss">Estimated Loss Amount</Label>
                    <Input
                      id="estimatedLoss"
                      name="estimatedLoss"
                      placeholder="e.g., $5,000"
                      className="bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Describe Your Situation *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Please provide details about what happened and any documentation you have..."
                      className="bg-background resize-none"
                    />
                  </div>
                  <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting..." : "Submit for Free Review"}
                  </Button>
                  <div className="flex items-start gap-2 rounded-lg bg-muted/50 p-3">
                    <Shield className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-sm text-muted-foreground">
                      Your information is protected with bank-level encryption. We never share your data with third
                      parties.
                    </p>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-semibold text-foreground">Get in Touch</h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Prefer to speak with someone directly? Our team is available to answer your questions and provide
              immediate assistance with your case.
            </p>

            <dl className="mt-8 space-y-6">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <item.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">{item.label}</dt>
                    <dd className="mt-1">
                      {item.href ? (
                        <a href={item.href} className="text-primary font-medium hover:underline text-lg">
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-foreground">{item.value}</span>
                      )}
                      {item.description && <p className="text-sm text-muted-foreground">{item.description}</p>}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-10 rounded-xl bg-primary p-6 text-primary-foreground">
              <h4 className="font-semibold text-lg">Need Immediate Help?</h4>
              <p className="mt-2 text-primary-foreground/80 text-sm">
                Our specialists are standing by to assist you. Contact us now for a free, confidential consultation.
              </p>
              <Button asChild size="lg" variant="secondary" className="mt-4 w-full">
                <a href={`mailto:${EMAIL}`}>
                  <Mail className="mr-2 h-5 w-5" aria-hidden="true" />
                  Email Us Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

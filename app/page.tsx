import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { Process } from "@/components/process"
import { Trust } from "@/components/trust"
import { FAQ } from "@/components/faq"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { LiveChat } from "@/components/live-chat"
import { AuthInitializer } from "@/components/auth-initializer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <AuthInitializer />
      <Header />
      <Hero />
      <About />
      <Services />
      <Process />
      <Trust />
      <FAQ />
      <Contact />
      <Footer />
      <LiveChat />
    </main>
  )
}

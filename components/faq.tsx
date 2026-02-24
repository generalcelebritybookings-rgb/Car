import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How much does your service cost?",
    answer: "We work on a contingency basis, meaning you pay nothing upfront. Our fee is a percentage of the recovered funds, only payable upon successful recovery. If we don't recover your money, you don't pay us.",
  },
  {
    question: "What types of cases do you handle?",
    answer: "We handle a wide range of recovery cases including fraud, scams, unauthorized bank charges, investment fraud, identity theft, merchant disputes, and more. Contact us for a free evaluation of your specific situation.",
  },
  {
    question: "How long does the recovery process take?",
    answer: "The timeline varies depending on case complexity. Simple disputes may resolve in 30-60 days, while complex fraud cases can take 3-6 months or longer. We keep you informed throughout the entire process.",
  },
  {
    question: "What information do I need to provide?",
    answer: "To evaluate your case, we typically need documentation of the transaction or fraud, any communication with the other party, bank statements showing the transaction, and a detailed account of what happened.",
  },
  {
    question: "Is my personal information secure?",
    answer: "Absolutely. We use bank-level encryption and strict security protocols to protect all client information. Your data is never shared with third parties without your explicit consent.",
  },
  {
    question: "Can you guarantee recovery of my funds?",
    answer: "While we cannot guarantee outcomes, our 95% success rate speaks to our expertise. We provide an honest assessment of your case during the free consultation and only take cases where we believe recovery is achievable.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="bg-secondary py-20 sm:py-28" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 id="faq-heading" className="font-serif text-3xl font-bold tracking-tight text-secondary-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Find answers to common questions about our recovery services.
          </p>
        </div>

        <Accordion type="single" collapsible className="mt-12">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-border">
              <AccordionTrigger className="text-left text-secondary-foreground hover:text-foreground">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

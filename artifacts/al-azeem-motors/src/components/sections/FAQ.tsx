import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  const faqs = [
    {
      q: "How long does a standard bike service take?",
      a: "Most standard services are completed within 2–4 hours. Complex repairs or engine work may take 1–2 days depending on parts availability."
    },
    {
      q: "Do you use genuine spare parts?",
      a: "Yes, we exclusively use OEM and genuine spare parts to ensure quality, performance, and longevity of your motorcycle."
    },
    {
      q: "Do you offer emergency breakdown support?",
      a: "Yes! We offer emergency breakdown assistance within our service radius. Call +91 7299113335 anytime for immediate help."
    },
    {
      q: "Which bike brands do you service?",
      a: "We service all major brands: Honda, Bajaj, TVS, Hero, Yamaha, Royal Enfield, Suzuki, KTM, and premium performance bikes."
    },
    {
      q: "What are your working hours?",
      a: "We are open Monday to Saturday, from 9:00 AM to 7:00 PM. We are closed on Sundays."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black mb-6 uppercase tracking-tight"
          >
            Common <span className="text-primary">Questions</span>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`} className="border-b-border/50 py-2">
                <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary transition-colors">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

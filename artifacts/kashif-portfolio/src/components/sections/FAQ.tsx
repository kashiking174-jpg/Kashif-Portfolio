import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { RevealText } from '@/components/effects/RevealText';

const faqs = [
  {
    question: 'What design services do you offer?',
    answer:
      'I offer graphic design, logo design, brand identity, social media design, photo editing, and video editing services tailored to help businesses build a strong visual presence.',
  },
  {
    question: 'What is your typical turnaround time?',
    answer:
      'Turnaround depends on project scope, but most logo and branding projects are delivered within 3-7 days, while social media packages and photo/video edits are typically completed within 1-3 days.',
  },
  {
    question: 'What software do you use?',
    answer:
      'I primarily work in Adobe Photoshop, Adobe Illustrator, Canva, and Figma to design, edit, and prototype visuals across print and digital formats.',
  },
  {
    question: 'Do you offer revisions?',
    answer:
      'Yes, every project includes revision rounds to make sure the final design matches your vision and brand requirements.',
  },
  {
    question: 'How can I get started on a project?',
    answer:
      "Reach out via the contact form, email, or Instagram with your project details, and I'll get back to you with a plan, timeline, and quote.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-28 md:py-36 relative overflow-hidden">
      <div className="bg-glow-blob w-[500px] h-[500px] bg-primary/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
            <RevealText>
              Frequently Asked <span className="text-primary text-glow">Questions</span>
            </RevealText>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Answers to the questions clients ask most before starting a
            project.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="max-w-3xl mx-auto glass-panel rounded-2xl p-4 md:p-8"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`item-${index}`}
                className="border-primary/20"
              >
                <AccordionTrigger className="text-left text-foreground font-serif font-semibold text-lg hover:text-primary hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

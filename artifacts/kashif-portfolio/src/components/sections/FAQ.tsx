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
    question: 'What digital marketing services do you offer?',
    answer:
      'I offer social media marketing, Facebook & Instagram Ads, Google Ads, SEO, content marketing, and email marketing — tailored to help businesses grow their online presence and generate quality leads.',
  },
  {
    question: 'How quickly will I see results from digital marketing?',
    answer:
      'Paid advertising campaigns (Facebook Ads, Google Ads) can deliver results within days. SEO and content marketing are longer-term strategies, typically showing measurable improvements within 2-3 months of consistent work.',
  },
  {
    question: 'What platforms do you work with?',
    answer:
      'I work across Meta Ads Manager, Google Ads, Google Analytics, Instagram, Facebook, TikTok, LinkedIn, and use tools like Canva and Adobe Photoshop for content creation.',
  },
  {
    question: 'Do you provide campaign reports?',
    answer:
      'Yes, every campaign includes regular performance reports covering key metrics like reach, impressions, click-through rate, conversions, and return on ad spend (ROAS), so you always know how your budget is performing.',
  },
  {
    question: 'How can I get started on a project?',
    answer:
      "Reach out via the contact form, email, or Instagram with a brief about your business and goals, and I'll get back to you with a strategy overview, timeline, and pricing.",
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
            digital marketing project.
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

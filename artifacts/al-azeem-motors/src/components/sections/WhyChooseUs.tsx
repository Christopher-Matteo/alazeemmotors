import { motion } from 'framer-motion';
import { Activity, BadgeIndianRupee, CheckCircle, Clock, ShieldCheck, Wrench } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    { icon: <Wrench />, title: "Experienced Mechanics", desc: "Trained professionals who eat, sleep, and breathe motorcycles." },
    { icon: <BadgeIndianRupee />, title: "Affordable Pricing", desc: "Premium service without the premium dealership price tag." },
    { icon: <ShieldCheck />, title: "Genuine Spare Parts", desc: "We exclusively use OEM and high-quality aftermarket components." },
    { icon: <Clock />, title: "Fast Service", desc: "Quick turnaround times because we know you belong on the road." },
    { icon: <CheckCircle />, title: "Customer Satisfaction", desc: "Our reputation is built on trust, transparency, and results." },
    { icon: <Activity />, title: "Advanced Diagnostics", desc: "Modern tools to pinpoint issues with surgical precision." },
  ];

  return (
    <section className="py-24 bg-card relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 transform origin-top" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          <div className="lg:w-1/3">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="sticky top-24"
            >
              <h2 className="text-3xl md:text-5xl font-black mb-6 uppercase tracking-tight">
                Why <span className="text-primary">Choose</span> Us
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                We don't cut corners. Your bike is an extension of you, and we treat it with the respect it demands.
              </p>
              <div className="w-20 h-1 bg-primary mb-8" />
            </motion.div>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reasons.map((reason, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-background/50 border border-border p-6 rounded-xl hover:border-primary/50 transition-colors group"
              >
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {reason.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{reason.title}</h3>
                <p className="text-muted-foreground">{reason.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

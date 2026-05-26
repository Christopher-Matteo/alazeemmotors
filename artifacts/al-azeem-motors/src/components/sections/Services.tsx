import { motion } from 'framer-motion';
import { 
  Wrench, 
  Settings, 
  Droplet, 
  ShieldAlert, 
  Battery, 
  Link as LinkIcon, 
  CircleDashed, 
  Sparkles, 
  Zap, 
  Gauge, 
  AlertTriangle 
} from 'lucide-react';

export default function Services() {
  const services = [
    { icon: <Wrench className="w-8 h-8" />, title: "General Bike Service", desc: "Comprehensive full-body checkup and servicing." },
    { icon: <Settings className="w-8 h-8" />, title: "Engine Repair", desc: "Expert engine diagnostics, rebuilds, and tuning." },
    { icon: <Droplet className="w-8 h-8" />, title: "Oil Change", desc: "Premium synthetic oil replacement & filter change." },
    { icon: <ShieldAlert className="w-8 h-8" />, title: "Brake Service", desc: "Pad replacement, fluid bleed, and safety checks." },
    { icon: <Battery className="w-8 h-8" />, title: "Battery Replacement", desc: "Testing, charging, and new battery installation." },
    { icon: <LinkIcon className="w-8 h-8" />, title: "Chain & Sprocket", desc: "Cleaning, lubrication, and tension adjustment." },
    { icon: <CircleDashed className="w-8 h-8" />, title: "Tire Replacement", desc: "Puncture repair, wheel balancing, and new tires." },
    { icon: <Sparkles className="w-8 h-8" />, title: "Washing & Detailing", desc: "Deep cleaning, polish, and ceramic coating." },
    { icon: <Zap className="w-8 h-8" />, title: "Electrical Repair", desc: "Wiring fixes, bulb replacements, and diagnostics." },
    { icon: <Gauge className="w-8 h-8" />, title: "Performance Tuning", desc: "Unlocking maximum power and efficiency." },
    { icon: <AlertTriangle className="w-8 h-8" />, title: "Emergency Support", desc: "Quick breakdown assistance when you need it most." },
  ];

  return (
    <section id="services" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black mb-6 uppercase tracking-tight"
          >
            Our <span className="text-primary">Services</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            From routine maintenance to complete engine overhauls, we deliver uncompromising quality for every ride.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`group bg-card border border-border/50 p-6 rounded-xl hover:border-primary/50 hover:shadow-[0_0_20px_rgba(255,107,0,0.15)] transition-all duration-300 relative overflow-hidden ${
                idx === 10 ? 'md:col-span-2 lg:col-span-3 xl:col-span-2 bg-primary/5 border-primary/20' : ''
              }`}
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 group-hover:opacity-20 transition-all duration-500 text-primary">
                {service.icon}
              </div>
              
              <div className={`mb-4 inline-flex p-3 rounded-lg ${idx === 10 ? 'bg-primary text-primary-foreground' : 'bg-background text-primary group-hover:bg-primary group-hover:text-primary-foreground'} transition-colors`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

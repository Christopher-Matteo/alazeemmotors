import { motion } from 'framer-motion';
import { Settings, ShieldCheck, ThumbsUp, Users } from 'lucide-react';
import aboutImg from '@/assets/about-img.png';

export default function About() {
  const stats = [
    { icon: <Settings className="w-6 h-6 text-primary" />, value: "500+", label: "Bikes Serviced" },
    { icon: <Users className="w-6 h-6 text-primary" />, value: "8+", label: "Years Experience" },
    { icon: <ThumbsUp className="w-6 h-6 text-primary" />, value: "1000+", label: "Happy Customers" },
    { icon: <ShieldCheck className="w-6 h-6 text-primary" />, value: "100%", label: "Genuine Parts" },
  ];

  return (
    <section id="about" className="py-24 bg-card relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-lg overflow-hidden border border-border/50 shadow-2xl group">
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay" />
              <img 
                src={aboutImg} 
                alt="Professional bike mechanic working on engine" 
                className="w-full h-auto object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-5xl font-black mb-6 uppercase tracking-tight">
              Precision <span className="text-primary">Engineering</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              At Al Azeem Motors, we don't just fix bikes — we elevate them. Based in KR Puram & Dooravani Nagar, Bangalore, our state-of-the-art workshop is equipped to handle everything from routine maintenance to high-performance upgrades.
            </p>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              Our team of master mechanics combines years of grit, passion, and technical expertise to ensure your machine runs at its absolute peak. We believe in transparency, premium service, and zero compromises.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((stat, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 + (idx * 0.1) }}
                  className="flex flex-col items-center sm:items-start text-center sm:text-left"
                >
                  <div className="bg-background/50 p-3 rounded-lg border border-border mb-3 shadow-inner">
                    {stat.icon}
                  </div>
                  <h3 className="text-3xl font-bold text-foreground mb-1">{stat.value}</h3>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

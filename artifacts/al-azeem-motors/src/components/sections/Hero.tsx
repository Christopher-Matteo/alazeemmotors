import { motion } from 'framer-motion';
import { PhoneCall, MessageCircle, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroBg from '@/assets/hero-bg.png';

export default function Hero() {
  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.querySelector('#contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-[100dvh] min-h-[600px] flex items-center justify-center overflow-hidden pt-20">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Al Azeem Motors Workshop" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Floating Particles Animation */}
      <div className="absolute inset-0 z-0 opacity-50 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full shadow-[0_0_8px_2px_rgba(255,107,0,0.8)]"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
              opacity: 0,
              scale: 0
            }}
            animate={{ 
              y: [null, Math.random() * -100 - 100],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0]
            }}
            transition={{ 
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-primary border border-primary/30 text-sm font-semibold tracking-wider mb-6 uppercase">
            Premium Bike Service Center
          </span>
        </motion.div>
        
        <motion.h1 
          className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6 max-w-4xl text-white drop-shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Professional Bike Service & Repair in Bangalore
        </motion.h1>
        
        <motion.p 
          className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Trusted bike workshop for servicing, repair, maintenance & performance upgrades. Precision engineering for a visceral ride.
        </motion.p>
        
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <Button 
            asChild
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-14 px-8 text-lg rounded-none skew-x-[-10deg] shadow-[0_0_20px_rgba(255,107,0,0.4)] hover:shadow-[0_0_30px_rgba(255,107,0,0.6)] transition-all border border-primary"
          >
            <a href="tel:+917299113335" className="flex items-center gap-2">
              <div className="skew-x-[10deg] flex items-center gap-2">
                <PhoneCall className="w-5 h-5" />
                Call Now
              </div>
            </a>
          </Button>

          <Button 
            asChild
            variant="outline"
            size="lg" 
            className="bg-transparent border-white/20 hover:bg-white/10 text-white font-bold h-14 px-8 text-lg rounded-none skew-x-[-10deg] backdrop-blur-sm transition-all"
          >
            <a href="https://wa.me/917299113335" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <div className="skew-x-[10deg] flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-green-500" />
                WhatsApp
              </div>
            </a>
          </Button>

          <Button 
            variant="secondary"
            size="lg" 
            onClick={scrollToContact}
            className="bg-white/10 hover:bg-white/20 text-white border border-white/10 font-bold h-14 px-8 text-lg rounded-none skew-x-[-10deg] backdrop-blur-sm transition-all"
          >
            <div className="skew-x-[10deg] flex items-center gap-2">
              <Wrench className="w-5 h-5 text-primary" />
              Book Service
            </div>
          </Button>
        </motion.div>
      </div>

      {/* Decorative bottom gradient */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
}

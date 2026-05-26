import { motion } from 'framer-motion';
import { FaInstagram, FaFacebookF, FaGoogle } from 'react-icons/fa';
import { SiJusteat } from 'react-icons/si'; // using as proxy for Justdial/Sulekha

export default function SocialMedia() {
  const socials = [
    { icon: <FaInstagram className="w-8 h-8" />, label: "Instagram", href: "#", color: "hover:text-[#E1306C]" },
    { icon: <FaFacebookF className="w-8 h-8" />, label: "Facebook", href: "#", color: "hover:text-[#1877F2]" },
    { icon: <FaGoogle className="w-8 h-8" />, label: "Google Business", href: "#", color: "hover:text-[#DB4437]" },
    { icon: <span className="text-xl font-bold font-serif">jd</span>, label: "Justdial", href: "#", color: "hover:text-[#FF6B00]" },
    { icon: <span className="text-xl font-bold font-sans">Sulekha</span>, label: "Sulekha", href: "#", color: "hover:text-[#0076D7]" }
  ];

  return (
    <section className="py-12 bg-background border-t border-border">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm tracking-widest text-muted-foreground uppercase mb-6">Find us on</p>
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12">
          {socials.map((social, idx) => (
            <motion.a
              key={idx}
              href={social.href}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`text-muted-foreground transition-all duration-300 transform hover:scale-110 ${social.color}`}
              title={`${social.label} (Links to be updated)`}
            >
              {social.icon}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
